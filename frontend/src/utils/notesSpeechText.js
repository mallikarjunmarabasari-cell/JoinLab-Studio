function cleanSpeechText(value) {
  if (typeof value !== 'string') return ''

  return value
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeForComparison(value) {
  return cleanSpeechText(value).toLowerCase()
}

function blockToSpeechText(block, sectionHeading = '') {
  if (!block || typeof block !== 'object') return ''

  switch (block.type) {
    case 'paragraph':
      return cleanSpeechText(block.text)

    case 'code': {
      const code = cleanSpeechText(block.code)

      if (!code) return ''

      const language = cleanSpeechText(block.language || 'SQL')

      return `${language} code example. ${code}`
    }

    case 'list': {
      if (!Array.isArray(block.items)) return ''

      return block.items
        .map(cleanSpeechText)
        .filter(Boolean)
        .join('. ')
    }

    case 'table': {
      if (
        !Array.isArray(block.columns) ||
        !Array.isArray(block.rows) ||
        !block.columns.length
      ) {
        return ''
      }

      const columns = block.columns.map(cleanSpeechText)
      const nonEmptyColumns = columns.filter(Boolean)

      if (!nonEmptyColumns.length) return ''

      const headingMatchesSingleColumn =
        nonEmptyColumns.length === 1 &&
        normalizeForComparison(nonEmptyColumns[0]) ===
          normalizeForComparison(sectionHeading)

      const headerText = headingMatchesSingleColumn
        ? ''
        : nonEmptyColumns.join(', ')

      const rows = block.rows
        .filter(Array.isArray)
        .map((row) => {
          return columns
            .map((column, columnIndex) => {
              const value = cleanSpeechText(row[columnIndex])

              if (!value) return ''

              // A single-column table is clearer when read as a list
              // of values after its heading.
              if (nonEmptyColumns.length === 1) {
                return value
              }

              return column ? `${column}: ${value}` : value
            })
            .filter(Boolean)
            .join('. ')
        })
        .filter(Boolean)

      return [headerText, ...rows]
        .filter(Boolean)
        .join('. ')
    }

    default:
      return ''
  }
}

/**
 * Converts a structured SQLDesk lesson into natural speech text.
 */
export function buildNotesSpeechText(topic, lesson) {
  if (!topic || !lesson || !Array.isArray(lesson.sections)) {
    return ''
  }

  const segments = [
    cleanSpeechText(topic.title),
    cleanSpeechText(topic.summary),
  ].filter(Boolean)

  let pendingTableHeading = ''

  for (const section of lesson.sections) {
    const heading = cleanSpeechText(section.heading)
    const isGenericHeading = /^(section|table)$/i.test(heading)

    const repeatsPreviousTableHeading =
      Boolean(heading) &&
      Boolean(pendingTableHeading) &&
      normalizeForComparison(heading) === pendingTableHeading

    pendingTableHeading = ''

    if (
      heading &&
      !isGenericHeading &&
      !repeatsPreviousTableHeading
    ) {
      segments.push(`${heading}.`)
    }

    if (!Array.isArray(section.blocks)) continue

    for (const block of section.blocks) {
      if (
        isGenericHeading &&
        block.type === 'table' &&
        Array.isArray(block.columns)
      ) {
        const columns = block.columns
          .map(cleanSpeechText)
          .filter(Boolean)

        if (columns.length === 1) {
          pendingTableHeading = normalizeForComparison(columns[0])
        }
      }

      const text = blockToSpeechText(block, heading)

      if (text) {
        segments.push(text)
      }
    }
  }

  return segments.join(' ')
}

/**
 * Splits long content into smaller utterances.
 */
export function splitSpeechText(text, maxLength = 220) {
  const normalized = cleanSpeechText(text)

  if (!normalized) return []

  if (!Number.isInteger(maxLength) || maxLength < 20) {
    throw new Error('maxLength must be an integer of at least 20.')
  }

  const sentences =
    normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [normalized]

  const chunks = []
  let current = ''

  function addLongSentence(sentence) {
    const words = sentence.split(/\s+/)
    let part = ''

    for (const word of words) {
      if (word.length > maxLength) {
        if (part) {
          chunks.push(part)
          part = ''
        }

        for (let index = 0; index < word.length; index += maxLength) {
          chunks.push(word.slice(index, index + maxLength))
        }

        continue
      }

      const candidate = part ? `${part} ${word}` : word

      if (candidate.length > maxLength) {
        if (part) chunks.push(part)
        part = word
      } else {
        part = candidate
      }
    }

    if (part) chunks.push(part)
  }

  for (const sentence of sentences) {
    const trimmed = sentence.trim()

    if (!trimmed) continue

    if (trimmed.length > maxLength) {
      if (current) {
        chunks.push(current)
        current = ''
      }

      addLongSentence(trimmed)
      continue
    }

    const candidate = current
      ? `${current} ${trimmed}`
      : trimmed

    if (candidate.length > maxLength) {
      if (current) chunks.push(current)
      current = trimmed
    } else {
      current = candidate
    }
  }

  if (current) chunks.push(current)

  return chunks
}
