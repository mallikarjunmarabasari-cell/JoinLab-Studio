import { useEffect, useState, useCallback } from 'react'
import { Cardio } from 'ldrs/react'
import 'ldrs/react/Cardio.css'

import AppLayout from './components/AppLayout.jsx'
import SqlPlaygroundPage from './pages/SqlPlaygroundPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import AuthScreen from './components/AuthScreen.jsx'
import { supabase } from './lib/supabase'

import '@fortawesome/fontawesome-free/css/solid.min.css'
import './App.css'
import NotesPage from './pages/NotesPage.jsx'
import GlobalSearch from './components/GlobalSearch.jsx'
import AboutPage from './pages/AboutPage.jsx'
import { closeDatabase } from './lib/pglite.js'
import { closePracticeDatabasesForUser } from './lib/practiceDatabaseService.js'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '')

function App() {
  const [session, setSession] = useState(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isAiChatOpen, setIsAiChatOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem('sqldesk-theme')

      return ['mercury', 'tidal', 'light'].includes(savedTheme)
        ? savedTheme
        : 'mercury'
    } catch {
      return 'mercury'
    }
  })
  const [activePage, setActivePage] = useState('playground')
  const [selectedNoteTopicSlug, setSelectedNoteTopicSlug] = useState(null)
  const [notesNavigationVersion, setNotesNavigationVersion] = useState(0)
  const [practiceRequest, setPracticeRequest] = useState(null)
  const [isAuthReady, setIsAuthReady] = useState(false)

  const [verification, setVerification] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [signOutError, setSignOutError] = useState('')

  const [isSigningOut, setIsSigningOut] = useState(false)
  const handleGlobalNoteSelection = useCallback((slug) => {
    setSelectedNoteTopicSlug(slug)
    setNotesNavigationVersion((version) => version + 1)
  }, [])

  const handleCloseSearch = useCallback(() => {
    setIsSearchOpen(false)
  }, [])

  const handleToggleAiChat = useCallback(() => {
    setIsAiChatOpen((current) => !current)
  }, [])

  const handleCloseAiChat = useCallback(() => {
    setIsAiChatOpen(false)
  }, [])

  const handleNavigate = useCallback((page) => {
    setActivePage(page)
    setIsAiChatOpen(false)
  }, [])

  const accessToken = session?.access_token
  const sessionUserId = session?.user?.id

  function handleOpenPractice(request) {
    const requestId = `${Date.now()}-${request.datasetSlug}-${request.practiceSlug}`

    setPracticeRequest({
      ...request,
      requestId,
    })

    setActivePage('practice')
  }

  const handlePracticeRequestHandled = useCallback((requestId) => {
    setPracticeRequest((current) =>
      current?.requestId === requestId ? null : current
    )
  }, [])

  // Apply and persist the selected color theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      window.localStorage.setItem('sqldesk-theme', theme)
    } catch {
      // Theme remains active for the current session if storage is unavailable.
    }
  }, [theme])
  // Global search and theme keyboard shortcuts.
  useEffect(() => {
    function handleGlobalSearchShortcuts(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsSearchOpen(true)
        return
      }

      const target = event.target

      const isTypingSurface =
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          target.matches(
            'input, textarea, select, [contenteditable="true"], .cm-content, .cm-line'
          )
        )

      if (
        !isTypingSurface &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.repeat &&
        event.key.toLowerCase() === 's'
      ) {
        event.preventDefault()

        setTheme((currentTheme) => {
          const themes = ['mercury', 'tidal', 'light']
          const currentIndex = themes.indexOf(currentTheme)

          return themes[(currentIndex + 1) % themes.length]
        })
      }
    }

    window.addEventListener('keydown', handleGlobalSearchShortcuts)

    return () => {
      window.removeEventListener('keydown', handleGlobalSearchShortcuts)
    }
  }, [])
  // Listen for session restoration, sign-in, sign-out and token refresh.
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setIsAuthReady(true)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // Verify the Supabase access token independently through FastAPI.
  useEffect(() => {
    if (!isAuthReady || !accessToken) return

    let active = true
    const controller = new AbortController()

    const requestKey = `${accessToken}:${retryCount}`

    async function verifyBackendSession() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/auth/me`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            signal: controller.signal,
          }
        )

        const data = await response.json().catch(() => null)

        if (response.status === 401) {
          throw new Error(
            'The backend rejected this access token. Try signing in again.'
          )
        }

        if (response.status === 503) {
          throw new Error(
            'The authentication service is temporarily unavailable.'
          )
        }

        if (!response.ok) {
          throw new Error(
            data?.detail || `Backend verification failed (${response.status}).`
          )
        }

        if (
          typeof data?.id !== 'string' ||
          data.id !== sessionUserId
        ) {
          throw new Error(
            'The authenticated user returned by the backend does not match the current session.'
          )
        }

        if (active) {
          setVerification({
            requestKey,
            status: 'verified',
            user: data,
          })
        }
      } catch (error) {
        if (error.name === 'AbortError') return

        const message =
          error instanceof TypeError
            ? `Cannot connect to the SQLDesk API at ${API_BASE_URL}. Make sure the FastAPI server is running.`
            : error instanceof Error
              ? error.message
              : 'Unable to verify your account.'

        if (active) {
          setVerification({
            requestKey,
            status: 'error',
            message,
          })
        }
      }
    }

    verifyBackendSession()

    return () => {
      active = false
      controller.abort()
    }
  }, [isAuthReady, accessToken, sessionUserId, retryCount])

  async function handleSignOut() {
    setSignOutError('')
    setIsSigningOut(true)
    if (sessionUserId) {
      try {
        await closePracticeDatabasesForUser(sessionUserId)
      } catch (closeError) {
        console.error('Could not close local Practice databases:', closeError)
      }

      try {
        await closeDatabase(sessionUserId)
      } catch (closeError) {
        console.error('Could not close the local SQL workspace:', closeError)
      }
    }
    try {
      const { error } = await supabase.auth.signOut({
        scope: 'local', //The sign-out uses scope: 'local', meaning it terminates the current browser session rather than every session belonging to the account.
      })

      if (error) {
        setSignOutError(error.message)
      }
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : 'Unable to sign out.'
      )
    } finally {
      setIsSigningOut(false)
    }
  }

  const requestKey = accessToken
    ? `${accessToken}:${retryCount}`
    : null

  const currentVerification =
    verification?.requestKey === requestKey
      ? verification
      : null

  const loaderRequestKey = requestKey ?? 'session-restore'
  const [minimumLoaderKey, setMinimumLoaderKey] = useState(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinimumLoaderKey(loaderRequestKey)
    }, 2000)

    return () => window.clearTimeout(timer)
  }, [loaderRequestKey])

  const minimumLoaderDurationElapsed = minimumLoaderKey === loaderRequestKey
  const isSessionStartupPending = !isAuthReady || (
    Boolean(session) &&
    currentVerification?.status !== 'verified' &&
    currentVerification?.status !== 'error'
  )
  // Ctrl + Alt + I opens AI Chat only on the SQL Playground.
  useEffect(() => {
    if (activePage !== 'playground') return

    function handleAiChatShortcut(event) {
      const isIKey =
        event.code === 'KeyI' || event.key?.toLowerCase() === 'i'

      const hasCtrlAlt =
        (event.ctrlKey && event.altKey) ||
        event.getModifierState?.('AltGraph')

      if (!hasCtrlAlt || event.metaKey || !isIKey) return

      event.preventDefault()
      event.stopPropagation()
      setIsAiChatOpen(true)
    }

    window.addEventListener('keydown', handleAiChatShortcut, true)

    return () => {
      window.removeEventListener('keydown', handleAiChatShortcut, true)
    }
  }, [activePage])  // Keep the LDRS loader visible for at least two seconds during startup and verification.
  if (!minimumLoaderDurationElapsed || isSessionStartupPending) {
    const loadingMessage = !isAuthReady
      ? 'Restoring your session...'
      : !session
        ? 'Preparing your workspace...'
        : 'Verifying your account...'

    return (
      <main className="app-state-page">
        <section className="app-state-card">
          <div className="app-state-spinner" role="status" aria-label="Loading SQLDesk">
            <Cardio size="73" stroke="5" speed="2" color="#00FFEE" />
          </div>
          <h1>SQLDesk</h1>
          <p>{loadingMessage}</p>
        </section>
      </main>
    )
  }

  // No authenticated session.
  if (!session) {
    return <AuthScreen />
  }

  // Backend rejected the session or could not be reached.
  if (currentVerification?.status === 'error') {
    return (
      <main className="app-state-page">
        <section className="app-state-card">
          <span className="app-state-kicker">
            ACCOUNT VERIFICATION FAILED
          </span>

          <h1>Unable to open workspace</h1>

          <p className="app-state-message">
            {currentVerification.message}
          </p>

          {signOutError && (
            <p className="app-state-error" role="alert">
              Sign-out failed: {signOutError}
            </p>
          )}

          <div className="app-state-actions">
            <button
              type="button"
              className="app-state-primary"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Retry verification
            </button>

            <button
              type="button"
              className="app-state-secondary"
              onClick={handleSignOut}
            >
              Sign out
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <AppLayout
      key={currentVerification.user.id}
      user={currentVerification.user}
      onSignOut={handleSignOut}
      isSigningOut={isSigningOut}
      signOutError={signOutError}
      activePage={activePage}
      onNavigate={handleNavigate}
      theme={theme}
      onThemeChange={setTheme}
      onOpenSearch={() => setIsSearchOpen(true)}
      isAiChatOpen={isAiChatOpen}
      onToggleAiChat={handleToggleAiChat}
    >
      {activePage === 'playground' ? (
        <SqlPlaygroundPage
          user={currentVerification.user}
          theme={theme}
          isAiChatOpen={isAiChatOpen}
          onCloseAiChat={handleCloseAiChat}
        />
      ) : activePage === 'practice' ? (
        <PracticePage
          user={currentVerification.user}
          theme={theme}
          practiceRequest={practiceRequest}
          onPracticeRequestHandled={handlePracticeRequestHandled}
        />
      ) : activePage === 'about' ? (
        <AboutPage />
      ) : (
        <NotesPage
          key={notesNavigationVersion}
          initialSelectedTopicSlug={selectedNoteTopicSlug}
          onSelectedTopicChange={setSelectedNoteTopicSlug}
          onOpenPractice={handleOpenPractice}
        />
      )}
      <GlobalSearch
        key={isSearchOpen ? 'open' : 'closed'}
        isOpen={isSearchOpen}
        onClose={handleCloseSearch}
        onNavigate={setActivePage}
        onSelectTopic={handleGlobalNoteSelection}
      />
    </AppLayout>
  )
}

export default App