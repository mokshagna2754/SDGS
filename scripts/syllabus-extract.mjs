// Turns an official APSCHE syllabus PDF into structured content for the HTML syllabus viewer:
//   { courses: [{ code, title, sem, meta: [..], sections: [{ h, sub, blocks: [{ t: "p"|"li", text, label }] }] }] }
// Works from text positions (pdfjs), so no OCR and no retyping. Tables degrade to plain lines.
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

const BULLET = /^[\uF0B7\uF0A7\uF0D8\uF076\uF0FC\uF06C\u2022\u25CF\u25AA\u25E6\u27A2\u2713\u2714\u2023\u2043\u25A0\u25BA\u00B7*]\s*/;
const NUMBERED = /^(\(?\d{1,2}(\.\d{1,2}){0,2}[.)]?|\(?[a-h][.)]|\(?(i|ii|iii|iv|v|vi|vii|viii|ix|x)[.)]|CO\s?-?\d+\s*[:.)-]?|LO\s?\d+\s*[:.)-]?)\s+\S/i;

const HEADINGS = [
  [/^(course\s+)?(learning\s+)?objectives?\b/i, "Course Objectives"],
  [/^((course|learning|programme)\s+(learning\s+)?outcomes?|outcomes)\b/i, "Learning Outcomes"],
  [/^syllabus\s*:?\s*$/i, "Syllabus"],
  [/^(text\s*books?|prescribed\s+text\s*books?)\b/i, "Text Books"],
  [/^(reference\s*books?|references?|suggested\s+(readings?|books)|recommended\s+(books|texts?|readings?)|books?\s+for\s+reference)\b/i, "Reference Books"],
  [/^(web\s*resources|web\s*links|e-?resources|online\s+resources|weblinks)\b/i, "Web Resources"],
  [/^(co-?\s?curricular\s+activities|suggested\s+co-?curricular\s+activities|activities)\b/i, "Co-curricular Activities"],
  [/^(list\s+of\s+(experiments|practicals|programs)|lab(oratory)?\s+(experiments|programs|exercises|list)|practical\s+(syllabus|experiments|list))\b/i, "Practicals"],
  [/^(model\s+question\s+paper|question\s+paper\s+(pattern|model)|scheme\s+of\s+(evaluation|valuation))\b/i, "Question Paper Pattern"]
];
const UNIT = /^unit\s*[-–—:.]?\s*([ivx]+|\d+)\b\s*[.:)\-–—]?\s*(.*)$/i;
const COURSE = /^course\s*[-–:]?\s*(\d{1,2}\s*[A-Z]?)\b\s*[:.\-–(]*\s*(.*?)\)?\s*$/i;
const SEM = /^semester\s*[-–—:]?\s*(VIII|VII|VI|V|IV|III|II|I)\b/i;
const META = /^(theory|practical|lab)\b.*(credits?|hrs|hours)/i;
// "Spreadsheet Concepts: Understanding rows..." starts its own labelled paragraph.
const TERM = /^([A-Z][A-Za-z0-9&/(),'\- ]{1,45}?)\s*:\s+(\S.*)$/;
const LABEL = /^(Outcome|Activity|Evaluation Method|Evaluation|Note|Assessment|Lab Work|Skills|Field Work)\s*[:\-–]\s*(.+)$/i;

/** Read lines (text + x + size) in reading order for every page. */
async function readLines(bytes) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes), disableFontFace: true, verbosity: 0 }).promise;
  const out = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const tc = await (await doc.getPage(n)).getTextContent();
    const rows = [];
    for (const it of tc.items) {
      if (!it.str.trim()) continue;
      const y = it.transform[5], h = Math.abs(it.transform[3]) || 10;
      let r = rows.find((R) => Math.abs(R.y - y) < h * 0.45);
      if (!r) rows.push((r = { y, parts: [] }));
      r.parts.push({ x: it.transform[4], w: it.width, s: it.str, h });
    }
    rows.sort((a, b) => b.y - a.y);
    for (const r of rows) {
      r.parts.sort((a, b) => a.x - b.x);
      const text = r.parts.reduce((acc, p, i, a) => {
        if (!i) return p.s;
        const prev = a[i - 1], gap = p.x - (prev.x + prev.w);
        const space = gap > p.h * 0.18 && !/\s$/.test(acc) && !/^\s/.test(p.s);
        return acc + (gap > p.h * 2.5 ? "   " : space ? " " : "") + p.s;
      }, "").replace(/\s+/g, " ").trim();
      if (!text || /^(page\s*)?\d{1,3}(\s*of\s*\d+)?$/i.test(text) || /^[.…_\-–—]{6,}$/.test(text)) continue;
      out.push({ text, x: r.parts[0].x, page: n });
    }
  }
  await doc.destroy();
  return out;
}

const tidy = (s) => s.replace(BULLET, "").replace(/\s+([,.;:)])/g, "$1").replace(/\(\s+/g, "(").trim();
const titleCase = (s) => (/[a-z]/.test(s) ? s : s.toLowerCase().replace(/(^|[\s\-(/&:])([a-z])/g, (m, a, b) => a + b.toUpperCase()))
  .replace(/\b(And|Of|The|In|For|To|With|Using|On|Through|An|A)\b/g, (w, _, i) => (i ? w.toLowerCase() : w))
  .replace(/\b(Ii|Iii|Iv|Vi|Oops|Php|Mysql|Msmes?|Dbms|Html|Css|Matlab|Hr|It|Ai|Ml|Ict|Gst)\b/g, (w) => ({ Mysql: "MySQL", Oops: "OOPs", Msme: "MSME", Msmes: "MSMEs" })[w] || w.toUpperCase());

export async function extractSyllabus(bytes) {
  const lines = await readLines(bytes);
  const courses = [];
  let sem = null, course = null, section = null, last = null, part = "Theory";

  const ensureSection = (h, sub = "") => {
    if (!course) return null;
    section = { h, sub, part, blocks: [] };
    course.sections.push(section);
    last = null;
    return section;
  };
  const push = (block) => {
    if (!course) return;
    if (!section) ensureSection("Overview");
    section.blocks.push(block);
    last = block;
  };

  for (const { text, x } of lines) {
    const raw = text;
    let m;
    if ((m = SEM.exec(raw)) && raw.length < 40) { sem = m[1].toUpperCase(); continue; }

    if ((m = COURSE.exec(raw)) && raw.length < 140) {
      const code = m[1].replace(/\s+/g, "");
      const title = titleCase(tidy(m[2] || ""));
      if (course && course.code === code) { part = "Practical"; section = null; continue; } // practical part of the same course
      course = { code, title, sem, meta: [], sections: [] };
      courses.push(course);
      section = null; last = null; part = "Theory";
      continue;
    }
    if (!course) continue; // course-structure tables before the first course

    if (META.test(raw) && raw.length < 90) {
      const credits = /credits?\s*[:\-]?\s*(\d+)/i.exec(raw)?.[1];
      const hours = /(\d+)\s*(hrs|hours)/i.exec(raw)?.[1];
      const kind = /^practical|^lab/i.test(raw) ? "Practical" : "Theory";
      course.meta.push({ kind, credits: credits ? +credits : null, hours: hours ? +hours : null });
      if (kind === "Practical" && course.sections.length) { part = "Practical"; section = null; }
      continue;
    }

    if ((m = UNIT.exec(raw)) && raw.length < 160) {
      ensureSection("Unit " + m[1].toUpperCase(), tidy(m[2] || "").replace(/^[:.\-–]\s*/, ""));
      continue;
    }

    const head = HEADINGS.find(([re]) => re.test(raw));
    if (head && raw.length < 160) {
      const rest = raw.replace(head[0], "").replace(/^[\s:.\-–—]+/, "").trim();
      if (!(section && section.h === head[1] && !section.blocks.length)) ensureSection(head[1]);
      if (rest && !/^(\(cos\)|:)$/i.test(rest)) push({ t: "p", text: tidy(rest), x });
      continue;
    }

    const isBullet = BULLET.test(raw);
    const isNumbered = NUMBERED.test(raw);
    if (isBullet || isNumbered) { push({ t: "li", text: tidy(raw), x }); continue; }

    // continuation of the previous block: deeper indent, lower-case start, or an unfinished sentence
    const term = !LABEL.test(raw) && TERM.exec(raw);
    if (last && !(term && x <= last.x + 4) && (x > last.x + 4 || /^[a-z(,;&]/.test(raw) || (last.t === "p" && !/[.:;?!]$/.test(last.text) && Math.abs(x - last.x) < 4))) {
      last.text = last.text.endsWith("-") ? last.text + raw : last.text + " " + raw;
      continue;
    }
    if ((m = LABEL.exec(raw) || term)) { push({ t: "p", label: m[1].trim(), text: tidy(m[2]), x }); continue; }
    push({ t: "p", text: tidy(raw), x });
  }

  // drop layout-only data and empty sections
  for (const c of courses) {
    c.sections = c.sections.filter((s) => s.blocks.length || s.sub).map((s) => ({ ...s, blocks: s.blocks.map(({ x, ...b }) => b) }));
    c.meta = c.meta.filter((v, i, a) => a.findIndex((w) => w.kind === v.kind) === i);
  }
  return { courses };
}
