import { useEffect, useMemo, useRef, useState } from 'react'

import { searchNoteTopics } from '../content/notes/index.js'

import './GlobalSearch.css'

import {
  BookOpen,
  FileText,
  Info,
  ListChecks,
  Search,
  Terminal,
} from 'lucide-react'

const destinations = [
  {
    id: 'playground',
    type: 'page',
    title: 'SQL Playground',
    description: 'Write and execute PostgreSQL queries',
    keywords: 'sql editor database query playground',
    icon: <Terminal size={17} />,
  },
  {
    id: 'notes',
    type: 'page',
    title: 'Notes',
    description: 'Browse the SQL learning library',
    keywords: 'notes learning concepts chapters reference',
    icon: <BookOpen size={17} />,
  },
  {
    id: 'practice',
    type: 'page',
    title: 'Practice',
    description: 'Solve SQL exercises using datasets',
    keywords: 'practice exercises datasets questions',
    icon: <ListChecks size={17} />,
  },
  {
    id: 'about',
    type: 'page',
    title: 'About SQLDesk',
    description: 'Purpose and application features',
    keywords: 'about purpose information sqldesk',
    icon: <Info size={17} />,
  },
]

function GlobalSearch({
  isOpen,
  onClose,
  onNavigate,
  onSelectTopic,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase()

    const pageResults = destinations
      .filter((item) => {
        if (!normalized) return true

        return `${item.title} ${item.description} ${item.keywords}`
          .toLowerCase()
          .includes(normalized)
      })
      .map((item) => ({
        ...item,
        resultId: `page-${item.id}`,
      }))

    const noteResults = normalized
      ? searchNoteTopics(query).slice(0, 8).map((topic) => ({
        resultId: `topic-${topic.slug}`,
        id: topic.slug,
        type: 'topic',
        title: topic.title,
        description: topic.chapterLabel,
        icon: <FileText size={17} />,
      }))
      : []

    return [...pageResults, ...noteResults]
  }, [query])

  useEffect(() => {
    if (!isOpen) return


    inputRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])


  if (!isOpen) return null

  function selectResult(result) {
    if (result.type === 'topic') {
      onSelectTopic(result.id)
      onNavigate('notes')
    } else {
      onNavigate(result.id)
    }

    onClose()
  }

  function handleInputKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()

      setActiveIndex((current) =>
        Math.min(current + 1, results.length - 1)
      )
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      setActiveIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault()
      selectResult(results[activeIndex])
    }

    if (event.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      className="global-search-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="global-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search SQLDesk"
      >
        <div className="global-search-input-row">
          <Search size={18} aria-hidden="true" />

          <input
            ref={inputRef}
            type="search"
            placeholder="Search pages and SQL topics..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            aria-label="Search pages and SQL topics"
            aria-controls="global-search-results"
            autoComplete="off"
          />

          <button
            type="button"
            className="global-search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>

        <div className="global-search-section-label">
          {query.trim() ? 'SEARCH RESULTS' : 'QUICK NAVIGATION'}
        </div>

        <div
          className="global-search-results"
          id="global-search-results"
          role="listbox"
        >
          {results.map((result, index) => (
            <button
              type="button"
              role="option"
              aria-selected={activeIndex === index}
              className={`global-search-result ${activeIndex === index ? 'active' : ''
                }`}
              key={result.resultId}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectResult(result)}
            >
              <span className="global-search-result-icon">
                {result.icon}
              </span>

              <span className="global-search-result-copy">
                <strong>{result.title}</strong>
                <small>{result.description}</small>
              </span>

              <span className="global-search-result-type">
                {result.type === 'topic' ? 'NOTE' : 'PAGE'}
              </span>
            </button>
          ))}

          {results.length === 0 && (
            <div className="global-search-empty">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <p>No matching pages or SQL topics.</p>
              <span>Try a topic name, chapter, SQL keyword or page.</span>
            </div>
          )}
        </div>

        <footer className="global-search-footer">
          <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Open</span>
          <span><kbd>Esc</kbd> Close</span>
        </footer>
      </section>
    </div>
  )
}

export default GlobalSearch