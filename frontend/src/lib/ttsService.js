import { supabase } from './supabase.js'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV
    ? 'http://127.0.0.1:8000'
    : 'https://sqldesk-api.onrender.com')
).replace(/\/+$/, '')

let warmupPromise = null

// Wake the API early when Notes opens, without blocking the UI.
export function warmSpeechService() {
  if (warmupPromise) return warmupPromise

  warmupPromise = fetch(`${API_BASE_URL}/api/health`, {
    method: 'GET',
    cache: 'no-store',
  })
    .catch(() => null)
    .finally(() => {
      warmupPromise = null
    })

  return warmupPromise
}

export async function synthesizeSpeech({
  text,
  voice,
  rate,
  signal,
}) {
  const { data, error } = await supabase.auth.getSession()

  if (error) {
    throw new Error('Unable to retrieve your SQLDesk session.')
  }

  const accessToken = data.session?.access_token

  if (!accessToken) {
    throw new Error('Please sign in again to use Read Aloud.')
  }

  const response = await fetch(`${API_BASE_URL}/api/tts/speech`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, voice, rate }),
    signal,
  })

  if (!response.ok) {
    let message = 'Speech generation failed.'

    try {
      const payload = await response.json()
      message = payload.detail || message
    } catch {
      // Keep the generic message when the server response is not JSON.
    }

    if (response.status === 401) {
      throw new Error('Your session has expired. Please sign in again.')
    }

    throw new Error(message)
  }

  const audio = await response.blob()

  if (!audio.size || !audio.type.startsWith('audio/')) {
    throw new Error('The speech service returned invalid audio.')
  }

  return audio
}
