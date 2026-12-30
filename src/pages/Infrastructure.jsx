import Icon from "../components/Icon.jsx";
import { Faq, Img, PageHero, Split, SubNav } from "../components/ui.jsx";
import { FAQ_CAMPUS } from "../seo.js";

const ITEMS = [
  { id: "library", ic: "book", tag: "Library", img: "libraryBuilding", h: <>A library for <em>deep</em> work.</>, p: "The S.D.G.S College library gives students and faculty access to books, journals, magazines, newspapers, reference materials, e-journals and online resources, with spacious seating for reading, research and self-study.", pts: ["Open 8:30 AM to 6:00 PM for all students and faculty", "Automated library services, internet and Wi-Fi", "Reading room, discussion room and self-study facilities", "Book Bank for economically disadvantaged students", "Competitive examination and career materials"],
    more: [
      ["Borrowing rules", ["Students can borrow up to 3 books, 2 journals and 2 CDs", "Books are issued for 10 days to students and up to one month to faculty", "Journals and CDs are issued for 3 days to students and one week to faculty", "Books may be renewed if there are no reservations", "Reference books, project reports and current journal issues are for use inside the library", "Late returns are fined, and lost or damaged items attract replacement charges"]],
      ["Code of conduct", ["Maintain silence and keep mobile phones in silent mode", "Carry a valid college identity card and sign the library register", "Keep personal belongings in the storage area", "Food and drinks are not permitted", "Handle library materials with care and return them on time"]]
    ] },
  { id: "labs", ic: "microscope", tag: "Labs", img: "chemLabStudents", h: <>Learn by <em>doing.</em></>, p: "Laboratories for physics, chemistry, botany, zoology and computer science give students hands-on practice alongside theory.", pts: ["Physics and chemistry labs", "Botany and zoology labs", "Computer labs with internet"],
    photos: [["physicsLab", "Physics lab"], ["botanyLab", "Botany lab"], ["zoologyLab", "Zoology lab"], ["computerLabHall", "Computer lab"], ["computerLabStudents", "Students in the computer lab"], ["chem", "Chemistry lab"]] },
  { id: "eclassrooms", ic: "cpu", tag: "E-classrooms", img: "classroom", h: <>Classrooms gone <em>digital.</em></>, p: "The e-classroom has high-speed internet and an interactive digital board, making teaching more interactive and helping students build creative, communication, presentation and organisational skills.", pts: ["Interactive digital board", "High-speed internet connectivity", "Modern, technology-enabled teaching methods", "360° Virtual Reality (VR) learning experiences, followed by discussions with SCIL Labs staff"] },
  { id: "videoconf", ic: "users", tag: "Video conference hall", img: "laptop", h: <>Experts, <em>one call</em> away.</>, p: "The video conference hall connects students with experts, universities and webinars from anywhere, without leaving the campus.", pts: ["Webinars and online guest lectures", "University and government video meetings", "Virtual workshops and trainings"] },
  { id: "seminar", ic: "mic", tag: "Seminar hall", img: "realSeminarHall", h: <>Where ideas are <em>shared.</em></>, p: "A spacious 4,000 sq. ft. air-conditioned conference hall with modern teaching aids hosts guest lectures, symposia, seminars and placement training throughout the year.", pts: ["LCD, slide and overhead projectors", "Guest lectures, symposia and seminars", "Placement training programmes", "Educational video screenings with subject faculty"] },
  { id: "auditorium", ic: "mic", tag: "Auditorium", img: "crowd", h: <>A stage for <em>every</em> voice.</>, p: "The auditorium hosts cultural programmes, celebrations, award functions and the annual day.", pts: ["Cultural events and annual day", "Orientation and award functions", "College-wide celebrations"] }
];

const OTHER = [
  { id: "solar", ic: "sun", tag: "Solar energy", img: "solarPanels", h: <>Powered by the <em>sun.</em></>, p: "The college has installed a 25 KW solar power system connected to the grid through A.P.S.P.D.C.L. It saves electricity, reduces power consumption and promotes renewable energy.", pts: ["Solar power capacity: 25 KW", "Average daily generation: 100 units", "Daily grid consumption before installation: 140–160 units", "Daily grid consumption after installation: 50–60 units"] },
  { id: "water", ic: "glass", tag: "Mineral water facility", img: "waterPlant", h: <>Safe water, <em>every day.</em></>, p: "A centralised Reverse Osmosis (RO) purification plant with a capacity of 20,000 litres per day gives students and staff clean, hygienic drinking water across the campus.", pts: ["RO plant capacity: 20,000 litres per day", "Purified drinking water across the campus", "Promotes hygiene and protects against waterborne diseases"] }
];

const RAIN = [
  "To conserve rainwater and minimise water wastage.",
  "To promote groundwater recharge.",
  "To encourage the sustainable use of water resources.",
  "To create awareness about water conservation among students and staff.",
  "To contribute towards an eco-friendly campus environment."
];

const Checks = ({ items, ...rest }) => <ul className="check-list" {...rest}>{items.map((p) => <li key={p}><Icon name="checkCircle" />{p}</li>)}</ul>;

function Facility({ it }) {
  return (
    <>
      <article className="infra-row" id={it.id}>
        <div className="media img-reveal"><Img k={it.img} w={1100} alt={it.tag + " at S.D.G.S College Hindupur"} /></div>
        <div>
          <span className="tag" data-reveal><i><Icon name={it.ic} /></i>{it.tag}</span>
          <Split>{it.h}</Split>
          <p className="lead" data-reveal>{it.p}</p>
          <Checks items={it.pts} data-stagger="0.06" style={{ marginTop: 20 }} />
        </div>
      </article>
      {it.more && (
        <div className="infra-more">
          {it.more.map(([h, list]) => <div key={h} data-reveal><h3>{h}</h3><Checks items={list} /></div>)}
        </div>
      )}
      {it.photos && (
        <div className="moments infra-photos" data-stagger="0.06">
          {it.photos.map(([k, cap]) => <figure key={k}><Img k={k} w={900} alt={cap + " at S.D.G.S College Hindupur"} /><figcaption>{cap}</figcaption></figure>)}
        </div>
      )}
    </>
  );
}

export default function Infrastructure() {
  return (
    <>
      <PageHero title={<>Campus & <em>infrastructure.</em></>} img="library" crumbs={[{ t: "Infrastructure" }]}
        lead="The S.D.G.S College campus in Hindupur includes a central library, laboratories, e-classrooms, a video conference hall, a seminar hall and an auditorium, along with rainwater harvesting, solar power, a mineral water facility and the Dr. B. R. Ambedkar Study Centre." />
      <SubNav items={ITEMS.map((i) => [i.id, i.tag]).concat([["rainwater", "Rainwater Harvesting"], ["other", "Other Facilities"], ["faq", "FAQ"]])} />
      <section className="section-sm">
        <div className="frame">{ITEMS.map((it) => <Facility it={it} key={it.id} />)}</div>
      </section>

      <section className="section ivory" id="rainwater" aria-labelledby="rain-h">
        <div className="frame">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-reveal>Rainwater harvesting</span>
              <Split id="rain-h">Every drop <em>counts.</em></Split>
            </div>
            <p className="lead" data-reveal>SDGS College, Hindupur, recognises the importance of water conservation and sustainable resource management. The institution encourages the responsible use of natural resources through rainwater harvesting practices.</p>
          </div>
          <div className="split-2" style={{ alignItems: "start" }}>
            <div className="prose">
              <p data-reveal>Rainwater harvesting is an effective method of collecting and conserving rainwater from rooftops and other suitable surfaces. The collected rainwater is channelled through appropriate drainage systems for storage or groundwater recharge, helping to reduce water wastage and improve water availability.</p>
              <p data-reveal>The college promotes awareness among students and staff about the importance of water conservation and the need to adopt environmentally responsible practices. These initiatives reflect the institution's commitment to environmental sustainability and the conservation of natural resources.</p>
            </div>
            <div>
              <h3 data-reveal style={{ marginBottom: 16 }}>Objectives</h3>
              <ul className="check-list" data-stagger="0.06">{RAIN.map((p) => <li key={p}><Icon name="drop" />{p}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="other" aria-labelledby="other-h">
        <div className="frame">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-reveal>Other facilities</span>
              <Split id="other-h">A greener, <em>caring</em> campus.</Split>
            </div>
            <p className="lead" data-reveal>Sustainability and student welfare facilities that support everyday life at S.D.G.S.</p>
          </div>
          {OTHER.map((it) => <Facility it={it} key={it.id} />)}
          <article className="infra-row" id="ambedkar">
            <div>
              <span className="tag" data-reveal><i><Icon name="landmark" /></i>Dr. B. R. Ambedkar Study Centre</span>
              <Split>Equality, knowledge, <em>responsibility.</em></Split>
              <p className="lead" data-reveal>The centre promotes the vision, values and ideas of Bharat Ratna Dr. B. R. Ambedkar, and creates awareness among students about his life, contributions and teachings.</p>
            </div>
            <div>
              <Checks items={["Competitions and awareness programmes for students", "Interactions with experts on equality, social justice and education", "Encourages students to follow the values of equality, knowledge and social responsibility", "Coordinator: E. Ashwarthanarayana"]} data-stagger="0.06" />
            </div>
          </article>
        </div>
      </section>

      <section className="section ivory" id="faq" aria-labelledby="cfaq-h">
        <div className="frame split-2" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow" data-reveal>Campus FAQ</span>
            <Split id="cfaq-h" style={{ marginTop: 14 }}>Questions, <em>answered.</em></Split>
          </div>
          <Faq items={FAQ_CAMPUS} />
        </div>
      </section>
    </>
  );
}
