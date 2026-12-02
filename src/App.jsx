import { profile, experience, education, skills, projects } from './content.js'

// Accent colors cycled across project cards and skill groups
const PALETTE = ['#0d9488', '#6366f1', '#e11d48', '#d97706', '#0284c7', '#9333ea', '#16a34a']

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Nav() {
  const sections = ['experience', 'projects', 'skills', 'education']
  return (
    <nav className="topnav">
      <a href="#top" className="brand">HS</a>
      <div>
        {sections.map((s) => (
          <a key={s} href={`#${s}`}>{s[0].toUpperCase() + s.slice(1)}</a>
        ))}
      </div>
    </nav>
  )
}

function Hero() {
  const { name, title, location, summary, links, photo } = profile
  const items = [
    links.github && { label: 'GitHub', href: links.github },
    links.linkedin && { label: 'LinkedIn', href: links.linkedin },
    links.email && { label: 'Email', href: `mailto:${links.email}` },
    links.resume && { label: 'Résumé', href: links.resume },
  ].filter(Boolean)

  return (
    <header className="hero" id="top">
      <div className="hero-inner">
        {photo && <img className="avatar" src={photo} alt={name} width="160" height="160" />}
        <div>
          <h1>{name}</h1>
          <p className="subtitle">{title}</p>
          {location && <p className="location">📍 {location}</p>}
          <p className="summary">{summary}</p>
          <div className="links">
            {items.map((l) => (
              <a key={l.label} className="pill" href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={i} className="tl-item" style={{ '--c': PALETTE[i % PALETTE.length] }}>
            <div className="entry-head">
              <h3>
                {job.role} <span className="company">· {job.company}</span>
              </h3>
              {job.period && <span className="period">{job.period}</span>}
            </div>
            {job.location && <p className="muted small">{job.location}</p>}
            <ul>
              {job.points.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
            {job.link && (
              <a className="small" href={job.link.href} target="_blank" rel="noreferrer">
                {job.link.label} →
              </a>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid">
        {projects.map((p, i) => (
          <article key={p.name} className="card" style={{ '--c': PALETTE[i % PALETTE.length] }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="card-links">
              <a href={p.code} target="_blank" rel="noreferrer">Code</a>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer">Demo ▶</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills">
        {Object.entries(skills).map(([group, list], i) => (
          <div key={group} className="skill-group" style={{ '--c': PALETTE[i % PALETTE.length] }}>
            <h3>{group}</h3>
            <ul className="tags">
              {list.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e, i) => (
        <div key={i} className="entry-head edu">
          <h3>
            {e.degree} <span className="company">· {e.school}</span>
          </h3>
          <span className="period">{e.period}</span>
        </div>
      ))}
    </Section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main className="container">
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <footer className="footer muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </>
  )
}
