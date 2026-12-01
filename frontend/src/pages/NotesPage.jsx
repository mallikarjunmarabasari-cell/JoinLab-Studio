import { useMemo, useState } from 'react'

import { getTopicLesson } from '../content/notes/index.js'

import { notePracticeLinks } from '../content/notes/practiceLinks.js'

import {
  getLocalDataset,
  getLocalPracticeItems,
} from '../content/datasets/index.js'

import {
  noteChapters,
  getAllNoteTopics,
  searchNoteTopics,
  getTopicDocumentation,
} from '../content/notes/index.js'

import { POSTGRESQL_DOCS_VERSION } from '../content/notes/postgresqlDocs.js'

import NotesReader from '../components/notes/NotesReader.jsx'
import { buildNotesSpeechText } from '../utils/notesSpeechText.js'

import './NotesPage.css'

function getDialectLabel(dialect) {
  const labels = {
    'standard-sql': 'Standard SQL',
    postgresql: `PostgreSQL ${POSTGRESQL_DOCS_VERSION}`,
    oracle: 'Oracle SQL',
    comparison: 'Oracle / PostgreSQL',
  }

  return labels[dialect] || 'SQL'
}

function LessonBlock({ block }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="notes-content-paragraph">{block.text}</p>

    case 'code':
      return (
        <div className="notes-content-code">
          <div className="notes-content-code-label">
            {block.language?.toUpperCase() || 'SQL'}
          </div>
          <pre>
            <code>{block.code}</code>
          </pre>
        </div>
      )

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul'

      return (
        <ListTag className="notes-content-list">
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ListTag>
      )
    }

    case 'table':
      return (
        <div className="notes-content-table-wrapper">
          <table className="notes-content-table">
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    default:
      return null
  }
}

function NotesPage({
  initialSelectedTopicSlug,
  onSelectedTopicChange,
  onOpenPractice,
}) {
  const allTopics = useMemo(() => getAllNoteTopics(), [])

  const initialTopic =
    allTopics.find(
      (topic) => topic.slug === initialSelectedTopicSlug
    ) ?? allTopics[0] ?? null

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTopicSlug, setSelectedTopicSlug] = useState(
    () => initialTopic?.slug ?? null
  )

  const [expandedChapters, setExpandedChapters] = useState(
    () => new Set([initialTopic?.chapterSlug ?? noteChapters[0]?.slug])
  )

const matchingTopics = searchNoteTopics(searchQuery)

  const selectedTopic =
    matchingTopics.find(
      (topic) => topic.slug === selectedTopicSlug
    ) || matchingTopics[0] || null

  const selectedLesson = selectedTopic
    ? getTopicLesson(selectedTopic.slug)
    : null

  const speechText = selectedTopic
    ? buildNotesSpeechText(selectedTopic, selectedLesson)
    : ''

  const documentation = selectedTopic
    ? getTopicDocumentation(selectedTopic.slug)
    : []

  const relatedPracticeItems = selectedTopic
    ? (notePracticeLinks[selectedTopic.slug] ?? [])
      .map((link) => {
        const dataset = getLocalDataset(link.datasetSlug)

        const practice = getLocalPracticeItems(link.datasetSlug).find(
          (item) =>
            item.slug === link.practiceSlug ||
            item.id === link.practiceSlug
        )

        if (!dataset || !practice) return null

        return {
          ...link,
          datasetName: dataset.name,
          practiceTitle: practice.title,
        }
      })
      .filter(Boolean)
    : []

  const visibleChapters = noteChapters
    .map((chapter) => ({
      ...chapter,
      matchingTopics: matchingTopics.filter(
        (topic) => topic.chapterSlug === chapter.slug
      ),
    }))
    .filter((chapter) =>
      searchQuery.trim()
        ? chapter.matchingTopics.length > 0
        : true
    )

  function toggleChapter(chapterSlug) {
    setExpandedChapters((previous) => {
      const next = new Set(previous)

      if (next.has(chapterSlug)) {
        next.delete(chapterSlug)
      } else {
        next.add(chapterSlug)
      }

      return next
    })
  }

  function selectTopic(topic) {
    setSelectedTopicSlug(topic.slug)
    onSelectedTopicChange?.(topic.slug)

    setExpandedChapters((previous) => {
      const next = new Set(previous)
      next.add(topic.chapterSlug)
      return next
    })
  }

  function handleSearchQueryChange(nextQuery) {
    setSearchQuery(nextQuery)

    const nextMatchingTopics = searchNoteTopics(nextQuery)

    const currentSelectionStillMatches = nextMatchingTopics.some(
      (topic) => topic.slug === selectedTopicSlug
    )

    if (currentSelectionStillMatches) return

    const firstMatchingTopic = nextMatchingTopics[0]

    if (firstMatchingTopic) {
      selectTopic(firstMatchingTopic)
    }
  }

  return (
    <section className="notes-page">
      <header className="notes-page-header">
        <div>
          <span className="eyebrow">LEARNING LIBRARY</span>
          <h2>SQL Notes</h2>
          <p>
            Browse SQL topics chapter by chapter.
            Each topic has its own learning page.
          </p>
        </div>

        <span className="notes-version-label">
          PostgreSQL {POSTGRESQL_DOCS_VERSION} reference
        </span>
      </header>

      <div className="notes-curriculum-layout">
        <aside
          className="notes-chapter-panel"
          aria-label="SQL Notes chapters"
        >
          <div className="notes-search">
            <label htmlFor="notes-topic-search">
              Search topics
            </label>

            <input
              id="notes-topic-search"
              type="search"
              placeholder="Search SQL topics..."
              value={searchQuery}
              onChange={(event) => handleSearchQueryChange(event.target.value)}
            />

            <span>
              {matchingTopics.length} of {allTopics.length} topics
            </span>
          </div>

          <div className="notes-chapter-list">
            {visibleChapters.map((chapter) => {
              const isExpanded = searchQuery.trim()
                ? true
                : expandedChapters.has(chapter.slug)

              const selectedInChapter =
                selectedTopic?.chapterSlug === chapter.slug

              return (
                <section
                  key={chapter.slug}
                  className={`notes-chapter ${selectedInChapter ? 'has-selection' : ''
                    }`}
                >
                  <button
                    type="button"
                    className="notes-chapter-toggle"
                    onClick={() => toggleChapter(chapter.slug)}
                    aria-expanded={isExpanded}
                    aria-controls={`notes-topics-${chapter.slug}`}
                  >
                    <span className="notes-chapter-title">
                      {String(chapter.number).padStart(2, '0')}
                      {' · '}
                      {chapter.title}
                    </span>

                    <span className="notes-chapter-count">
                      {chapter.topics.length}
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={`notes-topics-${chapter.slug}`}
                      className="notes-chapter-topics"
                    >
                      {chapter.matchingTopics.map((topic) => (
                        <button
                          key={topic.slug}
                          type="button"
                          className={`notes-topic-link ${selectedTopic?.slug === topic.slug
                            ? 'active'
                            : ''
                            }`}
                          onClick={() => selectTopic(topic)}
                          aria-current={
                            selectedTopic?.slug === topic.slug
                              ? 'page'
                              : undefined
                          }
                        >
                          <span>{topic.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )
            })}

            {matchingTopics.length === 0 && (
              <p className="notes-no-results">
                No matching topics. Try another search.
              </p>
            )}
          </div>
        </aside>

        <main className="notes-topic-panel" tabIndex={0} aria-label="SQL notes reading area">
          {selectedTopic ? (
            <article className="notes-topic-page">
              <header className="notes-topic-header">
                <p className="notes-topic-breadcrumb">
                  {selectedTopic.chapterLabel}
                </p>

                <h1>{selectedTopic.title}</h1>

                <p className="notes-topic-summary">
                  {selectedTopic.summary}
                </p>

                <div className="notes-topic-meta">
                  <span>{getDialectLabel(selectedTopic.dialect)}</span>
                  <span>
                    Topic {selectedTopic.topicOrder} of {
                      noteChapters.find(
                        (chapter) =>
                          chapter.slug === selectedTopic.chapterSlug
                      )?.topics.length
                    }
                  </span>
                </div>

                {speechText && (
                  <NotesReader
                    key={selectedTopic.slug}
                    text={speechText}
                  />
                )}
              </header>

              <div className="notes-topic-body">
                {selectedLesson ? (
                  <div className="notes-content-sections">
                    {selectedLesson.sections.map((section) => (
                      <section
                        key={section.heading}
                        className="notes-content-section"
                      >
                        <h2>{section.heading}</h2>

                        <div className="notes-content-blocks">
                          {section.blocks.map((block, index) => (
                            <LessonBlock
                              key={`${section.heading}-${index}`}
                              block={block}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <p className="notes-content-pending">
                    Detailed notes for this topic are being prepared.
                  </p>
                )}
              </div>

              {documentation.length > 0 && (
                <section className="notes-documentation">
                  <h3>Official PostgreSQL documentation</h3>

                  <p>
                    Related reference material for PostgreSQL 18.
                  </p>

                  <div className="notes-documentation-links">
                    {documentation.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.title}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </section>
              )}
              {relatedPracticeItems.length > 0 && (
                <section className="notes-practice-links">
                  <div className="notes-practice-links-header">
                    <h3>Practice this topic</h3>
                    <p>
                      Apply what you learned using related SQL exercises.
                    </p>
                  </div>

                  <div className="notes-practice-links-list">
                    {relatedPracticeItems.map((item) => (
                      <button
                        key={`${item.datasetSlug}-${item.practiceSlug}`}
                        type="button"
                        className="notes-practice-link"
                        onClick={() => {
                          onSelectedTopicChange?.(selectedTopic.slug)

                          onOpenPractice?.({
                            datasetSlug: item.datasetSlug,
                            practiceSlug: item.practiceSlug,
                            topicSlug: selectedTopic.slug,
                          })
                        }}
                      >
                        <span className="notes-practice-link-copy">
                          <strong>{item.practiceTitle}</strong>
                          <small>{item.datasetName}</small>
                        </span>

                        <span className="notes-practice-link-action">
                          Open Practice →
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </article>
          ) : (
            <div className="notes-empty-page">
              <h2>No topic selected</h2>
              <p>Select a topic from the chapter navigator.</p>
            </div>
          )}
        </main>
      </div>
    </section>
  )
}

export default NotesPage