// Pure helpers that turn extracted syllabus content into student-friendly pieces.
// Shared by the website viewer (SyllabusView) and the offline planner generator (scripts/build-planners.mjs).

export const isUnit = (h) => /^Unit /.test(h);

const NOTE = /^(Activity|Activities|Evaluation|Evaluation Method|Outcome|Note|Assessment)$/i;
const NUM = /^(\d{1,2}(?:\.\d{1,2}){1,2})\s+(.*)$/;
const LEAD = /^(\(?\d{1,2}(?:\.\d{1,2}){0,2}[.)]?|\(?[a-h][.)]|CO\s?-?\d+\s*[:.)-]?)\s+/i;

/** Plain sentences from a section, without list numbering. */
export const lines = (blocks) => blocks.map((b) => (b.label ? `${b.label}: ${b.text}` : b.text.replace(LEAD, "")).trim()).filter(Boolean);

/** Drop lead-in lines such as "By the end of the course, students will be able to:". */
export const withoutLeadIns = (items) => items.filter((t) => !(t.length < 160 && /(able to|will|following)\s*[:–—-]?\s*$/i.test(t)));

/** One friendly sentence describing the course, from its first objective. */
export function summaryOf(c) {
  const obj = c.sections.find((s) => s.h === "Course Objectives");
  let t = obj ? lines(obj.blocks).find((x) => x.length > 25) : "";
  if (!t) return "";
  t = t.replace(/^(this course (aims|is designed|seeks|intends) to|the (main )?objective of this course is to|the course aims to|to)\s*[:\-–]?\s*/i, "");
  t = t.charAt(0).toUpperCase() + t.slice(1);
  return t.length > 150 ? t.slice(0, t.lastIndexOf(" ", 146)) + "…" : t.replace(/[.;:]$/, "") + ".";
}

/** Turn a unit's raw blocks into topics (what is taught) and notes (activity / evaluation). */
export function unitParts(blocks) {
  const topics = [], notes = [];
  for (const b of blocks) {
    if (b.label && NOTE.test(b.label)) { notes.push(b); continue; }
    if (b.label) { topics.push({ term: b.label, text: b.text }); continue; }
    const m = NUM.exec(b.text);
    if (m) { topics.push({ no: m[1], text: m[2] }); continue; }
    const text = b.text.replace(/^[-–•]\s*/, "");
    const pieces = text.split(/\s+[–—-]\s+|;\s+/).map((t) => t.trim()).filter(Boolean);
    if (b.t === "p" && pieces.length >= 3 && text.length > 90) pieces.forEach((t) => topics.push({ text: t.replace(/[.;]$/, "") }));
    else topics.push({ text });
  }
  return { topics, notes };
}

/** Theory units of a course: [{ id, no, title, topics }]. */
export function courseUnits(c) {
  return c.sections.filter((s) => s.part !== "Practical" && isUnit(s.h)).map((s) => {
    const no = s.h.replace(/^Unit\s+/, "");
    return { id: `${c.code}:${s.h}`, no, title: s.sub ? s.sub.replace(/[:.]$/, "") : "", topics: unitParts(s.blocks).topics };
  });
}
