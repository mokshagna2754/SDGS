/* =========================================================
 S.D.G.S College · Site content & settings
 Edit this file to update contacts, notifications, images,
 departments and the lead-capture endpoint.
 ========================================================= */
// Placeholder photography (Unsplash). Replace any value with a local path,
// e.g. "assets/photos/campus.jpg", once the college provides its own pictures.
const U = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;
// College's own photographs (refined copies in public/assets/photos).
const P = (name) => `/assets/photos/refined/${name}.webp`;

export const SDGS = {
  name: "Saradamba Dasa Govindiah Setty College",
  short: "S.D.G.S College",
  place: "Hindupur",
  founded: 1965,

  // PLACEHOLDER: set to the college's real domain before going live.
  // Used for canonical URLs, Open Graph, JSON-LD and sitemap.xml.
  siteUrl: "https://www.sdgscollegehindupur.in",

  contact: {
    phone: "+91 63017 76991",
    tel: "+916301776991",
    whatsapp: "916301776991",
    email: "sdgsdegreecollege1965@gmail.com",
    address: "S.D.G.S College, Hindupur, Sri Sathya Sai District, Andhra Pradesh 515201",
    mapQuery: "SDGS College Hindupur"
  },

  social: {
    facebook: "https://www.facebook.com/share/1DAtKqbtgx/",
    instagram: "https://www.instagram.com/sdgs__official",
    twitter: "https://x.com/SDGScampus",
    linkedin: "",  // to be shared by the college
    whatsapp: "https://wa.me/916301776991"
  },

  // Official Andhra Pradesh State Council of Higher Education site (linked from the Syllabus section).
  apsche: "https://apsche.ap.gov.in/",

  // Optional: URL that accepts a JSON POST of every enquiry (Google Apps Script,
  // Formspree, a CRM webhook...). Leave empty to route enquiries to WhatsApp only.
  leadEndpoint: "",

  notifications: [
    { text: "WELCOME TO S.D.G.S COLLEGE", hot: true },
    { text: "Admission enquiries open for Intermediate & UG programmes", href: "/academics#admissions", isNew: true },
    { text: "Celebrating 60 years · A Legacy of Excellence since 1965", href: "/about#history" },
    { text: "Accredited by NAAC with B+ Grade", href: "/naac" },
    { text: "Examination details & academic calendar", href: "/academics#examinations" },
    { text: "NSS & NCC enrolments for the new academic year", href: "/students" }
  ],

  img: {
    realCampus: P("campus-building"),
    realLibrary: P("library"),
    realChemLab: P("chemistry-lab"),
    realComputerLab: P("computer-lab"),
    realSeminarHall: P("seminar-hall"),
    realNccSalute: P("ncc-salute"),
    realNccParade: P("ncc-parade"),
    realNccGuard: P("ncc-guard-of-honour"),
    realNss: P("nss-swachh-bharat"),
    realYoga: P("yoga-day"),
    realCollegeDay: P("college-day-2022"),
    realTemple: P("founder-memorial"),
    realFelicitation: P("alumni-felicitation"),
    realAward: "/assets/photos/refined/national-award.png",
    realGate: P("college-gate"),
    realGardenMemorial: P("campus-memorial"),
    realWomensTeam: P("womens-team-trophy"),
    realFootball: P("football-team"),
    realAthletics: P("athletics-championship"),
    realCricket: P("cricket-nets"),
    realCourt: P("basketball-court"),
    founder: P("founder"),
    campus: P("campus-building"),
    graduation: P("stock-graduation"),
    lecture: P("stock-lecture"),
    students: P("stock-students"),
    friends: P("stock-friends"),
    classroom: P("stock-classroom"),
    hall: P("seminar-hall"),
    library: P("library"),
    library2: P("library"),
    library3: P("library"),
    libraryWalk: P("library"),
    lab: P("chemistry-lab"),
    chem: P("chemistry-lab"),
    cells: P("stock-cells"),
    sports: P("athletics-championship"),
    maths: P("stock-maths"),
    code: P("computer-lab"),
    laptop: P("computer-lab"),
    team: P("stock-team"),
    solar: P("stock-solar"),
    crowd: P("college-day-2022"),
    auditorium: P("seminar-hall"),
    emptyClass: P("stock-emptyClass"),
    books: P("stock-books"),
    notebook: P("stock-notebook"),
    study: P("stock-study"),
    zoology: "/assets/photos/refined/zoology.jpg",
    principal: "/assets/photos/refined/principal-polaiah.jpg",
    chemLabStudents: "/assets/photos/refined/chemistry-lab-students.jpg",
    physicsLab: "/assets/photos/refined/physics-lab.jpg",
    botanyLab: "/assets/photos/refined/botany-lab.jpg",
    zoologyLab: "/assets/photos/refined/zoology-lab.jpg",
    computerLabHall: "/assets/photos/refined/computer-lab-hall.jpg",
    computerLabStudents: "/assets/photos/refined/computer-lab-students.jpg",
    libraryBuilding: "/assets/photos/refined/library-building.jpg",
    solarPanels: "/assets/photos/refined/solar-panels.jpg",
    waterPlant: "/assets/photos/refined/ro-water-plant.jpg",
    nssOldAgeHome: "/assets/photos/refined/nss-old-age-home.jpg",
    nccOfficer: "/assets/photos/refined/ncc-officer-phanindhra.jpg"
  },

  programmes: {
    intermediate: [
      { id: "mpc", code: "MPC", name: "Mathematics, Physics, Chemistry", subs: ["Mathematics", "Physics", "Chemistry"], note: "Gateway to engineering, physical sciences and B.Sc. Mathematics / Computer Science." },
      { id: "bipc", code: "BiPC", name: "Biology, Physics, Chemistry", subs: ["Botany", "Zoology", "Physics", "Chemistry"], note: "The route to medicine, life sciences and B.Sc. Botany / Zoology." },
      { id: "mbipc", code: "MBiPC", name: "Maths, Biology, Physics, Chemistry", subs: ["Mathematics", "Botany", "Zoology", "Physics", "Chemistry"], note: "Keeps both engineering and medical doors open." },
      { id: "cec", code: "CEC", name: "Civics, Economics, Commerce", subs: ["Civics", "Economics", "Commerce"], note: "Strong foundation for B.Com, BBA, CA and civil services." },
      { id: "mec", code: "MEC", name: "Mathematics, Economics, Commerce", subs: ["Mathematics", "Economics", "Commerce"], note: "Quantitative commerce for finance, analytics and CA." },
      { id: "hec", code: "HEC", name: "History, Economics, Civics", subs: ["History", "Economics", "Civics"], note: "Humanities pathway to B.A., law and public services." }
    ],
    // depts: department ids that teach the programme (linked from its page)
    ug: [
      { id: "bsc-honours", code: "B.Sc", name: "B.Sc. (Honours)", subs: ["Botany", "Zoology", "Mathematics", "Computer Science"], depts: ["botany", "zoology", "mathematics", "computer-science"], note: "Four-year honours degree with deep specialisation and lab-intensive learning." },
      { id: "bcom", code: "B.Com", name: "B.Com", subs: ["Computer Applications"], depts: ["commerce"], note: "Accounting, taxation and business combined with computer applications." },
      { id: "ba-honours", code: "B.A", name: "B.A. (Honours)", subs: ["Economics"], depts: ["economics"], note: "Economic thinking, policy and society for public life and research." },
      { id: "bca-honours", code: "BCA", name: "B.C.A. (Honours)", subs: ["Programming", "Data", "Web & Cloud"], depts: ["bca"], note: "Industry-ready computing: software, databases, networks and projects." },
      { id: "bba-honours", code: "BBA", name: "B.B.A. (Honours)", subs: ["Management", "Marketing", "Finance", "HR"], depts: ["bba"], note: "Four-year honours degree in management, marketing, finance and HR for entrepreneurs and future leaders." }
    ]
  },

  departments: [
    { id: "botany", name: "Botany", stream: "Science", img: "cells", photos: ["botanyLab"], programme: "B.Sc. (Honours) Botany",
      about: "Plant science from cell to ecosystem, with herbarium work, field studies and lab-based plant physiology." },
    { id: "zoology", name: "Zoology", stream: "Science", img: "zoology", photos: ["zoologyLab"], programme: "B.Sc. (Honours) Zoology",
      about: "Animal diversity, physiology, genetics and ecology taught through lab practice and field visits." },
    { id: "mathematics", name: "Mathematics", stream: "Science", img: "maths", programme: "B.Sc. (Honours) Mathematics",
      about: "Rigorous foundations in algebra, analysis and applied mathematics that power science, finance and technology." },
    { id: "computer-science", name: "Computer Science", stream: "Science", img: "code", photos: ["computerLabHall", "computerLabStudents"], programme: "B.Sc. (Honours) Computer Science",
      about: "Programming, data structures, databases and emerging technologies, taught hands-on in modern computer labs." },
    { id: "commerce", name: "Commerce", stream: "Commerce", img: "team", programme: "B.Com (Computer Applications)",
      about: "Accounting, taxation, banking and business law combined with digital tools for the modern economy." },
    { id: "bca", name: "Computer Applications", stream: "Computing", img: "laptop", photos: ["computerLabStudents", "computerLabHall"], programme: "B.C.A. (Honours)",
      about: "Software development, web technologies and project work that prepares students for the IT industry." },
    { id: "bba", name: "Business Administration", stream: "Management", img: "students", programme: "B.B.A. (Honours)",
      about: "Management, marketing, finance and human resources with case studies, presentations and industry exposure." },
    { id: "economics", name: "Economics", stream: "Arts", img: "books", programme: "B.A. (Honours) Economics",
      about: "Micro and macro economics, Indian economy and data-driven policy analysis." },
    // sections: each language gets its own section on the department page; syllabus is the subject id in syllabus.js
    { id: "languages", name: "Languages", stream: "Languages", img: "lecture", programme: "Telugu, Hindi and English", allUg: true,
      about: "Telugu, Hindi and English for undergraduate students, building reading, writing, communication and an appreciation of literature.",
      sections: [
        { id: "telugu", name: "Telugu", native: "తెలుగు", syllabus: "telugu", text: "The Telugu section introduces students to Telugu literature, from prose and poetry to creative writing, and keeps the regional language at the heart of college life.", points: ["Telugu prose, poetry and literature", "Creative writing in Telugu", "General Telugu in Semesters I to III"] },
        { id: "hindi", name: "Hindi", native: "हिन्दी", syllabus: "hindi", text: "The Hindi section covers prose, short stories, poetry and the history of Hindi literature, with grammar and essay writing in every stage of the course.", points: ["Prose, short stories and poetry", "History of Hindi literature", "Grammar and essay writing"] },
        { id: "english", name: "English", syllabus: "english", text: "The English section builds confident communication through the English Bridge courses: life skills, communicating and connecting, and preparing for a global future.", points: ["Spoken and written communication", "Life skills and confidence building", "Three English Bridge courses in Semesters I to III"] }
      ] }
  ],

  gallery: [
    { img: "realCampus", cap: "Main building", cat: "campus" },
    { img: "realNccSalute", cap: "NCC parade", cat: "events" },
    { img: "realAthletics", cap: "SKU inter-collegiate athletics", cat: "sports" },
    { img: "realLibrary", cap: "Central library", cat: "campus" },
    { img: "realChemLab", cap: "Chemistry lab", cat: "labs" },
    { img: "realWomensTeam", cap: "Women's team champions", cat: "sports" },
    { img: "realNss", cap: "NSS Swachh Bharat drive", cat: "events" },
    { img: "realComputerLab", cap: "Computer lab", cat: "labs" },
    { img: "realNccParade", cap: "NCC march past", cat: "events" },
    { img: "realFootball", cap: "Football team", cat: "sports" },
    { img: "realYoga", cap: "Yoga Day", cat: "events" },
    { img: "realSeminarHall", cap: "Seminar hall", cat: "academics" },
    { img: "libraryBuilding", cap: "Central library building", cat: "campus" },
    { img: "physicsLab", cap: "Physics lab", cat: "labs" },
    { img: "chemLabStudents", cap: "Students in the chemistry lab", cat: "labs" },
    { img: "botanyLab", cap: "Botany lab", cat: "labs" },
    { img: "zoologyLab", cap: "Zoology lab", cat: "labs" },
    { img: "computerLabHall", cap: "Computer lab hall", cat: "labs" },
    { img: "nssOldAgeHome", cap: "NSS volunteers at an old age home", cat: "events" },
    { img: "realCricket", cap: "Cricket nets", cat: "sports" },
    { img: "realCourt", cap: "Basketball court", cat: "sports" },
    { img: "realCollegeDay", cap: "College Day 2022", cat: "events" },
    { img: "realTemple", cap: "Temple on campus", cat: "campus" },
    { img: "realGate", cap: "College entrance", cat: "campus" },
    { img: "realGardenMemorial", cap: "Memorial in the campus garden", cat: "campus" },
    { img: "realFelicitation", cap: "B.Com 1973-76 batch felicitation", cat: "events" },
    { img: "realAward", cap: "A national honour for the S.D.G.S family", cat: "events" },
    { img: "/assets/photos/refined/event-jagruthi-2013.webp", cap: "Jagruthi 2013 college fest", cat: "events" },
    { img: "/assets/photos/refined/event-ncc-review.webp", cap: "Salute at the NCC parade", cat: "events" },
    { img: "/assets/photos/refined/event-lamp-lighting.webp", cap: "Lamp lighting ceremony", cat: "events" },
    { img: "/assets/photos/refined/event-ncc-escort.webp", cap: "NCC cadets escorting guests", cat: "events" },
    { img: "/assets/photos/refined/event-ribbon-cutting.webp", cap: "Inauguration ceremony", cat: "events" },
    { img: "/assets/photos/refined/event-ncc-dais.webp", cap: "Guests at the NCC parade", cat: "events" },
    { img: "/assets/photos/refined/event-guests-arrive.webp", cap: "Guests arriving on campus", cat: "events" },
    { img: "/assets/photos/refined/event-plaque.webp", cap: "Plaque unveiling", cat: "events" },
    { img: "/assets/photos/refined/event-award.webp", cap: "Award ceremony", cat: "events" }
  ]
};

export default SDGS;
