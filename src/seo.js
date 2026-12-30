/* =========================================================
   SEO: per-route metadata, JSON-LD and FAQ content.
   FAQ arrays here are rendered visibly on the page AND emitted
   as FAQPage JSON-LD, so schema always matches visible text.
   ========================================================= */
import SDGS from "./data.js";
import { SYLLABUS, SYLLABUS_INFO, findDoc, groupOf, semText, subjectsForDept, subjectsForProgramme, viewPath } from "./syllabus.js";
const BRAND = "S.D.G.S College Hindupur";
export const abs = (path = "/") => SDGS.siteUrl.replace(/\/$/, "") + path;
const LOGO = abs("/assets/logo.png");
const OG = abs("/assets/photos/refined/campus-building.webp");

export const FAQ_HOME = [
  {
    q: "What is S.D.G.S College, Hindupur?",
    a: "S.D.G.S College (Saradamba Dasa Govindiah Setty College) is a college in Hindupur, Andhra Pradesh, established in 1965. It offers Intermediate and undergraduate programmes, is recognised by UGC, affiliated to Sri Krishnadevaraya University, accredited by NAAC with a B+ grade and approved by AICTE."
  },
  {
    q: "Which university is S.D.G.S College affiliated to?",
    a: "S.D.G.S College, Hindupur is affiliated to Sri Krishnadevaraya University (SKU), Anantapur. The college is also recognised by the University Grants Commission (UGC)."
  },
  {
    q: "What is the NAAC grade of S.D.G.S College?",
    a: "S.D.G.S College, Hindupur is accredited by the National Assessment and Accreditation Council (NAAC) with a B+ grade and a CGPA of 2.52 in its second cycle, dated 28 September 2021."
  },
  {
    q: "Which courses are offered at S.D.G.S College, Hindupur?",
    a: "Intermediate groups MPC, BiPC, MBiPC, CEC, MEC and HEC, and undergraduate programmes B.Sc. (Honours) in Botany, Zoology, Mathematics and Computer Science, B.Com (Computer Applications), B.A. (Honours) in Economics, B.C.A. (Honours) and B.B.A. (Honours)."
  },
  {
    q: "How do I apply for admission at S.D.G.S College?",
    a: "Submit the admission enquiry form on this website, call the college on +91 63017 76991, or visit the campus in Hindupur with your marks memo and certificates. The admissions desk will guide you on eligibility, fees and seat availability."
  }
];

export const FAQ_CAMPUS = [
  {
    q: "What are the library timings at S.D.G.S College, Hindupur?",
    a: "The S.D.G.S College library is open from 8:30 AM to 6:00 PM for all students and faculty members. Students can borrow up to 3 books for 10 days, along with 2 journals and 2 CDs for 3 days."
  },
  {
    q: "Does S.D.G.S College have rainwater harvesting?",
    a: "Yes. Rainwater from rooftops and other suitable surfaces is collected and channelled through drainage systems for storage or groundwater recharge, which reduces water wastage and teaches students about water conservation."
  },
  {
    q: "Does S.D.G.S College use solar power?",
    a: "Yes. The college has a 25 KW grid-connected solar power system that generates about 100 units a day on average. Daily grid consumption fell from 140-160 units to 50-60 units after installation."
  },
  {
    q: "Is purified drinking water available on campus?",
    a: "Yes. A centralised Reverse Osmosis (RO) plant with a capacity of 20,000 litres per day supplies purified drinking water to students and staff across the campus."
  },
  {
    q: "Which laboratories does S.D.G.S College have?",
    a: "The college has physics, chemistry, botany, zoology and computer laboratories, where students get hands-on practice alongside theory."
  }
];

export const FAQ_ADMISSIONS = [
  {
    q: "Who is eligible for Intermediate admission at S.D.G.S College?",
    a: "Students who have passed the SSC (Class 10) examination or an equivalent recognised examination are eligible to apply for the Intermediate groups MPC, BiPC, MBiPC, CEC, MEC and HEC, subject to the norms of the Board of Intermediate Education, Andhra Pradesh."
  },
  {
    q: "Who is eligible for UG (degree) admission at S.D.G.S College?",
    a: "Students who have passed Intermediate (10+2) or an equivalent examination are eligible for the undergraduate programmes, subject to Sri Krishnadevaraya University and APSCHE admission norms. Subject-specific requirements apply for B.Sc. and B.C.A."
  },
  {
    q: "What documents are required for admission?",
    a: "Usually the SSC marks memo, Intermediate marks memo (for UG), Transfer Certificate, Study and Conduct certificates, caste and income certificates where applicable, Aadhaar card and recent passport-size photographs. Bring originals with photocopies."
  },
  {
    q: "Where can I find the academic calendar, syllabus and examination details?",
    a: "The academic calendar, year-wise syllabus copies and semester examination details are published on the Academics page of the S.D.G.S College website, with updates on the notification bar."
  },
  {
    q: "Which syllabus does S.D.G.S College Hindupur follow for degree courses?",
    a: "UG courses follow the APSCHE model syllabus under the Curriculum Framework with effect from AY 2025-26, as adopted by Sri Krishnadevaraya University. Each major has 4 courses in Year 1 (Semesters I and II), 6 in Year 2 (Semesters III and IV) and Course 11 plus elective Courses 12 and 13 in Year 3 (Semester V)."
  },
  {
    q: "Where can I download the B.Sc, B.A, BCA and BBA syllabus PDFs?",
    a: "Free year-wise syllabus PDFs are on the Academics page (Syllabus section) and on each department page: B.Sc Mathematics, Botany, Zoology and Computer Science; B.A Economics; BCA; BBA; and General English, Telugu and Hindi."
  }
];

const ROUTES = {
  "/": {
    title: "S.D.G.S College Hindupur | NAAC B+ Degree & Junior College Since 1965",
    description: "NAAC B+ degree and junior college in Hindupur, Andhra Pradesh, since 1965. Affiliated to SKU. B.Sc, B.Com, B.A, BCA, BBA (Honours) and Intermediate MPC, BiPC, CEC, MEC, HEC.",
    crumb: null
  },
  "/about": {
    title: "About S.D.G.S College Hindupur | 60 Years of Education Since 1965",
    description: "Discover the 60-year legacy of Saradamba Dasa Govindiah Setty College, Hindupur: our founder, vision and mission, history since 1965, management and principal's message.",
    crumb: "About SDGS"
  },
  "/about/our-story": {
    title: "History of S.D.G.S College Hindupur | Founder, Management & Principal",
    description: "The full story of S.D.G.S Degree College, Hindupur since 1965: why students choose SDGS, vision and mission, founder Sri Dasa N. Govindaiah Setty, history, management and Principal Dr. B. Polaiah.",
    crumb: "Our Story",
    parent: { name: "About SDGS", path: "/about" }
  },
  "/departments": {
    title: "Science, Commerce & Arts Departments | S.D.G.S College Hindupur",
    description: "Nine departments at S.D.G.S College Hindupur: Botany, Zoology, Mathematics, Computer Science, Commerce, BCA, BBA, Economics and Languages (Telugu, Hindi, English), each with year-wise syllabus.",
    crumb: "Departments"
  },
  "/academics": {
    title: "Courses, Admissions, Syllabus & Exams | S.D.G.S College Hindupur",
    description: "UG and Intermediate courses at S.D.G.S College Hindupur: eligibility, documents, academic calendar, exams and year-wise syllabus PDFs for B.Sc, B.A, BCA and BBA (APSCHE 2025-26).",
    crumb: "Academics"
  },
  "/students": {
    title: "Student Life: NCC, NSS, Sports & Placements | S.D.G.S College Hindupur",
    description: "Student life at S.D.G.S College Hindupur: NCC, NSS, sports, culturals, achievements, placements and career guidance, scholarships and internships.",
    crumb: "Students Corner"
  },
  "/students/ncc": {
    title: "NCC Unit at S.D.G.S College Hindupur | National Cadet Corps",
    description: "The NCC unit at S.D.G.S College Hindupur trains cadets in drill, leadership, camps and national service, guided by the Associate NCC Officer, Lt. M. R. Phanindhra.",
    crumb: "NCC",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/nss": {
    title: "NSS Unit at S.D.G.S College Hindupur | National Service Scheme",
    description: "NSS at S.D.G.S College Hindupur: community service, health drives, blood donation, tree plantation and special camps in nearby villages.",
    crumb: "NSS",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/sports": {
    title: "Sports: Kabaddi, Cricket & Athletics | S.D.G.S College Hindupur",
    description: "Sports at S.D.G.S College Hindupur: athletics, kabaddi, kho-kho, volleyball, cricket, the annual sports meet and inter-collegiate tournaments.",
    crumb: "Sports",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/culturals": {
    title: "Cultural Activities at S.D.G.S College Hindupur | Fests, Music & Drama",
    description: "Cultural activities at S.D.G.S College Hindupur: annual day, cultural fest, music, dance, drama and literary competitions.",
    crumb: "Culturals",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/achievements": {
    title: "Student Achievements & Awards | S.D.G.S College Hindupur",
    description: "Achievements of S.D.G.S College Hindupur students: university ranks, sports championships, NCC and NSS honours and cultural prizes.",
    crumb: "Achievements",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/placements": {
    title: "Campus Placements & Career Guidance | S.D.G.S College Hindupur",
    description: "Placements and career guidance at S.D.G.S College Hindupur: Training and Placement Cell, campus drives, aptitude, communication and interview training, and career guidance.",
    crumb: "Placements & Career",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/students/scholarships": {
    title: "Scholarships & Internships for Students | S.D.G.S College Hindupur",
    description: "Scholarship and internship support at S.D.G.S College Hindupur, with links to PM Internship, AICTE Internship, IIC and SWAYAM Plus.",
    crumb: "Scholarships",
    parent: { name: "Students Corner", path: "/students" }
  },
  "/infrastructure": {
    title: "Campus, Library, Labs & E-Classrooms | S.D.G.S College Hindupur",
    description: "S.D.G.S College Hindupur campus: library, laboratories, e-classroom, seminar hall, rainwater harvesting, 25 KW solar power, RO drinking water and Ambedkar Study Centre.",
    crumb: "Infrastructure"
  },
  "/alumni": {
    title: "Alumni Association & Network | S.D.G.S College Hindupur",
    description: "Six decades of S.D.G.S graduates. Meet distinguished alumni of S.D.G.S College Hindupur, register with the alumni network, reconnect with your batch and mentor current students.",
    crumb: "Alumni"
  },
  "/gallery": {
    title: "Photo Gallery: Campus, Events & Sports | S.D.G.S College Hindupur",
    description: "Photos of campus life, events, laboratories, sports, NCC and NSS activities at S.D.G.S College Hindupur.",
    crumb: "Gallery"
  },
  "/naac": {
    title: "NAAC B+ Accreditation, IQAC & SSR | S.D.G.S College Hindupur",
    description: "S.D.G.S College Hindupur is accredited by NAAC with B+ grade (CGPA 2.52). Download the NAAC certificates and Self Study Report (SSR), and view IQAC and the 7 criteria.",
    crumb: "NAAC"
  },
  "/contact": {
    title: "Contact & Location | S.D.G.S College Hindupur, Andhra Pradesh",
    description: "Contact S.D.G.S College, Hindupur, Andhra Pradesh. Call +91 63017 76991, email sdgsdegreecollege1965@gmail.com or send an admission enquiry.",
    crumb: "Contact Us"
  }
};

// Most descriptive title that still fits in search results (~70 characters).
const fit = (...titles) => titles.find((t) => t.length <= 70) || titles[titles.length - 1];

function deptTitle(d) {
  if (d.allUg) return "Telugu, Hindi & English Department | S.D.G.S College Hindupur";
  const p = d.programme.split(" · ")[0];
  const what = subjectsForDept(d.id).length ? "Syllabus & Faculty" : "Faculty & Courses";
  return fit(`${p} in Hindupur | ${what} | S.D.G.S College`, `${p} ${what} | S.D.G.S College Hindupur`, `${p} ${what.split(" ")[0]} | S.D.G.S College Hindupur`, `${p} | S.D.G.S College Hindupur`);
}

export function deptMeta(d) {
  return {
    title: deptTitle(d),
    description: `Study ${d.programme} at S.D.G.S College Hindupur. ${d.about}${subjectsForDept(d.id).length ? ` Download the year-wise ${d.name} syllabus PDFs (APSCHE 2025-26).` : ""} Faculty, photos and academic calendar.`.slice(0, 300),
    crumb: d.name
  };
}

const allProgrammes = () => SDGS.programmes.ug.map((p) => ({ p, ug: true })).concat(SDGS.programmes.intermediate.map((p) => ({ p, ug: false })));

export function sylMeta({ s, d }) {
  const g = groupOf(s);
  const courses = d.sems.flatMap((x) => x.courses.map(([, t]) => t));
  return {
    title: fit(`${s.subject} Syllabus ${d.label} (${semText(d).replace("Semesters", "Sem").replace("Semester", "Sem")}) | S.D.G.S College Hindupur`, `${s.subject} Syllabus ${d.label} | S.D.G.S College Hindupur`, `${s.subject} Syllabus ${d.label} | S.D.G.S Hindupur`),
    description: `${g.label} ${s.subject} syllabus, ${d.label} (${semText(d)}): ${courses.join(", ")}. APSCHE framework, w.e.f. AY ${SYLLABUS_INFO.effective}. Read online or download the PDF.`.slice(0, 300),
    crumb: d.label,
    parent: { name: s.subject + " syllabus", path: "/academics#syllabus" }
  };
}

export function progMeta({ p, ug }) {
  const name = ug ? p.name : "Intermediate " + p.code;
  return {
    title: fit(...[`: ${subjectsForProgramme(p.id).length ? "Eligibility & Syllabus" : "Subjects & Eligibility"} | S.D.G.S College`, ].map((x) => name + " in Hindupur" + x), name + " Course in Hindupur | S.D.G.S College"),
    description: `${name} (${ug ? p.subs.join(", ") : p.name}) at S.D.G.S College Hindupur. ${p.note} Eligibility, duration${subjectsForProgramme(p.id).length ? ", year-wise syllabus PDFs" : ""} and admission enquiry.`.slice(0, 300),
    crumb: p.code,
    parent: { name: "Academics", path: "/academics" }
  };
}

/* ---------- syllabus structured data ---------- */
const courseTitles = (d) => d.sems.flatMap((x) => x.courses.map(([c, t]) => `Semester ${x.n}, Course ${c}: ${t}`));
export const syllabusDocs = () => SYLLABUS.flatMap((s) => s.docs.map((d) => ({ s, d })));
function subjectCourseLd(s) {
  const g = groupOf(s);
  return {
    "@type": "Course",
    "@id": abs("/academics#syllabus-" + s.id),
    name: s.group === "lang" ? `${s.subject} (all UG programmes)` : `${g.label} ${s.subject}`,
    description: `${s.subject} syllabus at S.D.G.S College Hindupur, ${SYLLABUS_INFO.framework}, w.e.f. ${SYLLABUS_INFO.effective}.`,
    educationalLevel: "Undergraduate",
    inLanguage: s.lang || "en",
    provider: { "@id": abs("/#organization") },
    syllabusSections: s.docs.map((d) => ({
      "@type": "Syllabus",
      name: `${s.subject} syllabus, ${d.label} (Semester ${d.sems.map((x) => x.n).join(", ")})`,
      url: abs(d.file),
      encodingFormat: "application/pdf",
      description: courseTitles(d).join("; ")
    }))
  };
}

export function allRoutes() {
  return Object.keys(ROUTES)
    .concat(SDGS.departments.map((d) => "/departments/" + d.id))
    .concat(allProgrammes().map(({ p }) => "/academics/" + p.id))
    .concat(syllabusDocs().map(({ d }) => viewPath(d)));
}

const ORG = {
  "@type": ["CollegeOrUniversity", "EducationalOrganization"],
  "@id": abs("/#organization"),
  name: SDGS.name,
  alternateName: ["S.D.G.S College", "SDGS College Hindupur", "S.D.G.S. College, Hindupur"],
  url: abs("/"),
  logo: LOGO,
  image: LOGO,
  foundingDate: "1965",
  slogan: "A Legacy of Excellence since 1965",
  telephone: SDGS.contact.tel,
  email: SDGS.contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hindupur",
    addressRegion: "Andhra Pradesh",
    postalCode: "515201",
    addressCountry: "IN"
  },
  sameAs: [SDGS.social.facebook, SDGS.social.instagram, SDGS.social.twitter, SDGS.social.linkedin].filter(Boolean),
  parentOrganization: { "@type": "CollegeOrUniversity", name: "Sri Krishnadevaraya University" },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", credentialCategory: "Accreditation", name: "NAAC accreditation, Grade B+", recognizedBy: { "@type": "Organization", name: "National Assessment and Accreditation Council" } },
    { "@type": "EducationalOccupationalCredential", credentialCategory: "Recognition", name: "UGC recognition", recognizedBy: { "@type": "Organization", name: "University Grants Commission" } },
    { "@type": "EducationalOccupationalCredential", credentialCategory: "Approval", name: "AICTE approval", recognizedBy: { "@type": "Organization", name: "All India Council for Technical Education" } }
  ]
};

const faqLd = (list) => ({
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
});

/** Returns { title, description, canonical, jsonLd } for a pathname. */
export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  let meta = ROUTES[path];
  let dept = null;
  if (!meta && path.startsWith("/departments/")) {
    dept = SDGS.departments.find((d) => "/departments/" + d.id === path);
    if (dept) meta = deptMeta(dept);
  }
  let prog = null;
  if (!meta && path.startsWith("/academics/")) {
    prog = allProgrammes().find(({ p }) => "/academics/" + p.id === path);
    if (prog) meta = progMeta(prog);
  }
  let syl = null;
  if (!meta && path.startsWith("/syllabus/")) {
    syl = findDoc(path.split("/")[2]);
    if (syl) meta = sylMeta(syl);
  }
  if (!meta) {
    return { title: "Page not found | " + BRAND, description: ROUTES["/"].description, canonical: abs("/"), noindex: true, jsonLd: null };
  }
  const canonical = abs(path === "/" ? "/" : path);
  const graph = [ORG, { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: BRAND, publisher: { "@id": abs("/#organization") }, inLanguage: "en-IN" }];
  graph.push({ "@type": "WebPage", "@id": canonical + "#webpage", url: canonical, name: meta.title, description: meta.description, isPartOf: { "@id": abs("/#website") }, about: { "@id": abs("/#organization") }, inLanguage: "en-IN" });

  if (meta.crumb) {
    const items = [{ name: "Home", item: abs("/") }];
    if (dept) items.push({ name: "Departments", item: abs("/departments") });
    if (meta.parent) items.push({ name: meta.parent.name, item: abs(meta.parent.path) });
    items.push({ name: meta.crumb, item: canonical });
    graph.push({ "@type": "BreadcrumbList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })) });
  }
  if (path === "/") graph.push(faqLd(FAQ_HOME));
  if (path === "/infrastructure") graph.push(faqLd(FAQ_CAMPUS));
  if (path === "/academics") {
    graph.push(faqLd(FAQ_ADMISSIONS));
    const all = [
      ...SDGS.programmes.intermediate.map((p) => ({ name: "Intermediate " + p.code + " (" + p.name + ")", d: p.note })),
      ...SDGS.programmes.ug.map((p) => ({ name: p.name + " " + p.subs.join(", "), d: p.note }))
    ];
    graph.push({
      "@type": "ItemList", name: "Programmes at S.D.G.S College Hindupur",
      itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Course", name: c.name, description: c.d, provider: { "@id": abs("/#organization") } } }))
    });
  }
  if (path === "/academics") {
    graph.push({ "@type": "ItemList", name: "Year-wise syllabus PDFs at S.D.G.S College Hindupur", itemListElement: SYLLABUS.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: subjectCourseLd(s) })) });
  }
  if (prog) {
    const parts = subjectsForProgramme(prog.p.id).map(subjectCourseLd);
    graph.push({ "@type": "Course", name: prog.ug ? prog.p.name : "Intermediate " + prog.p.code, description: prog.p.note, provider: { "@id": abs("/#organization") }, ...(parts.length ? { hasPart: parts } : {}) });
  }
  if (syl) {
    const { s: subj, d } = syl;
    graph.push({
      "@type": ["LearningResource", "Syllabus"],
      "@id": canonical + "#syllabus",
      name: `${subj.subject} syllabus, ${d.label} (${semText(d)})`,
      url: canonical,
      learningResourceType: "Syllabus",
      educationalLevel: "Undergraduate",
      inLanguage: subj.lang === "te" ? "te" : "en",
      isPartOf: subjectCourseLd(subj),
      provider: { "@id": abs("/#organization") },
      encoding: { "@type": "MediaObject", contentUrl: abs(d.file), encodingFormat: "application/pdf" },
      hasPart: d.sems.flatMap((x) => x.courses.map(([c, t]) => ({ "@type": "Course", name: `Course ${c}: ${t}`, courseCode: c, description: `Semester ${x.n}`, provider: { "@id": abs("/#organization") } })))
    });
  }
  if (dept) {
    const parts = subjectsForDept(dept.id).map(subjectCourseLd);
    graph.push({ "@type": "Course", name: dept.programme, description: dept.about, provider: { "@id": abs("/#organization") }, ...(parts.length ? { hasPart: parts } : {}) });
  }
  return { ...meta, canonical, image: OG, jsonLd: { "@context": "https://schema.org", "@graph": graph } };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Head HTML string used by the prerenderer. */
export function headHtml(pathname) {
  const s = getSeo(pathname);
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<link rel="canonical" href="${s.canonical}" />`,
    s.noindex ? `<meta name="robots" content="noindex, follow" />` : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${s.canonical}" />`,
    `<meta property="og:image" content="${s.image || OG}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(s.title)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${s.image || OG}" />`,
    `<meta name="geo.region" content="IN-AP" />`,
    `<meta name="geo.placename" content="Hindupur" />`,
    s.jsonLd ? `<script type="application/ld+json">${JSON.stringify(s.jsonLd).replace(/</g, "\\u003c")}</script>` : ""
  ].join("\n    ");
}
