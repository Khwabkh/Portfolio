import { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink, useParams, useLocation, Navigate } from "react-router-dom";
import { site, projects, experience } from "./data";

const pad = (n) => String(n).padStart(2, "0");

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function Links() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(site.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <div className="btns">
      <a className="btn solid" href={`mailto:${site.email}`}>Email</a>
      {site.linkedin && <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      <button className="btn" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <p className="tagline">{site.field}</p>
      <h1>{site.name}</h1>
      <p className="lead">{site.intro}</p>
      <Link className="more" to="/about">↳ More about me</Link>
      <Links />
    </header>
  );
}

function ProjectsList() {
  return (
    <section className="block">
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
  const current = experience.filter((e) => /current|present/i.test(e.dates)).length;
  return (
    <section className="block">
      <h2>Experience</h2>
      <p className="sub">{experience.length} roles · {current} current</p>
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

function Contact() {
  return (
    <section className="block">
      <h2>Get in touch</h2>
      <p className="lead">{site.email}</p>
      <Links />
    </section>
  );
}

function About() {
  return (
    <section className="block page">
      <h1 className="h1s">About me</h1>
      {site.about.map((t, i) => <p key={i} className="prose">{t}</p>)}
      <h2>Education</h2>
      {site.education.map((e) => (
        <p key={e.school} className="prose"><strong>{e.school}</strong><br />{e.detail}</p>
      ))}
      <p className="prose"><strong>Coursework:</strong> {site.coursework}</p>
      <h2>Skills</h2>
      <div className="skills">
        {site.skills.map((s) => (
          <div key={s.title}><strong>{s.title}</strong><p>{s.text}</p></div>
        ))}
      </div>
      <Link className="more" to="/projects">↳ See my projects</Link>
      <Links />
    </section>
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
    <article className="block page">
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
      {item.images?.map((im) => (
        <figure key={im.src}><img src={im.src} alt={im.caption} /><figcaption>{im.caption}</figcaption></figure>
      ))}
      <nav className="pager" aria-label={`${label} navigation`}>
        <Link to={`/${kind}`}>Back · All {kind} ↑</Link>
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
        <nav aria-label="Main">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <a className="btn solid small" href={`mailto:${site.email}`}>Email</a>
        </nav>
      </div>
      <main id="main">
        <Routes>
          <Route path="/" element={<><Hero /><ProjectsList /><ExperienceList /><Contact /></>} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/:id" element={<Detail kind="projects" />} />
          <Route path="/experience" element={<ExperienceList />} />
          <Route path="/experience/:id" element={<Detail kind="experience" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>
        <div>
          <strong>Navigation</strong>
          <Link to="/about">About</Link><Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link><Link to="/contact">Contact</Link>
        </div>
        <div>
          <strong>Elsewhere</strong>
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <a href={`mailto:${site.email}`}>Email</a>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
        </div>
        <p>{site.name}, {site.field.toLowerCase()}<br />{site.school}</p>
      </footer>
    </>
  );
}
