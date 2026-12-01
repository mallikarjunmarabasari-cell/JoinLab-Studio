function cleanSpeechText(value) {
  if (typeof value !== 'string') return ''

  return value
    .replace(/\s+/g, ' ')
    .trim()
}

function blockToSpeechText(block) {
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

      const items = block.items
        .map(cleanSpeechText)
        .filter(Boolean)

      if (!items.length) return ''

      return `List. ${items
        .map((item, index) => `Item ${index + 1}. ${item}`)
        .join('. ')}.`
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

      const rows = block.rows
        .filter(Array.isArray)
        .map((row, index) => {
          const values = columns.map((column, columnIndex) => {
            const value = cleanSpeechText(row[columnIndex])

            return value ? `${column}: ${value}` : ''
          }).filter(Boolean)

          return values.length
            ? `Row ${index + 1}. ${values.join('. ')}.`
            : ''
        })
        .filter(Boolean)

      return [
        'Table.',
        `Column headings: ${columns.join(', ')}.`,
        ...rows,
      ].join(' ')
    }

    default:
      return ''
  }
}

/**
 * Converts the selected SQLDesk topic and its structured lesson
 * into plain text suitable for browser speech synthesis.
 */
export function buildNotesSpeechText(topic, lesson) {
  if (!topic || !lesson || !Array.isArray(lesson.sections)) {
    return ''
  }

  const segments = [
    cleanSpeechText(topic.title),
    cleanSpeechText(topic.summary),
  ].filter(Boolean)

  for (const section of lesson.sections) {
    const heading = cleanSpeechText(section.heading)

    if (heading) {
      segments.push(`Section. ${heading}.`)
    }

    if (!Array.isArray(section.blocks)) continue

    for (const block of section.blocks) {
      const text = blockToSpeechText(block)

      if (text) {
        segments.push(text)
      }
    }
  }

  return segments.join(' ')
}

/**
 * Splits long content into smaller utterances without normally
 * breaking sentences. A long individual sentence is split at
 * word boundaries.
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
