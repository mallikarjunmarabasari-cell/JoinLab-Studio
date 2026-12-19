import { supabase } from './supabase.js'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV
    ? 'http://127.0.0.1:8000'
    : 'https://sqldesk-api.onrender.com')
).replace(/\/+$/, '')

export async function requestAICoach({
  sql,
  mode,
  executionPlan = null,
  signal,
}) {
  const { data, error } = await supabase.auth.getSession()

  if (error) {
    throw new Error('Unable to retrieve your SQLDesk session.')
  }

  const accessToken = data.session?.access_token

  if (!accessToken) {
    throw new Error('Please sign in again to use AI SQL Coach.')
  }

  const response = await fetch(`${API_BASE_URL}/api/ai/sql-coach`, {
    method: 'POST',
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sql,
      mode,
      execution_plan: executionPlan,
      consent: true,
    }),
    signal,
  })

  let payload = null

  try {
    payload = await response.json()
  } catch {
    // The server may return a non-JSON error response.
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Your session has expired. Please sign in again.')
    }

    throw new Error(
      payload?.detail || `AI request failed (${response.status}).`
    )
  }

  if (
    !payload ||
    typeof payload.summary !== 'string' ||
    !Array.isArray(payload.explanation) ||
    !Array.isArray(payload.findings) ||
    !Array.isArray(payload.recommendations)
  ) {
    throw new Error('The AI service returned an invalid response.')
  }

  return payload
}