import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "../components/Icon.jsx";
import { Split } from "../components/ui.jsx";
import { MotionRoot, Swap } from "../components/Motion.jsx";
import NotFound from "./NotFound.jsx";
import { SYLLABUS, SYLLABUS_INFO, fileName, findDoc, groupOf, semText, sizeLabel, slots, viewPath } from "../syllabus.js";
import { useSyllabusContent } from "../lib/syllabusContent.js";
import { isUnit, lines, summaryOf, unitParts, withoutLeadIns } from "../lib/syllabusText.js";

/* A student-friendly study guide built from the official syllabus text: plain-English section names,
   an "at a glance" overview and units that open on tap. Ticking progress lives in the downloadable
   offline Exam Prep Planner (scripts/build-planners.mjs), not on the website. */

const anchor = (code) => "course-" + code.toLowerCase();

// Official headings → what a student actually wants to know.
const FRIENDLY = {
  "Course Objectives": ["What you'll learn", "target"],
  "Learning Outcomes": ["By the end, you'll be able to", "check"],
  "Text Books": ["Books to read", "book"],
  "Reference Books": ["Further reading", "book"],
  "Web Resources": ["Useful links", "arrowUR"],
  "Co-curricular Activities": ["Activities & projects", "users"],
  "Practicals": ["Experiments & lab exercises", "flask"],
  "Question Paper Pattern": ["How you'll be assessed", "file"],
  Syllabus: ["Lab syllabus", "flask"],
  Overview: ["About this course", "file"]
};
const friendly = (h) => FRIENDLY[h] || [h, "file"];

/** A list that shows the first few items and lets students open the rest. */
function ShortList({ items, limit = 4, numbered }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, limit);
  const Tag = numbered ? "ol" : "ul";
  return (
    <>
      <Tag className={"sv-easy" + (numbered ? " num" : "")}>
        {shown.map((t, i) => <li key={i}>{t}</li>)}
      </Tag>
      {items.length > limit && (
        <button type="button" className="sv-more-btn" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? "Show less" : `Show all ${items.length}`}<Icon name="chevron" />
        </button>
      )}
    </>
  );
}

/* ---------- units: tap to open, tick when covered ---------- */
function Unit({ u, index }) {
  const no = u.h.replace(/^Unit\s+/, "");
  const { topics, notes } = unitParts(u.blocks);
  return (
    <details className="sv-unit" open={index === 0 || undefined}>
      <summary>
        <span className="sv-unit-mark" aria-hidden="true">{no}</span>
        <span className="sv-unit-title">
          <small>Unit {no}</small>
          <b>{u.sub ? u.sub.replace(/[:.]$/, "") : `Unit ${no} topics`}</b>
        </span>
        <span className="sv-unit-count">{topics.length} topic{topics.length === 1 ? "" : "s"}</span>
        <Icon name="chevron" />
      </summary>
      <div className="sv-unit-in">
        {topics.length > 0 && (
          <ul className={"sv-topics" + (topics.length > 5 && topics.every((t) => !t.term && t.text.length < 70) ? " cols" : "")}>
            {topics.map((t, j) => (
              <li key={j}>
                {t.no && <span className="sv-tno">{t.no}</span>}
                <span>{t.term && <strong>{t.term}: </strong>}{t.text}</span>
              </li>
            ))}
          </ul>
        )}
        {notes.length > 0 && (
          <div className="sv-notes">
            {notes.map((n, j) => <p key={j}><Icon name={/eval|assess/i.test(n.label) ? "check" : /outcome/i.test(n.label) ? "target" : "users"} /><b>{n.label}</b><span>{n.text}</span></p>)}
          </div>
        )}
      </div>
    </details>
  );
}

/** Folded extras (books, links, activities, lab lists): open only when needed. */
function Extra({ s }) {
  const [label, icon] = friendly(s.h);
  const items = lines(s.blocks);
  return (
    <details className="sv-extra">
      <summary><Icon name={icon} /><span>{label}</span><small>{items.length}</small><Icon name="chevron" /></summary>
      <div className="sv-extra-in">
        {s.sub && <p className="sv-sub">{s.sub}</p>}
        <ul className="sv-easy">{items.map((t, i) => <li key={i}>{/^https?:\/\//.test(t) ? <a href={t} target="_blank" rel="noopener">{t}</a> : t}</li>)}</ul>
      </div>
    </details>
  );
}

/** One part (theory or lab) of a course. */
function Part({ sections }) {
  const objectives = sections.find((s) => s.h === "Course Objectives");
  const outcomes = sections.find((s) => s.h === "Learning Outcomes");
  const units = sections.filter((s) => isUnit(s.h));
  const rest = sections.filter((s) => s !== objectives && s !== outcomes && !isUnit(s.h));
  return (
    <>
      {(objectives || outcomes) && (
        <div className={"sv-goals n" + [objectives, outcomes].filter(Boolean).length}>
          {[objectives, outcomes].filter(Boolean).map((s) => {
            const [label, icon] = friendly(s.h);
            const items = withoutLeadIns(lines(s.blocks));
            return (
              <section key={s.h} className="sv-goal">
                <h4><Icon name={icon} />{label}</h4>
                <ShortList items={items} numbered={s.h === "Learning Outcomes"} />
              </section>
            );
          })}
        </div>
      )}
      {units.length > 0 && (
        <section className="sv-unitlist">
          <h4><Icon name="book" />Units <small>Tap a unit to see its topics</small></h4>
          {units.map((u, i) => <Unit key={u.h + i} u={u} index={i} />)}
        </section>
      )}
      {rest.length > 0 && <div className="sv-extras">{rest.map((s, i) => <Extra key={i} s={s} />)}</div>}
    </>
  );
}

const metaText = (m) => [m.kind === "Practical" ? "Lab" : m.kind, m.credits != null && `${m.credits} credit${m.credits === 1 ? "" : "s"}`, m.hours != null && `${m.hours} hrs/week`].filter(Boolean).join(" · ");

function CourseSheet({ c, title, sem }) {
  const theory = c.sections.filter((s) => s.part !== "Practical");
  const practical = c.sections.filter((s) => s.part === "Practical");
  const pMeta = c.meta.find((m) => m.kind === "Practical");
  const summary = summaryOf(c);
  return (
    <article className="sv-course" id={anchor(c.code)} data-reveal>
      <header className="sv-course-head">
        <div className="sv-chips">
          <span className="sv-chip sem">Semester {c.sem || sem}</span>
          {c.meta.map((m) => <span key={m.kind} className="sv-chip">{metaText(m)}</span>)}
          {/[A-Z]$/.test(c.code) && <span className="sv-chip elective">Elective · you pick one</span>}
        </div>
        <p className="sv-code">Course {c.code}</p>
        <h3>{title}</h3>
        {summary && <p className="sv-summary">{summary}</p>}
      </header>
      <div className="sv-course-body">
        <Part sections={theory} />
        {practical.length > 0 && (
          <details className="sv-practical">
            <summary><Icon name="flask" /><span>Lab work{pMeta ? " · " + metaText(pMeta).replace(/^Lab · /, "") : ""}</span><Icon name="chevron" /></summary>
            <div className="sv-practical-in"><Part sections={practical} /></div>
          </details>
        )}
      </div>
    </article>
  );
}

/** Overview cards: the whole year on one screen before the details. */
function Glance({ courses, titles }) {
  return (
    <section className="sv-glance" aria-labelledby="glance-h">
      <h2 id="glance-h">This year at a glance</h2>
      <div className="sv-glance-grid">
        {courses.map((c) => {
          const units = c.sections.filter((s) => s.part !== "Practical" && isUnit(s.h));
          const credits = c.meta.reduce((n, m) => n + (m.credits || 0), 0);
          return (
            <a key={c.code} href={"#" + anchor(c.code)} className="sv-glance-card">
              <span className="sv-glance-top"><b>Course {c.code}</b><small>Sem {c.sem || (titles[c.code] || [])[1]}</small></span>
              <strong>{(titles[c.code] || [c.title])[0]}</strong>
              <span className="sv-glance-meta">
                {units.length > 0 && <span>{units.length} units</span>}
                {credits > 0 && <span>{credits} credits</span>}
                {c.meta.some((m) => m.kind === "Practical") && <span>+ lab</span>}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/** Download card for the offline Exam Prep Planner (tick topics, revision, streaks, badges). */
function PlannerCard({ s, d }) {
  if (!d.planner) return null;
  return (
    <section className="sv-planner" aria-labelledby="planner-h" data-reveal>
      <div className="sv-planner-art" aria-hidden="true">
        <span className="ring"><b>68%</b><small>learnt</small></span>
        <span className="chips"><i>🔥 5-day streak</i><i>🏅 Course champ</i><i>⏳ 21 days to exam</i></span>
      </div>
      <div className="sv-planner-txt">
        <span className="eyebrow">Free download · works offline</span>
        <h2 id="planner-h">Exam Prep Planner</h2>
        <p>Your {s.subject} {d.label} syllabus as a tick-off checklist you keep on your phone, tablet or laptop. No app, no login, no internet needed.</p>
        <ul>
          <li><Icon name="check" />Tick every topic as you learn it, then mark each unit revised</li>
          <li><Icon name="target" />Progress ring, study streak and badges to keep you going</li>
          <li><Icon name="clock" />Exam countdown with a daily target</li>
          <li><Icon name="download" />Opens in any browser. Save or move your progress with a code</li>
        </ul>
        <a className="btn btn-maroon" href={d.planner.file} download={`SDGS ${s.subject} ${d.label} - Exam Prep Planner.html`.replace(/[–\s]+/g, " ")}>
          Download planner<Icon name="download" />
        </a>
        <small className="sv-planner-meta">HTML file · {d.planner.kb} KB · opens in Chrome, Safari, Edge or Firefox</small>
      </div>
    </section>
  );
}

/** Sticky course index with a sliding marker for the course in view. */
function Contents({ d, active }) {
  const ref = useRef(null);
  // keep the highlighted course visible inside the pinned panel (without moving the page)
  useEffect(() => {
    const box = ref.current, el = box?.querySelector("a.on");
    if (!box || !el) return;
    box.scrollTo({ top: Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2), behavior: "smooth" });
  }, [active]);
  return (
    <nav className="sv-toc" aria-label="Courses in this syllabus" ref={ref} data-lenis-prevent>
      <p className="sv-toc-h">Your courses</p>
      {d.sems.map((s) => (
        <div key={s.n} className="sv-toc-sem">
          <span>Semester {s.n}</span>
          <ol>
            {s.courses.map(([code, title]) => (
              <li key={code}>
                <a href={"#" + anchor(code)} className={active === anchor(code) ? "on" : ""}>
                  {active === anchor(code) && <motion.i className="sv-toc-ind" layoutId="sv-toc" />}
                  <b>{code}</b><span>{title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}

/* ---------- page effects ---------- */
function useActiveCourse(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const tick = () => {
      let cur = ids[0];
      for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.3) cur = id; }
      setActive(cur);
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    return () => window.removeEventListener("scroll", tick);
  }, [ids.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

/** Reveal course sheets as they scroll in, including ones that arrive after the page's first scan. */
function useRevealCourses(dep) {
  useEffect(() => {
    const els = [...document.querySelectorAll(".sv-main [data-reveal]:not(.in)")];
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.02 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/** Open every folded section while printing. */
function usePrintOpen() {
  useEffect(() => {
    const open = () => document.querySelectorAll(".sv-main details").forEach((d) => d.setAttribute("open", ""));
    window.addEventListener("beforeprint", open);
    return () => window.removeEventListener("beforeprint", open);
  }, []);
}

export default function SyllabusView() {
  const { key } = useParams();
  const found = findDoc(key);
  const content = useSyllabusContent(key);
  const ids = useMemo(() => (found ? found.d.sems.flatMap((s) => s.courses.map(([c]) => anchor(c))) : []), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const active = useActiveCourse(ids);
  useRevealCourses(content);
  usePrintOpen();
  if (!found) return <NotFound />;

  const { s, d, i } = found;
  const g = groupOf(s);
  const titles = Object.fromEntries(d.sems.flatMap((x) => x.courses.map(([c, t]) => [c, [t, x.n]])));
  const others = SYLLABUS.filter((x) => x.group === s.group && x.id !== s.id);
  const courseCount = d.sems.reduce((n, x) => n + slots(x.courses).length, 0);
  const unitCount = content ? content.courses.reduce((n, c) => n + c.sections.filter((x) => x.part !== "Practical" && isUnit(x.h)).length, 0) : 0;
  const electives = d.sems.some((x) => x.courses.some(([c]) => /[A-Z]$/.test(c)));

  return (
    <MotionRoot>
        <section className="sv-hero on-dark">
          <img className="sv-hero-crest" src="/assets/logo-sm.png" alt="" aria-hidden="true" />
          <div className="frame">
            <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
              <Link to="/">Home</Link><Icon name="chevronR" />
              <Link to="/academics#syllabus">Syllabus</Link><Icon name="chevronR" />
              {s.dept ? <Link to={`/departments/${s.dept}`}>{s.subject}</Link> : <span>{s.subject}</span>}<Icon name="chevronR" />
              <span aria-current="page">{d.label}</span>
            </nav>
            <div className="sv-hero-grid">
              <div>
                <span className="eyebrow" data-reveal>{g.label} · Study guide</span>
                <Split as="h1">{s.subject}, <em>{d.label}</em></Split>
                <p className="sv-hero-lead" data-reveal style={{ "--d": ".2s" }}>
                  Everything you'll study in {semText(d).toLowerCase().replace("semester", "Semester")}, in plain words.
                  Open a unit to see its topics, and download the planner to tick them off.
                </p>
                <ul className="sv-stats" data-reveal style={{ "--d": ".3s" }}>
                  <li><b>{courseCount}</b><span>courses</span></li>
                  {unitCount > 0 && <li><b>{unitCount}</b><span>units</span></li>}
                  <li><b>{d.sems.length}</b><span>semester{d.sems.length > 1 ? "s" : ""}</span></li>
                  {electives && <li><b>✓</b><span>you choose electives</span></li>}
                </ul>
              </div>
              <div className="sv-hero-actions" data-reveal style={{ "--d": ".35s" }}>
                {d.planner && <a className="btn btn-gold" href={d.planner.file} download={`SDGS ${s.subject} ${d.label} - Exam Prep Planner.html`.replace(/[–\s]+/g, " ")}>Exam prep planner<Icon name="download" /></a>}
                <a className="btn btn-ghost" href={d.file} download={fileName(s, d)}>PDF<Icon name="download" /></a>
                <button className="btn btn-ghost" type="button" onClick={() => window.print()}>Print<Icon name="file" /></button>
                <small>Official copy · {sizeLabel(d)} · w.e.f. AY {SYLLABUS_INFO.effective}</small>
              </div>
            </div>
            {s.docs.length > 1 && (
              <nav className="sv-years" aria-label={`${s.subject} syllabus by year`}>
                {s.docs.map((x, j) => (
                  <Link key={x.file} to={viewPath(x)} className={j === i ? "on" : ""} aria-current={j === i ? "page" : undefined}>
                    {j === i && <motion.i className="sv-years-ind" layoutId="sv-years" />}
                    <b>{x.label}</b><span>{semText(x)}</span>
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </section>

        <section className="section-sm sv-wrap">
          <div className="frame sv-grid">
            <aside><Contents d={d} active={active} /></aside>
            <Swap k={key} cut="slide" className="sv-main">
              {content ? (
                <>
                  <Glance courses={content.courses} titles={titles} />
                  <PlannerCard s={s} d={d} />
                  {content.courses.map((c) => <CourseSheet key={c.code} c={c} title={(titles[c.code] || [c.title])[0]} sem={(titles[c.code] || [])[1]} />)}
                </>
              ) : content === null ? (
                <div className="sv-loading" role="status"><i /><i /><i /><span className="sr-only">Loading syllabus</span></div>
              ) : (
                <>
                  {d.sems.map((x) => x.courses.map(([code, title]) => (
                    <article className="sv-course compact" id={anchor(code)} key={code} lang={s.lang}>
                      <header className="sv-course-head">
                        <div className="sv-chips"><span className="sv-chip sem">Semester {x.n}</span></div>
                        <p className="sv-code">Course {code}</p>
                        <h3>{title}</h3>
                      </header>
                    </article>
                  )))}
                  <PlannerCard s={s} d={d} />
                  <div className="sv-pdf">
                    <p><Icon name="file" />The full {s.subject} syllabus is shown from the official document, so the {s.lang === "te" ? "Telugu" : "Hindi"} text appears exactly as printed.</p>
                    <object data={d.file + "#view=FitH&navpanes=0"} type="application/pdf" aria-label={`${s.subject} syllabus PDF`}>
                      <a className="btn btn-maroon" href={d.file} download={fileName(s, d)}>Download the PDF<Icon name="download" /></a>
                    </object>
                  </div>
                </>
              )}
            </Swap>
          </div>
        </section>

        <section className="section-sm ivory sv-next">
          <div className="frame">
            <div className="sec-head">
              <div><span className="eyebrow" data-reveal>Keep exploring</span><Split>More <em>study guides</em></Split></div>
              <Link className="link-arrow" to="/academics#syllabus" data-reveal>All syllabi<Icon name="arrow" /></Link>
            </div>
            <div className="sv-next-grid" data-stagger="0.06">
              {(others.length ? others : SYLLABUS.filter((x) => x.id !== s.id).slice(0, 4)).map((x) => (
                <Link key={x.id} className="sv-next-card" to={viewPath(x.docs[0])}>
                  <small>{groupOf(x).short}</small><b>{x.subject}</b>
                  <span>{x.docs.length > 1 ? `${x.docs.length} years` : semText(x.docs[0])}<Icon name="arrow" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
    </MotionRoot>
  );
}
