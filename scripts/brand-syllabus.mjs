// Builds the college-branded syllabus PDFs in public/docs/syllabus from the official APSCHE PDFs.
//
//   npm run syllabus            (reads ./sysllabus docs, writes public/docs/syllabus + src/syllabus-files.js)
//
// Also writes src/syllabus-content/<file>.json (structured course text) for the HTML viewer at /syllabus/<file>.
// Every output PDF gets: a cover page (crest, subject, year, semesters and a contents table of courses),
// and on each content page a crest header (college → programme → year · semester), a maroon/gold frame,
// a faint crest watermark and a page-numbered footer. The official page content is embedded unchanged,
// trimmed to its text area so nothing is retyped or lost.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { SYLLABUS, SYLLABUS_INFO, groupOf } from "../src/syllabus.js";
import { extractSyllabus } from "./syllabus-extract.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(root, process.argv[2] || "sysllabus docs");
const OUT_DIR = path.join(root, "public/docs/syllabus");
const CONTENT_DIR = path.join(root, "src/syllabus-content"); // structured text for the HTML viewer
const CREST = fs.readFileSync(path.join(root, "public/assets/logo-sm.png"));
const SITE = "www.sdgscollegehindupur.in";

// Output file (without .pdf) → official source PDF.
const SOURCES = {
  "mathematics-year-1": "Mathematics Major-3-10.pdf", "mathematics-year-2": "Mathematics Major-11-22.pdf", "mathematics-year-3": "Mathematics Major-23-32.pdf",
  "botany-year-1": "Botany Major-4-15.pdf", "botany-year-2": "Botany Major-16-33.pdf", "botany-year-3": "Botany Major-34-54.pdf",
  "zoology-year-1": "Zoology Major (1)-4-18.pdf", "zoology-year-2": "Zoology Major (1)-19-39.pdf", "zoology-year-3": "Zoology Major (1)-40-77.pdf",
  "computer-science-year-1": "Computer Science Major(syllubus)-3-20.pdf", "computer-science-year-2": "Computer Science Major(syllubus)-21-57.pdf", "computer-science-year-3": "Computer Science Major(syllubus)-58-80.pdf",
  "economics-year-1": "Economics Major-3-10.pdf", "economics-year-2": "Economics Major-11-22.pdf", "economics-year-3": "Economics Major-23-34.pdf",
  "political-science-year-1": "Political Science Major-3-10.pdf", "political-science-year-2": "Political Science Major-11-22.pdf", "political-science-year-3": "Political Science Major-23-32.pdf",
  "bca-year-1": "B.C.A. Computer Applications Major-3-33.pdf", "bca-year-2": "B.C.A. Computer Applications Major-34-57.pdf", "bca-year-3": "B.C.A. Computer Applications Major-58-81.pdf",
  "bba-year-1": "B.B.A. General Major-3-10.pdf", "bba-year-2": "B.B.A. General Major-11-22.pdf", "bba-year-3": "B.B.A. General Major-23-32.pdf",
  "general-english": "General English.pdf", "general-telugu": "General Telugu.pdf", "general-hindi": "General Hindi sem1.pdf"
};

// Course titles in scripts the standard PDF fonts cannot draw (shown transliterated on the cover only).
const LATIN = { "సాహితీ వసంతం": "Sahiti Vasantam", "సాహితీ కుసుమాలు": "Sahiti Kusumalu", "సృజనాత్మక రచన": "Srujanatmaka Rachana" };

/* ---------- palette (matches the website) ---------- */
const hex = (h) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = {
  maroon: hex("#7a1424"), maroonD: hex("#4c0a15"), gold: hex("#b48a3a"), gold2: hex("#d8bb79"), gold3: hex("#8c6a26"),
  ink: hex("#1d1715"), ink2: hex("#3b322e"), muted: hex("#6d625b"), paper: hex("#fbf9f4"), ivory: hex("#f2ede3"), line: hex("#ddd3c3"), white: rgb(1, 1, 1)
};
const A4 = [595.28, 841.89];
const M = 40; // inner margin

/* ---------- reading the source: text box + semester per page ---------- */
const SEM_RE = /SEMESTER[^A-Za-z0-9]{0,4}(VIII|VII|VI|V|IV|III|II|I)\b/g;

async function analyse(bytes) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes), disableFontFace: true, verbosity: 0 }).promise;
  const pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const [x0, y0, x1, y1] = page.view;
    const { items } = await page.getTextContent();
    let l = Infinity, b = Infinity, r = -Infinity, t = -Infinity, text = "";
    for (const it of items) {
      text += it.str + " ";
      if (!it.str.trim()) continue;
      const x = it.transform[4], y = it.transform[5], h = Math.abs(it.transform[3]) || it.height || 10;
      l = Math.min(l, x); r = Math.max(r, x + it.width); b = Math.min(b, y - h * 0.3); t = Math.max(t, y + h);
    }
    const pad = 14;
    const box = Number.isFinite(l)
      ? { left: Math.max(x0, l - pad), bottom: Math.max(y0, b - pad), right: Math.min(x1, r + pad), top: Math.min(y1, t + pad) }
      : { left: x0 + 36, bottom: y0 + 36, right: x1 - 36, top: y1 - 36 };
    const marks = [...text.matchAll(SEM_RE)].map((m) => ({ sem: m[1], at: m.index }));
    pages.push({ box, marks, text });
  }
  await doc.destroy();
  return pages;
}

// Which semester(s) each page belongs to, carrying the last one forward.
function semestersPerPage(pages, fallback) {
  let carry = fallback;
  return pages.map(({ marks, text }) => {
    const set = [];
    if (!marks.length || text.slice(0, marks[0].at).replace(/\s/g, "").length > 250) set.push(carry);
    for (const { sem } of marks) if (!set.includes(sem)) set.push(sem);
    if (marks.length) carry = marks[marks.length - 1].sem;
    return set;
  });
}

/* ---------- drawing helpers ---------- */
function text(page, str, { x, y, size, font, color = C.ink, align = "left", tracking = 0 }) {
  const w = font.widthOfTextAtSize(str, size) + tracking * (str.length - 1);
  const dx = align === "center" ? -w / 2 : align === "right" ? -w : 0;
  if (!tracking) return page.drawText(str, { x: x + dx, y, size, font, color });
  let cx = x + dx;
  for (const ch of str) { page.drawText(ch, { x: cx, y, size, font, color }); cx += font.widthOfTextAtSize(ch, size) + tracking; }
}
const width = (str, size, font, tracking = 0) => font.widthOfTextAtSize(str, size) + tracking * (str.length - 1);
function fitText(str, size, font, max) {
  if (font.widthOfTextAtSize(str, size) <= max) return str;
  while (str.length && font.widthOfTextAtSize(str + "…", size) > max) str = str.slice(0, -1);
  return str.trimEnd() + "…";
}
function pill(page, str, { x, y, font, size = 8, fill, color, border, align = "left", tracking = 0.6 }) {
  const w = width(str, size, font, tracking) + 16, h = size + 9;
  const left = align === "right" ? x - w : x;
  page.drawRectangle({ x: left, y, width: w, height: h, ...(fill ? { color: fill } : {}), ...(border ? { borderColor: border, borderWidth: 0.8 } : {}) });
  text(page, str, { x: left + 8, y: y + 5.2, size, font, color, tracking });
  return w;
}
function frame(page) {
  const [W, H] = [page.getWidth(), page.getHeight()];
  page.drawRectangle({ x: 18, y: 18, width: W - 36, height: H - 36, borderColor: C.maroon, borderWidth: 1.4 });
  page.drawRectangle({ x: 22.5, y: 22.5, width: W - 45, height: H - 45, borderColor: C.gold, borderWidth: 0.5 });
}

/* ---------- cover page ---------- */
function drawCover(pdf, f, crest, { subject, g, d }) {
  const page = pdf.addPage(A4);
  const [W, H] = A4;
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.paper });
  // maroon crest block
  const top = 318;
  page.drawRectangle({ x: 0, y: H - top, width: W, height: top, color: C.maroon });
  page.drawRectangle({ x: 0, y: H - top - 5, width: W, height: 5, color: C.gold });
  const ch = 118, cw = ch * (crest.width / crest.height);
  page.drawEllipse({ x: W / 2, y: H - 104, xScale: cw / 2 + 14, yScale: ch / 2 + 10, color: C.maroonD, opacity: 0.55 });
  page.drawImage(crest, { x: W / 2 - cw / 2, y: H - 104 - ch / 2, width: cw, height: ch });
  text(page, "S.D.G.S DEGREE COLLEGE, HINDUPUR", { x: W / 2, y: H - 205, size: 20, font: f.serifB, color: C.white, align: "center", tracking: 0.8 });
  text(page, "SARADAMBA DASA GOVINDIAH SETTY COLLEGE  ·  EST. 1965", { x: W / 2, y: H - 226, size: 8, font: f.sansB, color: C.gold2, align: "center", tracking: 1.6 });
  text(page, "Affiliated to Sri Krishnadevaraya University  ·  NAAC B+  ·  UGC recognised", { x: W / 2, y: H - 244, size: 8.5, font: f.sans, color: rgb(1, 1, 1), align: "center" });
  text(page, "SYLLABUS", { x: W / 2, y: H - 286, size: 11, font: f.sansB, color: C.gold2, align: "center", tracking: 5 });

  // title block
  let y = H - top - 62;
  text(page, subject.subject, { x: W / 2, y, size: 34, font: f.serifB, color: C.maroon, align: "center" });
  y -= 24;
  text(page, g.id === "lang" ? "Common course for all UG programmes" : g.label, { x: W / 2, y, size: 12, font: f.serif, color: C.ink2, align: "center" });
  // chips
  y -= 36;
  const chips = [[d.label.toUpperCase(), C.maroon, C.white, null], ["SEMESTER " + d.sems.map((s) => s.n).join(" & "), null, C.maroon, C.maroon], ["W.E.F. AY " + SYLLABUS_INFO.effective, null, C.gold3, C.gold]];
  const ws = chips.map(([s]) => width(s, 8, f.sansB, 0.6) + 16);
  let cx = W / 2 - (ws.reduce((a, b) => a + b, 0) + 8 * (chips.length - 1)) / 2;
  chips.forEach(([s, fill, color, border], i) => { pill(page, s, { x: cx, y, font: f.sansB, fill, color, border }); cx += ws[i] + 8; });

  // contents
  y -= 42;
  text(page, "CONTENTS", { x: M + 10, y, size: 9, font: f.sansB, color: C.gold3, tracking: 2.4 });
  page.drawLine({ start: { x: M + 10, y: y - 8 }, end: { x: W - M - 10, y: y - 8 }, thickness: 1, color: C.maroon });
  y -= 28;
  const rowH = Math.min(19, (y - 96) / (d.sems.reduce((n, s) => n + s.courses.length + 1.4, 0)));
  for (const s of d.sems) {
    page.drawRectangle({ x: M + 10, y: y - 5, width: W - 2 * M - 20, height: rowH, color: C.ivory });
    text(page, "SEMESTER " + s.n, { x: M + 18, y: y + 0.5, size: 8, font: f.sansB, color: C.gold3, tracking: 1.6 });
    y -= rowH * 1.15;
    for (const [code, title] of s.courses) {
      const elective = /[A-Z]$/.test(code);
      text(page, "Course " + code, { x: M + 18, y, size: 9, font: f.sansB, color: C.maroon });
      const t = fitText(LATIN[title] || title, 10, f.serif, W - 2 * M - 140);
      text(page, t, { x: M + 98, y, size: 10, font: f.serif, color: C.ink });
      if (elective) text(page, "Elective", { x: W - M - 18, y: y + 0.5, size: 7.5, font: f.sansB, color: C.muted, align: "right", tracking: 0.8 });
      page.drawLine({ start: { x: M + 10, y: y - rowH * 0.4 }, end: { x: W - M - 10, y: y - rowH * 0.4 }, thickness: 0.4, color: C.line, dashArray: [2, 2] });
      y -= rowH;
    }
    y -= rowH * 0.25;
  }

  // footer
  page.drawLine({ start: { x: M, y: 70 }, end: { x: W - M, y: 70 }, thickness: 0.6, color: C.gold });
  text(page, `${SYLLABUS_INFO.framework}  ·  as adopted by Sri Krishnadevaraya University, Anantapur`, { x: W / 2, y: 54, size: 8, font: f.sans, color: C.muted, align: "center" });
  text(page, SITE, { x: W / 2, y: 40, size: 8.5, font: f.sansB, color: C.maroon, align: "center", tracking: 0.8 });
  frame(page);
}

/* ---------- content pages ---------- */
function drawHeader(page, f, crest, { programme, tag }) {
  const [W, H] = A4;
  const ch = 50, cw = ch * (crest.width / crest.height);
  page.drawImage(crest, { x: M, y: H - 36 - ch, width: cw, height: ch });
  const tx = M + cw + 12;
  text(page, "S.D.G.S DEGREE COLLEGE, HINDUPUR", { x: tx, y: H - 54, size: 14.5, font: f.serifB, color: C.maroon, tracking: 0.4 });
  text(page, "Saradamba Dasa Govindiah Setty College  ·  Affiliated to Sri Krishnadevaraya University", { x: tx, y: H - 67, size: 7.3, font: f.sans, color: C.muted });
  text(page, programme, { x: tx, y: H - 82, size: 8.8, font: f.sansB, color: C.gold3, tracking: 1.1 });
  pill(page, tag, { x: W - M, y: H - 62, font: f.sansB, size: 8, fill: C.maroon, color: C.white, align: "right", tracking: 0.9 });
  text(page, "SYLLABUS  ·  W.E.F. " + SYLLABUS_INFO.effective, { x: W - M, y: H - 80, size: 6.8, font: f.sansB, color: C.muted, align: "right", tracking: 1 });
  page.drawLine({ start: { x: M, y: H - 95 }, end: { x: W - M, y: H - 95 }, thickness: 1.2, color: C.gold });
  page.drawLine({ start: { x: M, y: H - 98 }, end: { x: W - M, y: H - 98 }, thickness: 0.4, color: C.maroon });
}
function drawFooter(page, f, { left, n, total }) {
  const W = A4[0];
  page.drawLine({ start: { x: M, y: 46 }, end: { x: W - M, y: 46 }, thickness: 0.5, color: C.gold });
  text(page, left, { x: M, y: 33, size: 7, font: f.sans, color: C.muted });
  text(page, `Page ${n} of ${total}`, { x: W - M, y: 33, size: 7.5, font: f.sansB, color: C.maroon, align: "right" });
}

/* ---------- build one PDF ---------- */
async function build(subject, d) {
  const key = path.basename(d.file, ".pdf");
  const src = fs.readFileSync(path.join(SRC_DIR, SOURCES[key]));
  const info = await analyse(src);
  const sems = semestersPerPage(info, d.sems[0].n);
  const g = groupOf(subject);

  const pdf = await PDFDocument.create();
  const f = {
    serif: await pdf.embedFont(StandardFonts.TimesRoman), serifB: await pdf.embedFont(StandardFonts.TimesRomanBold),
    sans: await pdf.embedFont(StandardFonts.Helvetica), sansB: await pdf.embedFont(StandardFonts.HelveticaBold)
  };
  const crest = await pdf.embedPng(CREST);
  const srcDoc = await PDFDocument.load(src, { ignoreEncryption: true });
  const total = info.length + 1;
  // Embed all pages in one pass so fonts and images are shared instead of copied per page.
  const embedded = await pdf.embedPages(srcDoc.getPages(), info.map((p) => p.box));

  drawCover(pdf, f, crest, { subject, g, d });

  const programme = (g.id === "lang" ? `${subject.subject} · All UG programmes` : `${g.label} · ${subject.subject}`).toUpperCase();
  const yearTag = /^Year/.test(d.label) ? d.label.toUpperCase() + "  ·  " : "";
  const area = { x: M, y: 54, w: A4[0] - 2 * M, h: A4[1] - 104 - 54 };

  for (let i = 0; i < info.length; i++) {
    const page = pdf.addPage(A4);
    const [W, H] = A4;
    // faint crest watermark
    const wh = 250, ww = wh * (crest.width / crest.height);
    page.drawImage(crest, { x: W / 2 - ww / 2, y: H / 2 - wh / 2 - 20, width: ww, height: wh, opacity: 0.045 });
    // official content, trimmed to its text area and scaled to fit
    const box = info[i].box;
    const emb = embedded[i];
    const bw = box.right - box.left, bh = box.top - box.bottom;
    const s = Math.min(area.w / bw, area.h / bh, 1.12);
    page.drawPage(emb, { x: area.x + (area.w - bw * s) / 2, y: area.y + area.h - bh * s, xScale: s, yScale: s });

    const semTag = (sems[i].length > 1 ? "SEMESTERS " : "SEMESTER ") + sems[i].join(" & ");
    drawHeader(page, f, crest, { programme, tag: yearTag + semTag });
    drawFooter(page, f, { left: `S.D.G.S College, Hindupur  ·  ${subject.subject} syllabus  ·  ${d.label}  ·  ${SYLLABUS_INFO.framework}`, n: i + 2, total });
    frame(page);
  }

  const courses = d.sems.flatMap((s) => s.courses.map(([, t]) => LATIN[t] || t));
  pdf.setTitle(`${subject.subject} Syllabus, ${d.label} | S.D.G.S College Hindupur`);
  pdf.setAuthor("S.D.G.S Degree College, Hindupur");
  pdf.setSubject(`${g.label} ${subject.subject} syllabus, Semester ${d.sems.map((s) => s.n).join(" & ")}, ${SYLLABUS_INFO.framework}, w.e.f. AY ${SYLLABUS_INFO.effective}`);
  pdf.setKeywords([subject.subject, "syllabus", g.label, "S.D.G.S College", "Hindupur", "Sri Krishnadevaraya University", "APSCHE", ...courses]);
  pdf.setLanguage(subject.lang === "te" ? "te-IN" : "en-IN");
  pdf.setCreator("S.D.G.S College website");
  pdf.setProducer("S.D.G.S College Hindupur");

  // Structured text for the HTML viewer. Telugu/Hindi PDFs use legacy font encodings that extract with
  // broken conjuncts, so those are shown from the PDF instead of as (misspelt) HTML text.
  if (!subject.lang && subject.group !== "lang" || subject.id === "english") {
    const content = await extractSyllabus(src);
    const expected = d.sems.reduce((n, x) => n + x.courses.length, 0);
    if (content.courses.length !== expected) console.warn(`  ! ${key}: parsed ${content.courses.length} courses, expected ${expected}`);
    fs.writeFileSync(path.join(CONTENT_DIR, key + ".json"), JSON.stringify(content));
  }

  const bytes = await pdf.save({ useObjectStreams: true });
  fs.writeFileSync(path.join(OUT_DIR, key + ".pdf"), bytes);
  return { file: d.file, pages: total, kb: Math.round(bytes.length / 1024) };
}

/* ---------- run ---------- */
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(CONTENT_DIR, { recursive: true });
const meta = {};
for (const subject of SYLLABUS) {
  for (const d of subject.docs) {
    const r = await build(subject, d);
    meta[r.file] = { pages: r.pages, kb: r.kb };
    console.log(`${r.file}  ${r.pages} pages  ${r.kb} KB`);
  }
}
fs.writeFileSync(path.join(root, "src/syllabus-files.js"),
  "// Generated by scripts/brand-syllabus.mjs. Do not edit by hand: run `npm run syllabus`.\n" +
  "export default " + JSON.stringify(meta, null, 2) + ";\n");
console.log(`done: ${Object.keys(meta).length} branded PDFs`);
