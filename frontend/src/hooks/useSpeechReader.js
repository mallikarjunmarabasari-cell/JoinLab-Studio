import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { splitSpeechText } from '../utils/notesSpeechText.js'
import {
  synthesizeSpeech,
  warmSpeechService,
} from '../lib/ttsService.js'

export const SPEECH_RATES = [0.5, 0.75, 1, 1.5, 1.75, 2]

export const VOICE_OPTIONS = [
  { id: 'en-IN-NeerjaNeural', name: 'Neerja' },
  { id: 'en-US-AndrewNeural', name: 'Andrew' },
  { id: 'en-GB-SoniaNeural', name: 'Sonia' },
]

const DEFAULT_RATE = 1
const DEFAULT_VOICE = 'en-IN-NeerjaNeural'
const VOICE_STORAGE_KEY = 'sqldesk.notes.voice.v1'
const RATE_STORAGE_KEY = 'sqldesk.notes.rate.v1'
const PREVIEW_TEXT =
  'Hello. This is a preview of your selected SQLDesk reading voice.'

const ALL_VOICES = VOICE_OPTIONS

function readStoredVoice() {
  try {
    const saved = localStorage.getItem(VOICE_STORAGE_KEY)

    return ALL_VOICES.some((voice) => voice.id === saved)
      ? saved
      : DEFAULT_VOICE
  } catch {
    return DEFAULT_VOICE
  }
}

function readStoredRate() {
  try {
    const saved = Number(localStorage.getItem(RATE_STORAGE_KEY))

    return SPEECH_RATES.includes(saved) ? saved : DEFAULT_RATE
  } catch {
    return DEFAULT_RATE
  }
}

function getBrowserLocale(voiceId) {
  return voiceId.split('-').slice(0, 2).join('-')
}

export function useSpeechReader(text) {
  const chunks = useMemo(() => splitSpeechText(text, 500), [text])

  const chunksRef = useRef(chunks)
  const textRef = useRef(text)
  const generationRef = useRef(0)
  const currentIndexRef = useRef(0)

  const audioRef = useRef(null)
  const objectUrlRef = useRef(null)
  const abortControllerRef = useRef(null)
  const utteranceRef = useRef(null)
  const fallbackModeRef = useRef(false)

  const rateRef = useRef(DEFAULT_RATE)
  const voiceRef = useRef(DEFAULT_VOICE)
  const statusRef = useRef('idle')

  const [status, setStatus] = useState('idle')
  const [rate, setRateValue] = useState(readStoredRate)
  const [voice, setVoiceValue] = useState(readStoredVoice)
  const [chunkIndex, setChunkIndex] = useState(0)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  rateRef.current = rate
  voiceRef.current = voice

  const updateStatus = useCallback((nextStatus) => {
    statusRef.current = nextStatus
    setStatus(nextStatus)
  }, [])

  const releaseAudio = useCallback(() => {
    const audio = audioRef.current

    if (audio) {
      audio.onended = null
      audio.onerror = null
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }

    audioRef.current = null

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
  }, [])

  const cleanupPendingWork = useCallback(() => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null

    releaseAudio()

    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      window.speechSynthesis.cancel()
    }

    utteranceRef.current = null
    fallbackModeRef.current = false
  }, [releaseAudio])

  const playBrowserChunk = useCallback(
    function speakBrowserChunk(sessionId, index) {
      if (sessionId !== generationRef.current) return

      if (
        typeof window === 'undefined' ||
        typeof window.SpeechSynthesisUtterance !== 'function'
      ) {
        setError(
          'Online speech and browser speech are both unavailable.'
        )
        updateStatus('error')
        return
      }

      if (index >= chunksRef.current.length) {
        utteranceRef.current = null
        setChunkIndex(chunksRef.current.length)
        updateStatus('finished')
        return
      }

      fallbackModeRef.current = true

      const utterance = new window.SpeechSynthesisUtterance(
        chunksRef.current[index]
      )

      const locale = getBrowserLocale(voiceRef.current)
      const browserVoices = window.speechSynthesis.getVoices()

      const matchingVoice = browserVoices.find(
        (item) => item.lang?.toLowerCase() === locale.toLowerCase()
      )

      utterance.lang = locale
      utterance.rate = rateRef.current

      if (matchingVoice) {
        utterance.voice = matchingVoice
      }

      utterance.onstart = () => {
        if (sessionId === generationRef.current) {
          updateStatus('playing')
        }
      }

      utterance.onend = () => {
        if (sessionId !== generationRef.current) return

        utteranceRef.current = null

        const nextIndex = index + 1
        currentIndexRef.current = nextIndex
        setChunkIndex(nextIndex)

        speakBrowserChunk(sessionId, nextIndex)
      }

      utterance.onerror = (event) => {
        if (sessionId !== generationRef.current) return
        if (event.error === 'canceled') return

        utteranceRef.current = null
        setError(`Browser speech failed (${event.error || 'unknown error'}).`)
        updateStatus('error')
      }

      utteranceRef.current = utterance
      currentIndexRef.current = index
      setChunkIndex(index)

      window.speechSynthesis.speak(utterance)
    },
    [updateStatus]
  )

  const playEdgeChunk = useCallback(
    async function playEdgeChunkInSession(sessionId, index) {
      if (sessionId !== generationRef.current) return

      if (index >= chunksRef.current.length) {
        releaseAudio()
        setChunkIndex(chunksRef.current.length)
        updateStatus('finished')
        return
      }

      fallbackModeRef.current = false
      currentIndexRef.current = index
      setChunkIndex(index)
      updateStatus('loading')

      abortControllerRef.current?.abort()

      const controller = new AbortController()
      abortControllerRef.current = controller

      let blob

      try {
        blob = await synthesizeSpeech({
          text: chunksRef.current[index],
          voice: voiceRef.current,
          rate: 1.0,
          signal: controller.signal,
        })
      } catch {
        if (
          controller.signal.aborted ||
          sessionId !== generationRef.current
        ) {
          return
        }

        setNotice(
          'Online speech is unavailable. Continuing with browser speech.'
        )

        playBrowserChunk(sessionId, index)
        return
      }

      if (
        controller.signal.aborted ||
        sessionId !== generationRef.current
      ) {
        return
      }

      const url = URL.createObjectURL(blob)
      objectUrlRef.current = url

      const audio = new Audio(url)
      audio.preload = 'auto'
      audio.playbackRate = rateRef.current
      audio.defaultPlaybackRate = rateRef.current
      audio.preservesPitch = true
      audioRef.current = audio

      audio.onended = () => {
        if (sessionId !== generationRef.current) return

        releaseAudio()

        const nextIndex = index + 1
        currentIndexRef.current = nextIndex
        setChunkIndex(nextIndex)

        playEdgeChunkInSession(sessionId, nextIndex)
      }

      audio.onerror = () => {
        if (sessionId !== generationRef.current) return

        releaseAudio()

        setNotice(
          'Online audio could not be played. Continuing with browser speech.'
        )

        playBrowserChunk(sessionId, index)
      }

      try {
        await audio.play()

        if (sessionId === generationRef.current) {
          updateStatus('playing')
        }
      } catch (playError) {
        if (sessionId !== generationRef.current) return

        if (playError.name === 'NotAllowedError') {
          setError(
            'Browser blocked audio playback. Press Read Aloud again to allow playback.'
          )
          updateStatus('error')
          releaseAudio()
          return
        }

        releaseAudio()
        setNotice(
          'Online audio could not be played. Continuing with browser speech.'
        )
        playBrowserChunk(sessionId, index)
      }
    },
    [
      playBrowserChunk,
      releaseAudio,
      updateStatus,
    ]
  )

  const play = useCallback(() => {
    if (statusRef.current === 'paused') {
      if (fallbackModeRef.current) {
        window.speechSynthesis.resume()
        updateStatus('playing')
      } else if (audioRef.current) {
        audioRef.current.play()
          .then(() => updateStatus('playing'))
          .catch(() => {
            setError('Unable to resume audio playback.')
            updateStatus('error')
          })
      }
      return
    }

    if (
      statusRef.current === 'playing' ||
      statusRef.current === 'loading' ||
      statusRef.current === 'previewing'
    ) {
      return
    }

    if (!chunksRef.current.length) {
      setError('There is no readable content in this lesson.')
      updateStatus('error')
      return
    }

    cleanupPendingWork()

    const sessionId = ++generationRef.current

    setError('')
    setNotice('')
    setChunkIndex(0)
    currentIndexRef.current = 0

    playEdgeChunk(sessionId, 0)
  }, [cleanupPendingWork, playEdgeChunk, updateStatus])

  const pause = useCallback(() => {
    if (statusRef.current !== 'playing') return

    if (fallbackModeRef.current) {
      window.speechSynthesis.pause()
    } else {
      audioRef.current?.pause()
    }

    updateStatus('paused')
  }, [updateStatus])

  const resume = useCallback(() => {
    if (statusRef.current !== 'paused') return

    if (fallbackModeRef.current) {
      window.speechSynthesis.resume()
      updateStatus('playing')
      return
    }

    if (!audioRef.current) return

    audioRef.current.play()
      .then(() => updateStatus('playing'))
      .catch(() => {
        setError('Unable to resume audio playback.')
        updateStatus('error')
      })
  }, [updateStatus])

  const stop = useCallback(() => {
    generationRef.current += 1
    cleanupPendingWork()

    currentIndexRef.current = 0
    setChunkIndex(0)
    setError('')
    setNotice('')
    updateStatus('idle')
  }, [cleanupPendingWork, updateStatus])

  const changeRate = useCallback((nextRate) => {
    const numericRate = Number(nextRate)

    if (!SPEECH_RATES.includes(numericRate)) return

    rateRef.current = numericRate
    setRateValue(numericRate)

    try {
      localStorage.setItem(RATE_STORAGE_KEY, String(numericRate))
    } catch {
      // Continue using the selected rate for this session.
    }

    if (fallbackModeRef.current && utteranceRef.current) {
      utteranceRef.current.rate = numericRate
    } else if (audioRef.current) {
      // Change the currently playing MP3 immediately.
      // Do not send another speech-generation request.
      audioRef.current.playbackRate = numericRate
      audioRef.current.defaultPlaybackRate = numericRate
    }
  }, [])

  const changeVoice = useCallback((nextVoice) => {
    if (!ALL_VOICES.some((item) => item.id === nextVoice)) return
    if (nextVoice === voiceRef.current) return

    // Do not mix two voices inside one generated lesson.
    generationRef.current += 1
    cleanupPendingWork()

    setChunkIndex(0)
    currentIndexRef.current = 0
    setError('')
    setNotice('')
    updateStatus('idle')

    voiceRef.current = nextVoice
    setVoiceValue(nextVoice)

    try {
      localStorage.setItem(VOICE_STORAGE_KEY, nextVoice)
    } catch {
      // Continue using the selected voice for this session.
    }
  }, [cleanupPendingWork, updateStatus])

  const previewVoice = useCallback(async () => {
    generationRef.current += 1
    cleanupPendingWork()

    const sessionId = generationRef.current
    const controller = new AbortController()
    abortControllerRef.current = controller

    setError('')
    setNotice('')
    updateStatus('previewing')

    try {
      const blob = await synthesizeSpeech({
        text: PREVIEW_TEXT,
        voice: voiceRef.current,
        rate: 1,
        signal: controller.signal,
      })

      if (
        controller.signal.aborted ||
        sessionId !== generationRef.current
      ) {
        return
      }

      const url = URL.createObjectURL(blob)
      objectUrlRef.current = url

      const audio = new Audio(url)
      audioRef.current = audio

      audio.onended = () => {
        if (sessionId !== generationRef.current) return

        releaseAudio()
        abortControllerRef.current = null
        updateStatus('idle')
      }

      audio.onerror = () => {
        if (sessionId !== generationRef.current) return

        releaseAudio()
        setError('Voice preview could not be played.')
        updateStatus('error')
      }

      await audio.play()
    } catch (previewError) {
      if (
        controller.signal.aborted ||
        sessionId !== generationRef.current
      ) {
        return
      }

      releaseAudio()
      setError(
        previewError instanceof Error
          ? previewError.message
          : 'Unable to preview this voice.'
      )
      updateStatus('error')
    }
  }, [cleanupPendingWork, releaseAudio, updateStatus])

  const togglePlayback = useCallback(() => {
    if (statusRef.current === 'playing') {
      pause()
    } else if (statusRef.current === 'paused') {
      resume()
    } else if (
      statusRef.current !== 'loading' &&
      statusRef.current !== 'previewing'
    ) {
      play()
    }
  }, [pause, play, resume])

  // Warm the API in the background before the first speech request.
  useEffect(() => {
    void warmSpeechService()
  }, [])

  // Keep the current content reference synchronized.
  useEffect(() => {
    chunksRef.current = chunks

    if (textRef.current === text) return

    textRef.current = text
    stop()
  }, [chunks, text, stop])

  // Cancel pending requests and audio when the reader unmounts.
  useEffect(() => {
    return () => {
      generationRef.current += 1
      cleanupPendingWork()
    }
  }, [cleanupPendingWork])

  const totalChunks = chunks.length

  const progress = totalChunks
    ? Math.round((chunkIndex / totalChunks) * 100)
    : 0

  const isSupported =
    typeof Audio !== 'undefined' &&
    typeof URL !== 'undefined' &&
    typeof URL.createObjectURL === 'function'

  return {
    status,
    rate,
    voice,
    error,
    notice,
    progress,
    chunkIndex,
    totalChunks,
    isSupported,
    play,
    pause,
    resume,
    stop,
    changeRate,
    changeVoice,
    previewVoice,
    togglePlayback,
  }
}
