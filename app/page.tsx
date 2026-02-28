import type { CSSProperties } from 'react'

interface Project {
  id: string
  title: string
  href: string
  description: string
  domain: string
  tag: string
  accent: string
}

const projects: Project[] = [
  {
    id: '01',
    title: 'BJBPhotos',
    href: 'https://bjbphotos.co.uk',
    description:
      'A photography portfolio centred around motorbikes — capturing speed, texture, and the details that make machines beautiful.',
    domain: 'bjbphotos.co.uk',
    tag: 'Photography',
    accent: '#c47a30',
  },
  {
    id: '02',
    title: 'Ping Pong',
    href: 'https://pingpong.ibenn.co.uk',
    description:
      'Live table tennis leaderboard for tracking office tournaments, win streaks, and the inevitable rivalries.',
    domain: 'pingpong.ibenn.co.uk',
    tag: 'Leaderboard',
    accent: '#2d9e6b',
  },
  {
    id: '03',
    title: 'Planning Poker',
    href: 'https://planningpoker.ibenn.co.uk',
    description:
      'Collaborative story point estimation for agile teams. Quick to set up, real-time, and opinionated enough to be useful.',
    domain: 'planningpoker.ibenn.co.uk',
    tag: 'Dev Tool',
    accent: '#4a72d6',
  },
  {
    id: '04',
    title: 'Company Weekend',
    href: 'https://company-weekend.co.uk',
    description:
      'A curated showcase of company weekend adventures — the events, the moments, and the stories worth keeping.',
    domain: 'company-weekend.co.uk',
    tag: 'Showcase',
    accent: '#9b55cc',
  },
]

export default function Home() {
  return (
    <main>
      {/* Header */}
      <div className="layout">
        <header className="site-header">
          <div className="site-meta">
            <span>Portfolio</span>
            <a href="https://ibenn.co.uk">ibenn.co.uk</a>
          </div>
          <h1 className="hero-name" aria-label="Ben Broadley">
            <span>Ben</span>
            <span className="outline">Broadley</span>
          </h1>
          <p className="hero-tagline">
            Developer &amp; maker — a collection of personal projects built for curiosity,
            utility, and the occasional weekend.
          </p>
        </header>
      </div>

      {/* Projects */}
      <div className="layout">
        <section className="projects-section">
          <p className="section-label">Projects</p>
          <div className="projects-grid">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card"
                style={{ '--card-accent': project.accent } as CSSProperties}
                aria-label={`Visit ${project.title}`}
              >
                <div className="card-top">
                  <span className="card-number">{project.id}</span>
                  <span className="card-tag">{project.tag}</span>
                </div>
                <h2 className="card-title">{project.title}</h2>
                <p className="card-desc">{project.description}</p>
                <div className="card-bottom">
                  <span className="card-url">{project.domain}</span>
                  <span className="card-arrow">↗</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* Buy me a coffee */}
      <div className="layout">
        <div className="bmc-wrap">
          <a
            href="https://buymeacoffee.com/bjb.photos"
            target="_blank"
            rel="noopener noreferrer"
            className="bmc-btn"
          >
            <span className="bmc-icon">☕</span>
            <span>Buy me a coffee</span>
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer-wrap">
        <div className="layout">
          <div className="site-footer">
            <span>© {new Date().getFullYear()} Ben Broadley</span>
            <a href="https://ibenn.co.uk">ibenn.co.uk</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
