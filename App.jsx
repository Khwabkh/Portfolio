import { useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useParams, useLocation, Navigate } from "react-router-dom";
import { site, projects, experience } from "./data";
import me from "./me.jpg";

const pad = (n) => String(n).padStart(2, "0");

function ScrollTop() {
  const { pathname, state } = useLocation();
  useEffect(() => { if (!state?.open) window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function ProjectsList() {
  return (
    <section>
      <h2>Selected projects</h2>
      {projects.map((p, i) => (
        <Link key={p.id} to={`/projects/${p.id}`} className="row">
          <span className="num">{pad(i + 1)} / {pad(projects.length)}</span>
          <span className="rowbody">
            <strong>{p.title}</strong>
            <span>{p.blurb}</span>
            <small>{p.type}, {p.year}</small>
          </span>
          <span className="go">↳ View case</span>
        </Link>
      ))}
    </section>
  );
}

function ExperienceList() {
  return (
    <section>
      <h2>Experience</h2>
      {experience.map((e, i) => (
        <Link key={e.id} to={`/experience/${e.id}`} className="row">
          <span className="num">{pad(i + 1)}</span>
          <span className="rowbody">
            <strong>{e.org}</strong>
            <span>{e.role}{e.location && ` · ${e.location}`}</span>
          </span>
          <span className="go">{e.dates}</span>
        </Link>
      ))}
    </section>
  );
}

function Home() {
  const { state } = useLocation();
  const [open, setOpen] = useState(state?.open || null);
  const panel = useRef(null);
  useEffect(() => {
    if (open) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);
  const toggle = (k) => setOpen(open === k ? null : k);
  const tab = (k, label) => (
    <button className={"btn" + (open === k ? " on" : "")} aria-expanded={open === k} aria-controls="panel" onClick={() => toggle(k)}>
      {label} <span aria-hidden="true">{open === k ? "▴" : "▾"}</span>
    </button>
  );
  return (
    <>
      <header className="about">
        <img className="me" src={me} alt="Khwab Kharb leaning on a window sill in a white shirt and paint-splattered jeans" />
        <div>
          <p className="tagline">{site.field}</p>
          <h1>{site.name}</h1>
          <p className="lead">{site.about[0]}</p>
          {site.about.slice(1).map((t, i) => <p key={i} className="prose">{t}</p>)}
          <div className="drops">
            <details className="drop">
              <summary>Education</summary>
              <ol className="timeline">
                {site.timeline.map((s) => (
                  <li key={s.school}>
                    <strong>{s.school}</strong>
                    <span className="when">{s.when}</span>
                    <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </details>
            <details className="drop">
              <summary>Skills</summary>
              <div className="skillgrid">
                {site.skills.map((s) => (
                  <div key={s.title}><strong>{s.title}</strong><p>{s.text}</p></div>
                ))}
              </div>
            </details>
          </div>
          <div className="btns">
            {tab("projects", "Projects")}
            {tab("experience", "Experience")}
            <a className="btn solid" href={`mailto:${site.email}`}>Email me</a>
            {site.linkedin && <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </div>
      </header>
      <div ref={panel} id="panel" className="panel">
        {open === "projects" && <ProjectsList />}
        {open === "experience" && <ExperienceList />}
      </div>
    </>
  );
}

function Detail({ kind }) {
  const { id } = useParams();
  const list = kind === "projects" ? projects : experience;
  const i = list.findIndex((x) => x.id === id);
  if (i < 0) return <Navigate to="/" replace />;
  const item = list[i];
  const next = list[(i + 1) % list.length];
  const label = kind === "projects" ? "Project" : "Experience";
  const meta = kind === "projects"
    ? [["Type", item.type], ["Year", item.year]]
    : [["Role", item.role], ["Dates", item.dates], ["Location", item.location]];
  return (
    <article className="page">
      <p className="num">{label} {pad(i + 1)} / {pad(list.length)}</p>
      <h1 className="h1s">{item.title || item.org}</h1>
      <dl className="meta">
        {meta.filter(([, v]) => v).map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      {item.paragraphs.map((t, n) => <p key={n} className="prose">{t}</p>)}
      {item.intro && <p className="prose">{item.intro}</p>}
      <ul className="prose">{item.bullets.map((b, n) => <li key={n}>{b}</li>)}</ul>
      {item.afterBullets?.map((t, n) => <p key={n} className="prose">{t}</p>)}
      {item.images?.map((im) => (
        <figure key={im.src}><img src={im.src} alt={im.alt || im.caption} /><figcaption>{im.caption}</figcaption></figure>
      ))}
      {item.extra?.map((s) => (
        <section key={s.heading} className="extra">
          <h2>{s.heading}</h2>
          {s.paragraphs.map((t, n) => <p key={n} className="prose">{t}</p>)}
          {s.equations && (
            <>
              <h3 className="eqh">{s.equationsHeading}</h3>
              {s.equations.map((e) => <p key={e.text} className="eq">{e.label && <small>{e.label}</small>}{e.text}</p>)}
            </>
          )}
          {s.closing && <p className="prose">{s.closing}</p>}
        </section>
      ))}
      <nav className="pager" aria-label={`${label} navigation`}>
        <Link to="/" state={{ open: kind }}>Back · All {kind} ↑</Link>
        <Link to={`/${kind}/${next.id}`}>Next · {next.title || next.org} →</Link>
      </nav>
    </article>
  );
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <a className="skip" href="#main">Skip to content</a>
      <div className="bar">
        <Link to="/" className="brand">{site.name}</Link>
        <a className="btn solid small" href={`mailto:${site.email}`}>Email me</a>
      </div>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<Detail kind="projects" />} />
          <Route path="/experience/:id" element={<Detail kind="experience" />} />
          <Route path="/projects" element={<Navigate to="/" state={{ open: "projects" }} replace />} />
          <Route path="/experience" element={<Navigate to="/" state={{ open: "experience" }} replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>
        <p>{site.name}, {site.field.toLowerCase()} · {site.school}</p>
        <p><a href={`mailto:${site.email}`}>{site.email}</a> · <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></p>
      </footer>
    </>
  );
}
