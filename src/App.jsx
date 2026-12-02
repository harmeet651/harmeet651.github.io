import { profile, experience, education, skills, projects } from './content.js'

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Header() {
  const { name, title, location, summary, links } = profile
  const items = [
    links.github && { label: 'GitHub', href: links.github },
    links.linkedin && { label: 'LinkedIn', href: links.linkedin },
    links.email && { label: 'Email', href: `mailto:${links.email}` },
    links.resume && { label: 'Résumé', href: links.resume },
  ].filter(Boolean)

  return (
    <header className="hero">
      <h1>{name}</h1>
      <p className="subtitle">
        {title}
        {location && <span className="muted"> · {location}</span>}
      </p>
      <p className="summary">{summary}</p>
      <nav className="links">
        {items.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job, i) => (
        <article key={i} className="entry">
          <div className="entry-head">
            <h3>
              {job.role} <span className="muted">· {job.company}</span>
            </h3>
            <span className="period">{job.period}</span>
          </div>
          <ul>
            {job.points.map((p, j) => (
              <li key={j}>{p}</li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e, i) => (
        <div key={i} className="entry-head entry">
          <h3>
            {e.degree} <span className="muted">· {e.school}</span>
          </h3>
          <span className="period">{e.period}</span>
        </div>
      ))}
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="skill-row">
            <dt>{group}</dt>
            <dd>{list.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid">
        {projects.map((p) => (
          <article key={p.name} className="card">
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
                <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <main className="container">
      <Header />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <footer className="footer muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  )
}
