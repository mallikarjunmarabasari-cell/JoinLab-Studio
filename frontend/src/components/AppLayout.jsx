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
        <div className="brand">
          <div className="brand-mark">SD</div>

          <div>
            <h1>SQLDesk</h1>
            <p>PostgreSQL workspace</p>
          </div>
        </div>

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
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>

          <div className="theme-control">
            <label htmlFor="sqldesk-theme">THEME</label>

            <select
              id="sqldesk-theme"
              value={theme}
              onChange={(event) => onThemeChange(event.target.value)}
              title="Press S to cycle themes"
            >
              <option value="mercury">Mercury</option>
              <option value="tidal">Tidal</option>
              <option value="light">Light</option>
            </select>

            <kbd className="theme-shortcut">S</kbd>
          </div>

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
        <aside className="sidebar" aria-label="Primary navigation">
          <nav className="primary-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`sidebar-item ${activePage === 'playground' ? 'active' : ''}`}
              onClick={() => onNavigate('playground')}
              aria-current={activePage === 'playground' ? 'page' : undefined}
              title="SQL Playground"
            >
              <i className="fa-solid fa-terminal" aria-hidden="true" />
              <span>Playground</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${activePage === 'notes' ? 'active' : ''}`}
              onClick={() => onNavigate('notes')}
              aria-current={activePage === 'notes' ? 'page' : undefined}
              title="Notes"
            >
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              <span>Notes</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${activePage === 'practice' ? 'active' : ''}`}
              onClick={() => onNavigate('practice')}
              aria-current={activePage === 'practice' ? 'page' : undefined}
              title="Practice"
            >
              <i className="fa-solid fa-list-check" aria-hidden="true" />
              <span>Practice</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${activePage === 'about' ? 'active' : ''}`}
              onClick={() => onNavigate('about')}
              aria-current={activePage === 'about' ? 'page' : undefined}
              title="About SQLDesk"
            >
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
              <span>About</span>
            </button>
          </nav>
        </aside>

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppLayout