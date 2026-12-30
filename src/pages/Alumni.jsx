/* Names and designations as given in the college's alumni list. */
const ALUMNI = [
  ["Dr. C. N. Gopinath Reddy, IPS", "Additional Director General of Police, Govt. of A.P.", "gopinath-reddy"],
  ["Sri K. Aravinda Rao, IPS", "IG Intelligence, Govt. of A.P.", "aravinda-rao"],
  ["Sri J. A. Chowdary", "M.Tech., IIT Chennai · Managing Director, NVIDIA Graphics Pvt. Ltd.", "ja-chowdary"],
  ["Sri P. Abdul Ghani", "Former MLA, Hindupur (2009)", "abdul-ghani"],
  ["Sri C. C. Venkataramudu", "Former MLA, Hindupur (1999)", "venkataramudu"],
  ["Sri Pamisetty Ranganayakulu", "Former MLA, Hindupur (2004)", "ranganayakulu"],
  ["Sri Shaik Mohammed Iqbal", "MLC, Hindupur", "mohammed-iqbal"],
  ["Smt. N. Jyothi Reddy", "Former MLA, Gauribidanur (1994)", "jyothi-reddy"],
  ["Prof. (Dr.) N. S. Sreenivasulu", "Professor", "sreenivasulu"],
  ["Dr. D. K. Sreenivasa Babu", "Defence scientist, Balasore, Odisha", "sreenivasa-babu"]
];

import Icon from "../components/Icon.jsx";
import { Img, LeadForm, PageHero, Split } from "../components/ui.jsx";

export default function Alumni() {
  return (
    <>
      <PageHero title={<>Once S.D.G.S, <em>always</em> S.D.G.S.</>} img="graduation" crumbs={[{ t: "Alumni" }]}
        lead="The S.D.G.S College alumni network connects six decades of graduates from Hindupur who now serve as teachers, doctors, officers, entrepreneurs and leaders." />

      <section className="section">
        <div className="frame">
          <div className="sec-head">
            <div><span className="eyebrow" data-reveal>Why join</span><Split>Stay <em>connected</em> to where it began.</Split></div>
            <p className="lead" data-reveal>The alumni network keeps graduates in touch with the college and with each other, across six decades of batches.</p>
          </div>
          <div className="cards-4" data-stagger="0.08">
            {[["users", "Reconnect", "Find classmates and teachers from your batch."], ["heart", "Mentor", "Guide current students on careers and higher studies."], ["briefcase", "Opportunities", "Share jobs, internships and business contacts."], ["calendar", "Reunions", "Join homecomings and the diamond jubilee celebrations."]].map(([i, h, p]) => (
              <article className="card spot" key={h}><span className="ic"><Icon name={i} /></span><h3>{h}</h3><p>{p}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" id="pride">
        <div className="frame">
          <div className="sec-head">
            <div><span className="eyebrow" data-reveal>Alumni pride</span><Split>Moments that make us <em>proud.</em></Split></div>
            <p className="lead" data-reveal>Our graduates come back to celebrate the college, and carry its name to the highest honours.</p>
          </div>
          <div className="moments two" data-stagger="0.1">
            <figure>
              <Img k="realFelicitation" w={1100} alt="Felicitation by the B.Com 1973-76 batch at S.D.G.S Group of Institutions, Hindupur" />
              <figcaption>Felicitation by the B.Com 1973-76 batch, S.D.G.S Group of Institutions</figcaption>
            </figure>
            <figure>
              <Img k="realAward" w={1100} alt="A national honour received by a member of the S.D.G.S family" style={{ objectPosition: "50% 40%" }} />
              <figcaption>A national honour for the S.D.G.S family</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section ivory">
        <div className="frame">
          <div className="sec-head">
            <div><span className="eyebrow" data-reveal>Distinguished alumni</span><Split>Faces of our <em>legacy.</em></Split></div>
            <p className="lead" data-reveal>Former students of S.D.G.S College who went on to serve in policing, public life, technology, academia and defence research.</p>
          </div>
          <div className="people people-5" data-stagger="0.07">
            {ALUMNI.map(([name, role, photo]) => (
              <article className="person" key={name}>
                <div className="ph"><Img k={"/assets/photos/refined/alumni-" + photo + ".jpg"} alt={name + ", alumnus of S.D.G.S College Hindupur"} /></div>
                <div className="meta"><b>{name}</b><span>{role}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark on-dark" id="register" style={{ overflow: "hidden" }}>
        <div className="dark-glow"></div>
        <div className="frame split-2" style={{ position: "relative" }}>
          <div>
            <span className="eyebrow" data-reveal>Alumni registration</span>
            <Split style={{ marginTop: 14 }}>Add your name to <em>sixty years</em> of history.</Split>
            <p className="lead" data-reveal style={{ marginTop: 18 }}>Register with the S.D.G.S alumni network to receive reunion invites and opportunities to give back.</p>
            <div className="media img-reveal" style={{ marginTop: 30, aspectRatio: "16/10" }}><Img k="friends" w={1000} alt="S.D.G.S alumni reunion" /></div>
          </div>
          <div className="finder-card on-glass" style={{ minHeight: 0 }} data-reveal="scale">
            <h3 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: "2rem", marginBottom: 18 }}>Register as alumni</h3>
            <LeadForm id="alumni" kind="alumni" fields="alumni" glass cta="Register" />
          </div>
        </div>
      </section>
    </>
  );
}
