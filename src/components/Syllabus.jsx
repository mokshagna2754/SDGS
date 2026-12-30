import { useEffect, useId, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import SDGS from "../data.js";
import Icon from "./Icon.jsx";
import { MotionRoot, Swap, group, pop, rise } from "./Motion.jsx";
import {
  SYLLABUS, SYLLABUS_GROUPS, SYLLABUS_INFO, courseCount, fileName, groupOf, searchSyllabus, sizeLabel, slots, subjectById, viewPath
} from "../syllabus.js";

const semLabel = (d) => "Sem " + d.sems.map((s) => s.n).join(" & ");
const escape = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Highlights every search word inside `text`. */
function Mark({ text, query = "" }) {
  const words = query.trim().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return text;
  const re = new RegExp(`(${words.map(escape).join("|")})`, "gi");
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/** Download + view actions for one syllabus PDF. */
function DocActions({ subject, d, compact }) {
  return (
    <div className="syl-actions">
      <a className="btn btn-maroon btn-sm" href={d.file} download={fileName(subject, d)}>
        {compact ? "Download" : "Download PDF"}<Icon name="download" />
      </a>
      <Link className="btn btn-ghost btn-sm" to={viewPath(d)} aria-label={compact ? `View ${subject.subject} ${d.label} syllabus` : undefined}>
        {compact ? "View" : "View full syllabus"}<Icon name="arrow" />
      </Link>
      <span className="syl-meta"><Icon name="file" />{sizeLabel(d)}</span>
      {d.planner && (
        <a className="syl-planner" href={d.planner.file} download={`SDGS ${subject.subject} ${d.label} - Exam Prep Planner.html`.replace(/[–\s]+/g, " ")}>
          <Icon name="check" />{compact ? "Exam prep planner" : "Exam prep planner: tick topics offline"}<Icon name="download" />
        </a>
      )}
    </div>
  );
}

/** Course rows of one semester. Electives ("12A", "12B") are grouped as "choose one". */
function CourseList({ courses, query }) {
  return (
    <motion.ol variants={group}>
      {slots(courses).map(({ no, options }) => (
        <motion.li key={no} variants={rise} className={options.length > 1 ? "elective" : ""}>
          <span className="syl-no">Course {no}</span>
          {options.length === 1 ? (
            <span className="syl-title"><Mark text={options[0][1]} query={query} /></span>
          ) : (
            <div className="syl-title">
              <em>Elective · choose one</em>
              <ul>
                {options.map(([letter, title]) => (
                  <li key={letter}><b>{no}{letter}</b><Mark text={title} query={query} /></li>
                ))}
              </ul>
            </div>
          )}
        </motion.li>
      ))}
    </motion.ol>
  );
}

/** One subject, laid out like the college's syllabus sheet: crest header → year tabs → semesters → courses. */
function SubjectSheet({ subject, hits, query, year, dir, onYear }) {
  const uid = useId();
  const g = groupOf(subject);
  const d = subject.docs[year];
  const tabbed = subject.docs.length > 1;
  return (
    <article className="syl-sheet" aria-labelledby={uid + "-h"}>
      <header className="syl-sheet-head">
        <motion.img variants={pop} src="/assets/logo-sm.png" alt="" width="52" height="52" loading="lazy" />
        <motion.div variants={rise}>
          <small>S.D.G.S College · Hindupur</small>
          <h3 id={uid + "-h"}>{subject.subject}</h3>
          <p>{g.label} · {SYLLABUS_INFO.framework} · w.e.f. {SYLLABUS_INFO.effective}</p>
        </motion.div>
        {subject.dept && <motion.span variants={rise}><Link className="link-arrow" to={`/departments/${subject.dept}`}>Department<Icon name="arrow" /></Link></motion.span>}
      </header>

      {tabbed && (
        <div className="syl-years" role="tablist" aria-label={`${subject.subject} syllabus by year`}>
          {subject.docs.map((x, i) => (
            <button key={x.file} role="tab" id={`${uid}-t${i}`} aria-selected={i === year} aria-controls={`${uid}-p`}
              tabIndex={i === year ? 0 : -1} className={i === year ? "on" : ""} onClick={() => onYear(i)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!step) return;
                const n = (i + step + subject.docs.length) % subject.docs.length;
                onYear(n);
                document.getElementById(`${uid}-t${n}`)?.focus();
              }}>
              <b>{x.label}</b><span>{semLabel(x)}</span>
              {hits.has(i) && <i className="syl-dot" aria-label="has matches" />}
              {i === year && <motion.span className="syl-ind" layoutId={uid + "-yr"} />}
            </button>
          ))}
        </div>
      )}

      <Swap k={d.file} cut="slide" dir={dir} className="syl-panel" role={tabbed ? "tabpanel" : undefined} id={`${uid}-p`}
        aria-labelledby={tabbed ? `${uid}-t${year}` : undefined} lang={subject.lang}>
        <div className={"syl-sems n" + d.sems.length}>
          {d.sems.map((s) => (
            <section key={s.n} className="syl-sem">
              <motion.h4 variants={rise}>Semester {s.n}</motion.h4>
              <CourseList courses={s.courses} query={query} />
            </section>
          ))}
        </div>
        <motion.div variants={rise}><DocActions subject={subject} d={d} /></motion.div>
      </Swap>
    </article>
  );
}

/** Full syllabus library for the Academics page: filter by programme, search courses, preview, download. */
export function SyllabusLibrary() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(SYLLABUS[0].id);
  const [[year, dir], setYearDir] = useState([0, 1]);

  const results = useMemo(() => searchSyllabus(query, filter), [query, filter]);
  const current = results.find((r) => r.subject.id === active) || results[0];
  const firstHit = (r) => (r.hits.size ? Math.min(...r.hits) : 0);
  const yi = current ? Math.min(year, current.subject.docs.length - 1) : 0;
  const goYear = (n) => setYearDir([n, n >= yi ? 1 : -1]);

  // Deep link: /academics?syllabus=zoology#syllabus (also when following it from the same page)
  const { search } = useLocation();
  useEffect(() => {
    const s = subjectById(new URLSearchParams(search).get("syllabus"));
    if (s) { setActive(s.id); setFilter("all"); setQuery(""); setYearDir([0, 1]); }
  }, [search]);

  // While searching, jump to the year that contains the match.
  useEffect(() => { if (current && query) goYear(firstHit(current)); }, [query, current?.subject.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (r) => { setActive(r.subject.id); setYearDir([firstHit(r), 1]); };

  return (
    <MotionRoot>
      <div className="syl">
        <div className="syl-bar">
          <label className="syl-search">
            <Icon name="search" />
            <span className="sr-only">Search syllabus</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a subject or course, e.g. Java, Genetics" maxLength={60} />
            <AnimatePresence>
              {query && (
                <motion.button type="button" onClick={() => setQuery("")} aria-label="Clear search"
                  initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
                  <Icon name="x" />
                </motion.button>
              )}
            </AnimatePresence>
          </label>
          <div className="syl-filters" role="group" aria-label="Filter by programme">
            {[{ id: "all", short: "All" }, ...SYLLABUS_GROUPS].map((g) => (
              <button key={g.id} type="button" aria-pressed={filter === g.id} onClick={() => setFilter(g.id)}>
                {filter === g.id && <motion.span className="syl-pill" layoutId="syl-filter" />}
                <span>{g.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="syl-body">
          <nav className="syl-list" aria-label="Subjects">
            <AnimatePresence initial={false} mode="popLayout">
              {results.map((r, i) => {
                const s = r.subject;
                const on = current?.subject.id === s.id;
                return (
                  <motion.button layout key={s.id} type="button" className={on ? "on" : ""} aria-current={on || undefined} onClick={() => pick(r)}
                    style={{ "--i": i }} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16, transition: { duration: 0.15 } }}>
                    {on && <motion.span className="syl-ind" layoutId="syl-subject" />}
                    <b>{s.subject}</b>
                    <small>{groupOf(s).short} · {s.docs.length > 1 ? `${s.docs.length} PDFs` : "1 PDF"} · {courseCount(s)} courses</small>
                    <Icon name="chevronR" />
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </nav>

          {current ? (
            <Swap k={current.subject.id} cut="wipe" className="syl-stage">
              <SubjectSheet subject={current.subject} hits={current.hits} query={query} year={yi} dir={dir} onYear={goYear} />
            </Swap>
          ) : (
            <motion.div className="syl-empty" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Icon name="search" />
              <p>No subject or course matches <b>“{query}”</b>.</p>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => { setQuery(""); setFilter("all"); }}>Show all syllabi</button>
            </motion.div>
          )}
        </div>

        <p className="syl-foot"><Icon name="clock" />{SYLLABUS_INFO.note} Always confirm with the department for the latest revision.</p>
        <p className="syl-foot"><Icon name="landmark" /><span>Official curriculum framework: <a href={SDGS.apsche} target="_blank" rel="noopener">APSCHE, Andhra Pradesh State Council of Higher Education</a></span></p>
      </div>
    </MotionRoot>
  );
}

/** One year of a subject as a full card: semesters, every course, and the PDF actions. */
function YearCard({ subject, d, index }) {
  const yearNo = /^Year (\d)/.exec(d.label)?.[1];
  return (
    <article className="syl-yc">
      <header>
        <span className="syl-yc-n" aria-hidden="true">{yearNo ? "0" + yearNo : "UG"}</span>
        <div><h4>{d.label}</h4><span>{semLabel(d)} · {d.sems.reduce((n, s) => n + slots(s.courses).length, 0)} courses</span></div>
      </header>
      <div className="syl-yc-body" lang={subject.lang}>
        {d.sems.map((s) => (
          <div key={s.n} className="syl-yc-sem">
            <h5>Semester {s.n}</h5>
            <ul>
              {slots(s.courses).map(({ no, options }) => (
                <li key={no}>
                  <span className="syl-no">{no}</span>
                  {options.length === 1 ? <span>{options[0][1]}</span> : (
                    <span><em>Elective · choose 1 of {options.length}</em><small>{options.map((o) => o[1]).join(" · ")}</small></span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <DocActions subject={subject} d={d} compact />
      <span className="syl-yc-rule" style={{ "--d": index * 0.12 + "s" }} />
    </article>
  );
}

/** Year-wise syllabus cards for department and programme pages. */
export function SyllabusDownloads({ subjects }) {
  const many = subjects.length > 1;
  return (
    <div className="syl-dl">
      {subjects.map((s) => (
        <section className="syl-dl-subject" key={s.id} aria-label={`${s.subject} syllabus`}>
          {many && (
            <header className="syl-dl-head" data-reveal>
              <h3>{s.subject}</h3>
              <Link className="link-arrow" to={`/academics?syllabus=${s.id}#syllabus`}>Search courses<Icon name="arrow" /></Link>
            </header>
          )}
          <div className={"syl-dl-grid n" + s.docs.length} data-stagger="0.1">
            {s.docs.map((d, i) => <YearCard key={d.file} subject={s} d={d} index={i} />)}
          </div>
        </section>
      ))}
      {!many && subjects[0] && (
        <Link className="link-arrow" data-reveal to={`/academics?syllabus=${subjects[0].id}#syllabus`}>Search every syllabus on the Academics page<Icon name="arrow" /></Link>
      )}
    </div>
  );
}
