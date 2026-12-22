// Syllabus library: APSCHE model syllabi (w.e.f. AY 2025-26), followed under Sri Krishnadevaraya University.
// Every subject has year-wise PDFs in /public/docs/syllabus. Course titles are listed so students can
// preview a year before downloading it.
//
// To add or replace a syllabus: put the official PDF in "sysllabus docs", map it in scripts/brand-syllabus.mjs,
// add a `doc(...)` entry below, then run `npm run syllabus` to build the branded PDF.
// Course codes such as "12A" / "12B" are electives: the UI groups them under "Course 12, choose one".

import FILES from "./syllabus-files.js";

// pages / kb come from the generated src/syllabus-files.js (written by scripts/brand-syllabus.mjs).
const doc = (file, label, sems) => {
  const path = `/docs/syllabus/${file}.pdf`;
  return { file: path, label, sems, ...(FILES[path] || { pages: 0, kb: 0 }) };
};
const sem = (n, ...courses) => ({ n, courses });

export const SYLLABUS_INFO = {
  framework: "APSCHE Curriculum Framework",
  effective: "AY 2025-26",
  note: "Syllabus for B.Com and Intermediate will be added soon."
};

// Groups drive the filter tabs. `prog` links a group to its programme page (/academics/:id).
export const SYLLABUS_GROUPS = [
  { id: "bsc", label: "B.Sc. (Honours)", short: "B.Sc", prog: "bsc-honours" },
  { id: "ba", label: "B.A. (Honours)", short: "B.A", prog: "ba-honours" },
  { id: "bca", label: "B.C.A. (Honours)", short: "BCA", prog: "bca-honours" },
  { id: "bba", label: "B.B.A. (Honours)", short: "BBA", prog: "bba-honours" },
  { id: "lang", label: "Languages (all UG)", short: "Languages" }
];

export const SYLLABUS = [
  {
    id: "mathematics", subject: "Mathematics", group: "bsc", dept: "mathematics",
    docs: [
      doc("mathematics-year-1", "Year 1", [
        sem("I", ["1", "Differential Equations"], ["2", "Solid Geometry"]),
        sem("II", ["3", "Group Theory"], ["4", "Elementary Real Analysis"])]),
      doc("mathematics-year-2", "Year 2", [
        sem("III", ["5", "Ring Theory"], ["6", "Advanced Real Analysis"], ["7", "Theory of Matrices"]),
        sem("IV", ["8", "Linear Algebra"], ["9", "Vector Calculus"], ["10", "Linear Programming Problems"])]),
      doc("mathematics-year-3", "Year 3", [
        sem("V", ["11", "Special Functions"], ["12A", "Laplace Transforms"], ["12B", "Foundations of Automata Theory"],
          ["13A", "Numerical Methods"], ["13B", "Mathematical Methods using MATLAB"])])
    ]
  },
  {
    id: "botany", subject: "Botany", group: "bsc", dept: "botany",
    docs: [
      doc("botany-year-1", "Year 1", [
        sem("I", ["1", "Diversity of Microbes"], ["2", "Diversity of Thallophytes"]),
        sem("II", ["3", "Diversity of Archegoniates"], ["4", "Anatomy and Embryology of Angiosperms"])]),
      doc("botany-year-2", "Year 2", [
        sem("III", ["5", "Morphology and Taxonomy of Angiosperms"], ["6", "Plant Resources and Utilization"], ["7", "Plant Ecology, Biodiversity and Phytogeography"]),
        sem("IV", ["8", "Cell and Molecular Biology"], ["9", "Genetics and Plant Breeding"], ["10", "Plant Physiology and Metabolism"])]),
      doc("botany-year-3", "Year 3", [
        sem("V", ["11", "Plant Biotechnology"], ["12A", "Ethnobotany and Phytomedicine"], ["12B", "Bioinstrumentation Techniques"],
          ["12C", "Concepts of Horticulture"], ["13A", "Traditional Systems of Medicine"], ["13B", "Plant Genetic Engineering"], ["13C", "Gardening and Landscaping"])])
    ]
  },
  {
    id: "zoology", subject: "Zoology", group: "bsc", dept: "zoology",
    docs: [
      doc("zoology-year-1", "Year 1", [
        sem("I", ["1", "Animal Diversity I: Biology of Non-Chordates"], ["2", "Animal Diversity II: Biology of Chordates"]),
        sem("II", ["3", "Cell and Molecular Biology"], ["4", "Embryology"])]),
      doc("zoology-year-2", "Year 2", [
        sem("III", ["5", "Genetics"], ["6", "Evolution and Zoogeography"], ["7", "Animal Physiology: Life Sustaining Systems"]),
        sem("IV", ["8", "Immunology"], ["9", "Animal Biotechnology"], ["10", "Wildlife and Conservation Biology"])]),
      doc("zoology-year-3", "Year 3", [
        sem("V", ["11", "Economic Zoology"], ["12A", "Biology of Fin Fish and Shell Fish"], ["12B", "Poultry Products and Management"],
          ["12C", "Mulberry and Silkworm Rearing"], ["12D", "Basics of Bioinformatics and Computational Tools"], ["12E", "Milk and Milk Products Technology"],
          ["13A", "Sustainable Aquaculture"], ["13B", "Poultry Waste Management"], ["13C", "Silk Technology"],
          ["13D", "Molecular Biology and Genetic Technology"], ["13E", "Milk and Meat Hygiene, Food Safety and Public Health"])])
    ]
  },
  {
    id: "computer-science", subject: "Computer Science", group: "bsc", dept: "computer-science",
    docs: [
      doc("computer-science-year-1", "Year 1", [
        sem("I", ["1", "Computer Fundamentals and Office Automation"], ["2", "Problem Solving using C"]),
        sem("II", ["3", "Data Structures using C"], ["4", "Digital Logic Design"])]),
      doc("computer-science-year-2", "Year 2", [
        sem("III", ["5", "OOPs through Java"], ["6", "Database Management Systems"], ["7", "Computer Organization"]),
        sem("IV", ["8", "Operating Systems"], ["9", "Computer Networks"], ["10", "Python Programming"])]),
      doc("computer-science-year-3", "Year 3", [
        sem("V", ["11", "Software Engineering"], ["12A", "Web Interface Designing Technologies"], ["12B", "Data Science with R"],
          ["13A", "Web Application Development using PHP and MySQL"], ["13B", "Python for Data Science"])])
    ]
  },
  {
    id: "economics", subject: "Economics", group: "ba", dept: "economics",
    docs: [
      doc("economics-year-1", "Year 1", [
        sem("I", ["1", "Introduction to Economics"], ["2", "Microeconomics"]),
        sem("II", ["3", "Macroeconomics"], ["4", "Development Economics"])]),
      doc("economics-year-2", "Year 2", [
        sem("III", ["5", "Economic Thought"], ["6", "Statistical Methods for Economics"], ["7", "Indian Economy"]),
        sem("IV", ["8", "Monetary Economics"], ["9", "Andhra Pradesh Economy"], ["10", "Public Finance"])]),
      doc("economics-year-3", "Year 3", [
        sem("V", ["11", "Entrepreneurship and MSMEs"], ["12A", "Inferential Statistics and Software Packages"], ["12B", "Financial Planning"],
          ["13A", "Mathematical Methods for Economics"], ["13B", "Insurance Services"])])
    ]
  },
  {
    id: "political-science", subject: "Political Science", group: "ba", dept: "political-science",
    docs: [
      doc("political-science-year-1", "Year 1", [
        sem("I", ["1", "Introduction to Political Science"], ["2", "Concepts and Ideologies of Political Science"]),
        sem("II", ["3", "Political Institutions"], ["4", "Indian Constitution"])]),
      doc("political-science-year-2", "Year 2", [
        sem("III", ["5", "Western Political Thought"], ["6", "Ancient and Medieval Indian Political Thought"], ["7", "Indian Government"]),
        sem("IV", ["8", "Modern Indian Political Thought"], ["9", "Indian Federal System"], ["10", "Theory of International Relations"])]),
      doc("political-science-year-3", "Year 3", [
        sem("V", ["11", "Dynamics of Indian Political System"], ["12A", "India's Foreign Policy"], ["12B", "Principles of Public Administration"],
          ["13A", "International Organisations and Global Issues"], ["13B", "E-Governance"])])
    ]
  },
  {
    id: "bca", subject: "Computer Applications", group: "bca", dept: "bca",
    docs: [
      doc("bca-year-1", "Year 1", [
        sem("I", ["1", "Computer Fundamentals and Office Automation"], ["2", "Problem Solving using C"]),
        sem("II", ["3", "Data Structures using C"], ["4", "Database Management Systems"])]),
      doc("bca-year-2", "Year 2", [
        sem("III", ["5", "OOPs through Java"], ["6", "Computer Organization"], ["7", "Probability and Statistics"]),
        sem("IV", ["8", "Operating Systems"], ["9", "Python Programming"], ["10", "Software Engineering"])]),
      doc("bca-year-3", "Year 3", [
        sem("V", ["11", "Data Mining"], ["12A", "Web Interface Designing Technologies"], ["12B", "Computer Networks"],
          ["13A", "Web Application Development using PHP and MySQL"], ["13B", "Cyber Security"])])
    ]
  },
  {
    id: "bba", subject: "Business Administration", group: "bba", dept: "bba",
    docs: [
      doc("bba-year-1", "Year 1", [
        sem("I", ["1", "Accounting for Managers"], ["2", "Principles of Management"]),
        sem("II", ["3", "Managerial Economics"], ["4", "Business Law"])]),
      doc("bba-year-2", "Year 2", [
        sem("III", ["5", "Business Environment"], ["6", "Business Statistics"], ["7", "Business Communication"]),
        sem("IV", ["8", "Marketing Management"], ["9", "Human Resource Management"], ["10", "Financial Management"])]),
      doc("bba-year-3", "Year 3", [
        sem("V", ["11", "Entrepreneurship and Start-up Ecosystem"], ["12A", "Retail Marketing"], ["12B", "Logistics and Supply Chain Management"],
          ["13A", "Financial Institutions and Markets"], ["13B", "Organizational Behaviour"])])
    ]
  },
  {
    id: "english", subject: "General English", group: "lang",
    docs: [
      doc("general-english", "Semesters I–III", [
        sem("I", ["1", "English Bridge I: Life Skills"]),
        sem("II", ["2", "English Bridge II: Communicate and Connect"]),
        sem("III", ["3", "English Bridge III: Global Future"])])
    ]
  },
  {
    id: "telugu", subject: "General Telugu", group: "lang", lang: "te",
    docs: [
      doc("general-telugu", "Semesters I–III", [
        sem("I", ["1", "సాహితీ వసంతం"]),
        sem("II", ["2", "సాహితీ కుసుమాలు"]),
        sem("III", ["3", "సృజనాత్మక రచన"])])
    ]
  },
  {
    id: "hindi", subject: "General Hindi", group: "lang",
    docs: [
      doc("general-hindi", "Semesters I–III", [
        sem("I", ["1", "Prose, Short Stories and Grammar"]),
        sem("II", ["2", "Poetry, History of Hindi Literature and Grammar"]),
        sem("III", ["3", "Modern Poetry, History of Hindi Literature and Essay"])])
    ]
  }
];

/* ---------- helpers (pure, shared by the UI and the assistant) ---------- */

export const groupOf = (s) => SYLLABUS_GROUPS.find((g) => g.id === s.group);
export const subjectById = (id) => SYLLABUS.find((s) => s.id === id);
export const subjectsForDept = (deptId) => SYLLABUS.filter((s) => s.dept === deptId);
export const subjectsForProgramme = (progId) => {
  const g = SYLLABUS_GROUPS.find((x) => x.prog === progId);
  return g ? SYLLABUS.filter((s) => s.group === g.id) : [];
};
export const courseCount = (s) => s.docs.reduce((n, d) => n + d.sems.reduce((m, x) => m + x.courses.length, 0), 0);
export const fileName = (s, d) => `SDGS ${s.subject} Syllabus ${d.label}.pdf`.replace(/[–\s]+/g, " ");
export const sizeLabel = (d) => `${d.pages} pages · ${d.kb >= 1000 ? (d.kb / 1024).toFixed(1) + " MB" : d.kb + " KB"} · PDF`;

// Collapse elective variants ("12A", "12B") into one slot: { no: "12", options: [[letter, title], ...] }.
export function slots(courses) {
  const out = [];
  for (const [code, title] of courses) {
    const [, no, letter] = code.match(/^(\d+)([A-Z]?)$/) || [, code, ""];
    const prev = out[out.length - 1];
    if (letter && prev && prev.no === no) prev.options.push([letter, title]);
    else out.push({ no, options: [[letter, title]] });
  }
  return out;
}

const norm = (t) => t.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");

// Search subjects by subject name, group or course title. Returns [{ subject, hits: Set(docIndex) }].
export function searchSyllabus(query, groupId = "all") {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const pool = SYLLABUS.filter((s) => groupId === "all" || s.group === groupId);
  if (!words.length) return pool.map((subject) => ({ subject, hits: new Set() }));
  const has = (text) => { const t = norm(text); return words.every((w) => t.includes(w)); };
  return pool.flatMap((subject) => {
    const g = groupOf(subject);
    const hits = new Set();
    subject.docs.forEach((d, i) => { if (d.sems.some((x) => x.courses.some(([, t]) => has(t)))) hits.add(i); });
    const named = has(`${subject.subject} ${g.label} ${g.short}`);
    return named || hits.size ? [{ subject, hits }] : [];
  });
}

// /syllabus/<key> pages: key is the PDF file name without ".pdf", e.g. "zoology-year-1".
export const docKey = (d) => d.file.split("/").pop().replace(/\.pdf$/, "");
export const viewPath = (d) => "/syllabus/" + docKey(d);
export function findDoc(key) {
  for (const s of SYLLABUS) {
    const i = s.docs.findIndex((d) => docKey(d) === key);
    if (i >= 0) return { s, d: s.docs[i], i };
  }
  return null;
}
export const semText = (d) => {
  const n = d.sems.map((x) => x.n);
  return (n.length > 1 ? "Semesters " : "Semester ") + (n.length > 2 ? n.slice(0, -1).join(", ") + " & " + n[n.length - 1] : n.join(" & "));
};
