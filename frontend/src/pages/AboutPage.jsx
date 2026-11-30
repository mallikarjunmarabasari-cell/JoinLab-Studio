import './AboutPage.css'

const features = [
  {
    number: '01',
    title: 'SQL Playground',
    description:
      'Write and execute SQL in an in-browser PostgreSQL environment powered by PGlite. Explore tables, inspect schemas, and review query results.',
  },
  {
    number: '02',
    title: 'Learning Notes',
    description:
      'Study structured SQL notes organized into chapters and topics. Move from understanding a concept to applying it in a query.',
  },
  {
    number: '03',
    title: 'SQL Practice',
    description:
      'Solve focused SQL exercises using curated datasets such as Employee Practice, Movies & Theaters, and Scott HR.',
  },
  {
    number: '04',
    title: 'Saved SQL Scripts',
    description:
      'Save useful SQL queries to your account and revisit them when you need to review or continue your work.',
  },
]

function AboutPage() {
  return (
    <section className="about-page">
      <header className="page-heading about-page-heading">
        <p className="eyebrow">ABOUT SQLDESK</p>
        <h2>Learn SQL by writing and running queries.</h2>
        <p>
          SQLDesk is a PostgreSQL learning environment that brings together
          structured learning notes, hands-on practice, and an interactive
          SQL workspace.
        </p>
      </header>

      <section
        className="about-overview"
        aria-labelledby="about-purpose-heading"
      >
        <div className="about-overview-copy">
          <span className="about-kicker">THE PURPOSE</span>
          <h3 id="about-purpose-heading">
            Turn SQL concepts into practical database skills.
          </h3>
          <p>
            Reading SQL syntax is only the starting point. Understanding
            how queries behave requires writing them, executing them,
            examining the results, and correcting mistakes.
          </p>
          <p>
            SQLDesk brings these activities into one learning workflow.
            You can study a topic, practise it against sample data, and
            experiment independently in the SQL Playground.
          </p>
        </div>

        <div className="about-principles">
          <div className="about-principle">
            <span>01 / LEARN</span>
            <strong>Understand database concepts</strong>
          </div>
          <div className="about-principle">
            <span>02 / PRACTICE</span>
            <strong>Apply SQL to structured datasets</strong>
          </div>
          <div className="about-principle">
            <span>03 / EXPLORE</span>
            <strong>Write queries and inspect results</strong>
          </div>
        </div>
      </section>

      <section
        className="about-capabilities"
        aria-labelledby="about-capabilities-heading"
      >
        <div className="about-section-heading">
          <span className="about-kicker">CORE FEATURES</span>
          <h3 id="about-capabilities-heading">
            What you can do with SQLDesk
          </h3>
        </div>

        <div className="about-feature-grid">
          {features.map((feature) => (
            <article className="about-feature-card" key={feature.number}>
              <span className="about-feature-number">{feature.number}</span>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-workflow"
        aria-labelledby="about-workflow-heading"
      >
        <div className="about-section-heading">
          <span className="about-kicker">A SUGGESTED WORKFLOW</span>
          <h3 id="about-workflow-heading">
            Learn, practise, then experiment.
          </h3>
        </div>

        <div className="about-workflow-grid">
          <article className="about-step">
            <span>STEP 01</span>
            <h4>Read the Notes</h4>
            <p>
              Start with a concept and understand the SQL syntax and
              its practical use.
            </p>
          </article>

          <article className="about-step">
            <span>STEP 02</span>
            <h4>Attempt Practice</h4>
            <p>
              Apply what you learned through exercises built around
              relational datasets.
            </p>
          </article>

          <article className="about-step">
            <span>STEP 03</span>
            <h4>Use the Playground</h4>
            <p>
              Experiment with your own queries, inspect results,
              and explore database structures.
            </p>
          </article>
        </div>
      </section>

      <p className="about-disclaimer">
        SQLDesk is designed for SQL learning and experimentation.
        Its in-browser database environment is a learning sandbox,
        not a production database.
      </p>
    </section>
  )
}

export default AboutPage