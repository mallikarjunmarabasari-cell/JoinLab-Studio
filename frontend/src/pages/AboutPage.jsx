import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Info,
  ListChecks,
  Terminal,
} from 'lucide-react'
import './AboutPage.css'

const features = [
  {
    Icon: Terminal,
    title: 'SQL Playground',
    description: 'Execute PostgreSQL queries in a persistent, in-browser database. Inspect result sets and explore table structures.',
    index: '01',
  },
  {
    Icon: BookOpen,
    title: 'Guided Notes',
    description: 'Move through structured SQL chapters, focused topic explanations, examples and reference links.',
    index: '02',
  },
  {
    Icon: ListChecks,
    title: 'SQL Practice',
    description: 'Apply concepts to curated relational datasets and validate query results with practice exercises.',
    index: '03',
  },
]

function AboutPage() {
  return (
    <section className="about-page about-compact">
      <header className="about-hero">
        <div className="about-hero-copy">
          <span className="about-compact-eyebrow">
            <Info size={15} strokeWidth={2.2} aria-hidden="true" />
            ABOUT SQLDESK
          </span>
          <h2>Learn SQL by doing.</h2>
          <p>
            SQLDesk brings SQL learning, query execution and hands-on practice
            into one focused PostgreSQL workspace.
          </p>
        </div>
        <div className="about-hero-aside" aria-label="Product focus">
          <span>ONE WORKSPACE</span>
          <strong>Learn <ArrowRight size={15} aria-hidden="true" /> Practice <ArrowRight size={15} aria-hidden="true" /> Explore</strong>
        </div>
      </header>

      <div className="about-section-heading">
        <div>
          <span>WORKSPACE MODULES</span>
          <h3>Everything has a place.</h3>
        </div>
        <p>Three connected tools, with a clear purpose for each.</p>
      </div>

      <section className="about-compact-features" aria-label="SQLDesk features">
        {features.map(({ Icon, title, description, index }) => (
          <article className="about-compact-card" key={title}>
            <div className="about-card-topline">
              <span className="about-compact-icon">
                <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="about-card-index">{index}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <footer className="about-compact-footer">
        <p className="about-compact-note">
          The in-browser database is a learning sandbox, not a production database.
        </p>
        <a
          className="about-creator-link"
          href="https://mallikarjunsm.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Designed by @mallikarjunsm
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </footer>
    </section>
  )
}

export default AboutPage
