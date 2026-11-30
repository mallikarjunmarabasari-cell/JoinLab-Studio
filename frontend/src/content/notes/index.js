import {
  noteChapters,
  getAllNoteTopics,
} from './curriculum.js'

import {
  getPostgreSQLDocsForTopic,
} from './postgresqlDocs.js'

export {
  noteChapters,
  getAllNoteTopics,
}

const allTopics = getAllNoteTopics()

export function getTopicBySlug(slug) {
  return allTopics.find((topic) => topic.slug === slug) ?? null
}

export function getTopicsByChapter(chapterSlug) {
  return allTopics.filter(
    (topic) => topic.chapterSlug === chapterSlug
  )
}

export function searchNoteTopics(query) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return allTopics
  }

  const terms = normalizedQuery.split(/\s+/)

  return allTopics.filter((topic) => {
    const searchableText = [
      topic.slug,
      topic.title,
      topic.summary,
      topic.chapterTitle,
      topic.chapterLabel,
      topic.dialect,
      ...topic.keywords,
    ]
      .join(' ')
      .toLowerCase()

    return terms.every((term) => searchableText.includes(term))
  })
}

export function getTopicDocumentation(topicSlug) {
  const topic = getTopicBySlug(topicSlug)

  return getPostgreSQLDocsForTopic(topic)
}