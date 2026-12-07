import {useCallback, useEffect, useMemo, useState} from 'react'

import { getTopicLesson } from '../content/notes/index.js'

import { notePracticeLinks } from '../content/notes/practiceLinks.js'

import {
  getLocalDataset,
  getLocalPracticeItems,
} from '../content/datasets/index.js'

import {
  noteChapters,
  getAllNoteTopics,
  getTopicDocumentation,
} from '../content/notes/index.js'

import { POSTGRESQL_DOCS_VERSION } from '../content/notes/postgresqlDocs.js'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import ClickSpark from '../components/animations/ClickSpark.jsx'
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

  const [selectedTopicSlug, setSelectedTopicSlug] = useState(
    () => initialTopic?.slug ?? null
  )

const matchingTopics = allTopics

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

  const visibleChapters = noteChapters.map((chapter) => ({
    ...chapter,
    matchingTopics: matchingTopics.filter((topic) => topic.chapterSlug === chapter.slug),
  }))

  const activeChapter =
    visibleChapters.find((chapter) => chapter.slug === selectedTopic?.chapterSlug)
    ?? visibleChapters[0]
    ?? null
  const activeChapterTopics = activeChapter?.matchingTopics ?? []
  const selectedTopicIndex = matchingTopics.findIndex(
    (topic) => topic.slug === selectedTopic?.slug
  )
  const previousTopic = selectedTopicIndex > 0
    ? matchingTopics[selectedTopicIndex - 1]
    : null
  const nextTopic = selectedTopicIndex >= 0 && selectedTopicIndex < matchingTopics.length - 1
    ? matchingTopics[selectedTopicIndex + 1]
    : null

  const selectTopic = useCallback((topic) => {
    if (!topic) return
    setSelectedTopicSlug(topic.slug)
    onSelectedTopicChange?.(topic.slug)
  }, [onSelectedTopicChange])

  function handleChapterChange(chapterSlug) {
    const chapter = visibleChapters.find((item) => item.slug === chapterSlug)
    const firstTopic = chapter?.matchingTopics[0]
    if (firstTopic) selectTopic(firstTopic)
  }

  function handleTopicChange(topicSlug) {
    const topic = allTopics.find((item) => item.slug === topicSlug)
    if (topic) selectTopic(topic)
  }



  function navigateTopic(offset) {
    const destination = matchingTopics[selectedTopicIndex + offset]
    if (!destination) return

    selectTopic(destination)
    window.requestAnimationFrame(() => {
      document.querySelector('.notes-topic-header')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  useEffect(() => {
    function handleTopicArrowKeys(event) {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

      const target = event.target
      const isTextEntry = target instanceof HTMLElement && (
        target.isContentEditable ||
        target.matches('input, textarea, select, [contenteditable="true"], [role="textbox"], .cm-content, .cm-line')
      )
      if (isTextEntry || !document.querySelector('.notes-page')) return

      const offset = event.key === 'ArrowLeft' ? -1 : 1
      const destination = matchingTopics[selectedTopicIndex + offset]
      if (!destination) return

      event.preventDefault()
      selectTopic(destination)
      window.requestAnimationFrame(() => {
        document.querySelector('.notes-topic-header')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }

    window.addEventListener('keydown', handleTopicArrowKeys)
    return () => window.removeEventListener('keydown', handleTopicArrowKeys)
  }, [matchingTopics, selectedTopicIndex, selectTopic])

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
        <aside className="notes-curriculum-nav" aria-label="SQL Notes navigation">
          <ClickSpark
            className="notes-click-spark notes-curriculum-spark"
            sparkColor={['#5DFDCB', '#7CC6FE', '#F4D35E']}
            sparkSize={8}
            sparkRadius={22}
            sparkCount={6}
            duration={420}
            glow={0.12}
          >
            <div className="notes-nav-selects">
              <label className="notes-nav-select-field">
                <span className="sr-only">Chapter</span>
                <select
                  aria-label="Choose SQL chapter"
                  value={activeChapter?.slug ?? ''}
                  onChange={(event) => handleChapterChange(event.target.value)}
                  disabled={!activeChapter}
                >
                  {visibleChapters.map((chapter) => (
                    <option key={chapter.slug} value={chapter.slug}>
                      {String(chapter.number).padStart(2, '0')} · {chapter.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="notes-nav-select-field notes-nav-select-field--topic">
                <span className="sr-only">Topic</span>
                <select
                  aria-label="Choose SQL topic"
                  value={selectedTopic?.slug ?? ''}
                  onChange={(event) => handleTopicChange(event.target.value)}
                  disabled={activeChapterTopics.length === 0}
                >
                  {activeChapterTopics.map((topic) => (
                    <option key={topic.slug} value={topic.slug}>
                      {topic.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </ClickSpark>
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

      {selectedTopic && matchingTopics.length > 0 && (
        <div className="notes-floating-topic-controls" aria-label="Topic navigation">
        <ClickSpark
          className="notes-click-spark notes-click-spark--steps"
          sparkColor={['#5DFDCB', '#7CC6FE', '#F4D35E']}
          sparkSize={7}
          sparkRadius={18}
          sparkCount={6}
          duration={360}
          glow={0.12}
        >
          <div className="notes-topic-step-controls">
            <button
              type="button"
              className="notes-topic-step-button"
              onClick={() => navigateTopic(-1)}
              disabled={!previousTopic}
              aria-label="Previous topic"
              title="Previous topic"
            >
              <ArrowLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="notes-topic-step-button"
              onClick={() => navigateTopic(1)}
              disabled={!nextTopic}
              aria-label="Next topic"
              title="Next topic"
            >
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </ClickSpark>
      </div>
      )}

      {selectedTopic && speechText && (
        <div className="notes-global-reader">
          <NotesReader key={selectedTopic.slug} text={speechText} />
        </div>
      )}
    </section>
  )
}

export default NotesPage