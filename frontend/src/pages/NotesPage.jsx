import './NotesPage.css'

function NotesPage() {
  return (
    <section className="notes-page">
      <header className="page-heading">
        <span className="eyebrow">LEARNING LIBRARY</span>
        <h2>Notes</h2>
        <p>
          Learn SQL concepts, understand PostgreSQL behaviour and refer
          to practical query examples.
        </p>
      </header>

      <section className="notes-library-card">
        <span className="notes-card-label">SQL REFERENCE LIBRARY</span>

        <h3>Your SQL learning workspace</h3>

        <p>
          This library will organize SQL fundamentals, query concepts,
          relational database topics and PostgreSQL-specific features
          into structured lessons.
        </p>

        <div className="notes-library-divider" />

        <div className="notes-library-details">
          <div>
            <span>Content source</span>
            <strong>Local learning materials</strong>
          </div>

          <div>
            <span>Primary SQL dialect</span>
            <strong>PostgreSQL</strong>
          </div>

          <div>
            <span>Next step</span>
            <strong>Topic catalog and lessons</strong>
          </div>
        </div>
      </section>
    </section>
  )
}

export default NotesPage