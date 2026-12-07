import { Palette } from 'lucide-react'
import StaggeredMenu from './navigation/StaggeredMenu.jsx'
import './SqlPlayground.css'

function AppLayout({
  user,
  onSignOut,
  isSigningOut,
  signOutError,
  activePage,
  onNavigate,
  theme,
  onThemeChange,
  onOpenSearch,
  children,
}) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          type="button"
          className="brand brand-home-button"
          onClick={() => {
            onNavigate('playground')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          aria-label="SQLDesk home — open SQL Playground"
          title="Go to SQLDesk home"
        >
          <span className="brand-mark" aria-hidden="true">SD</span>

          <span className="brand-copy">
            <span className="brand-title">SQLDesk</span>
            <span className="brand-subtitle">PostgreSQL workspace</span>
          </span>
        </button>

        <div className="topbar-right">
          <div className="connection-status">
            <span className="status-dot" />
            PostgreSQL · In-browser sandbox
          </div>

          <button
            type="button"
            className="global-search-trigger"
            onClick={onOpenSearch}
            title="Search SQLDesk · Ctrl+K"
          >
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <span>Search pages, notes and SQL topics</span>
            <kbd>Ctrl K</kbd>
          </button>

          <button
            type="button"
            className="theme-cycle-button"
            onClick={() => onThemeChange(theme === 'mercury' ? 'tidal' : theme === 'tidal' ? 'light' : 'mercury')}
            aria-label="Change theme"
            title="Change theme · S"
          >
            <Palette size={17} aria-hidden="true" />
          </button>

          <div className="account-controls">
            <div className="account-identity">
              <span className="account-label">SIGNED IN AS</span>
              <span className="account-email" title={user?.email || ''}>
                {user?.email || 'Authenticated user'}
              </span>
            </div>
            <button
              type="button"
              className="sign-out-button"
              onClick={onSignOut}
              disabled={isSigningOut}
            >
              {isSigningOut ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        </div>

        {signOutError && (
          <p className="sign-out-error" role="alert">
            Sign-out failed: {signOutError}
          </p>
        )}
      </header>

      <div className="workspace-layout">
        <aside className="workspace-sidebar" aria-label="Primary navigation">
          <div className="workspace-sidebar-menu">
            <StaggeredMenu activePage={activePage} onNavigate={onNavigate} />
          </div>


        </aside>

        <main className={`main-content ${activePage === 'playground' ? 'main-content--playground' : ''}`}>{children}</main>
      </div>
    </div>
  )
}

export default AppLayout
