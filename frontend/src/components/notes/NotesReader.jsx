import { useEffect } from 'react'
import {
  Headphones,
  Pause,
  Play,
  Square,
  Volume2,
} from 'lucide-react'

import {
  SPEECH_RATES,
  VOICE_OPTIONS,
  useSpeechReader,
} from '../../hooks/useSpeechReader.js'

function getStatusLabel(status) {
  const labels = {
    idle: 'Ready',
    loading: 'Preparing',
    playing: 'Playing',
    paused: 'Paused',
    previewing: 'Previewing',
    finished: 'Finished',
    error: 'Error',
  }

  return labels[status] || 'Ready'
}

function NotesReader({ text }) {
  const reader = useSpeechReader(text)
  const togglePlayback = reader.togglePlayback

  useEffect(() => {
    function handleSpaceShortcut(event) {
      if (
        event.code !== 'Space' ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return
      }

      const target = event.target

      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          target.matches(
            'input, textarea, select, button, a, summary, [role="button"], [contenteditable="true"]'
          ) ||
          target.closest('button, a, summary, [role="button"]')
        )
      ) {
        return
      }

      const notesPage = document.querySelector('.notes-page')
      const activeElement = document.activeElement

      if (
        !notesPage?.contains(activeElement) &&
        activeElement !== document.body
      ) {
        return
      }

      event.preventDefault()
      togglePlayback()
    }

    window.addEventListener('keydown', handleSpaceShortcut)

    return () => {
      window.removeEventListener('keydown', handleSpaceShortcut)
    }
  }, [togglePlayback])

  const isPlaying = reader.status === 'playing'
  const isBusy = ['loading', 'previewing'].includes(reader.status)
  const canRead = reader.isSupported && Boolean(text?.trim())

  const primaryLabel = isPlaying ? 'Pause' : 'Read aloud'

  return (
    <section
      className="notes-reader"
      aria-label="Notes read aloud controls"
    >
      <div className="notes-reader-top">
        <div className="notes-reader-heading">
          <span className="notes-reader-icon" aria-hidden="true">
            <Volume2 size={19} strokeWidth={2} />
          </span>

          <div>
            <strong>Read aloud</strong>
            <span className="notes-reader-status" aria-live="polite">
              {getStatusLabel(reader.status)}
            </span>
          </div>
        </div>

        <div className="notes-reader-controls">
          <button
            type="button"
            className="notes-reader-button notes-reader-primary"
            onClick={togglePlayback}
            disabled={!canRead || isBusy}
            aria-label={`${primaryLabel} current topic`}
            title={primaryLabel}
          >
            {isPlaying
              ? <Pause size={17} aria-hidden="true" />
              : <Play size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="notes-reader-button"
            onClick={reader.stop}
            disabled={reader.status === 'idle'}
            aria-label="Stop reading"
            title="Stop"
          >
            <Square size={16} aria-hidden="true" />
          </button>

          <label className="notes-reader-voice">
            <select
              value={reader.voice}
              onChange={(event) => reader.changeVoice(event.target.value)}
              aria-label="Reading voice"
              title="Reading voice"
            >
              {VOICE_OPTIONS.map((voice) => (
                <option key={voice.id} value={voice.id}>
                  {voice.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="notes-reader-button notes-reader-preview"
            onClick={reader.previewVoice}
            disabled={isBusy || isPlaying || reader.status === 'paused'}
            aria-label="Preview selected voice"
            title="Preview voice"
          >
            <Headphones size={17} aria-hidden="true" />
          </button>

          <label className="notes-reader-speed">
            <select
              value={reader.rate}
              onChange={(event) => reader.changeRate(event.target.value)}
              aria-label="Reading speed"
              title="Reading speed"
            >
              {SPEECH_RATES.map((speed) => (
                <option key={speed} value={speed}>
                  {speed}x
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="notes-reader-progress-row">
        <div
          className="notes-reader-progress"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={reader.totalChunks}
          aria-valuenow={reader.chunkIndex}
        >
          <span style={{ width: `${reader.progress}%` }} />
        </div>

        <span className="notes-reader-progress-label">
          {reader.chunkIndex}/{reader.totalChunks}
        </span>
      </div>

      {reader.error && (
        <p className="notes-reader-error" role="alert">
          {reader.error}
        </p>
      )}

      {!reader.error && reader.notice && (
        <p className="notes-reader-hint" role="status">
          {reader.notice}
        </p>
      )}
    </section>
  )
}

export default NotesReader
