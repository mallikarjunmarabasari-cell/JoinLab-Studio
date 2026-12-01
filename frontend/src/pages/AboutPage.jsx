import './AboutPage.css'

const features = [
  {
    icon: 'fa-terminal',
    title: 'SQL Playground',
    description: 'Run PostgreSQL queries and inspect results in an in-browser database.',
  },
  {
    icon: 'fa-book-open',
    title: 'Guided Notes',
    description: 'Learn SQL through structured chapters, topics and examples.',
  },
  {
    icon: 'fa-list-check',
    title: 'SQL Practice',
    description: 'Solve exercises using curated relational datasets.',
  },
]

function AboutPage() {
  return (
    <section className="about-page about-compact">
      <header className="about-compact-heading">
        <span className="about-compact-eyebrow">
          <i className="fa-solid fa-circle-info" aria-hidden="true" />
          ABOUT SQLDESK
        </span>

        <h2>Learn SQL by doing.</h2>

        <p>
          SQLDesk is a PostgreSQL learning workspace that connects
          structured notes, hands-on exercises and an interactive
          query environment.
        </p>
      </header>

      <section
        className="about-compact-features"
        aria-label="SQLDesk features"
      >
        {features.map((feature) => (
          <article className="about-compact-card" key={feature.title}>
            <span className="about-compact-icon">
              <i className={`fa-solid ${feature.icon}`} aria-hidden="true" />
            </span>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer className="about-compact-footer">
        <span>LEARN</span>
        <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        <span>PRACTICE</span>
        <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        <span>EXPLORE</span>
      </footer>

      <p className="about-compact-note">
        The in-browser database is a learning sandbox, not a production database.
      </p>
    </section>
  )
}

export default AboutPage