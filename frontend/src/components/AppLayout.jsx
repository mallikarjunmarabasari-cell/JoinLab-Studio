import './SqlPlayground.css'

function AppLayout({
  user,
  onSignOut,
  isSigningOut,
  signOutError,
  activePage,
  onNavigate,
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
            <span className="status-dot"></span>
            PostgreSQL · In-browser sandbox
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
        <aside className="sidebar">
          <p className="sidebar-heading">WORKSPACE</p>

          <nav aria-label="Workspace navigation">
            <button
              type="button"
              className={`sidebar-item ${activePage === 'playground' ? 'active' : ''}`}
              onClick={() => onNavigate('playground')}
              aria-current={activePage === 'playground' ? 'page' : undefined}
            >
              SQL Playground
            </button>

            <div className="sidebar-item">
              PostgreSQL Lab
              <span className="sidebar-tag">SOON</span>
            </div>

            <div className="sidebar-item">Saved Projects</div>
          </nav>

          <div className="sidebar-divider"></div>

          <p className="sidebar-heading">LEARNING</p>

          <nav aria-label="Learning navigation">
            <button
              type="button"
              className={`sidebar-item ${activePage === 'notes' ? 'active' : ''}`}
              onClick={() => onNavigate('notes')}
              aria-current={activePage === 'notes' ? 'page' : undefined}
            >
              Notes
            </button>
            <button
              type="button"
              className={`sidebar-item ${activePage === 'practice' ? 'active' : ''}`}
              onClick={() => onNavigate('practice')}
              aria-current={activePage === 'practice' ? 'page' : undefined}
            >
              Practice
            </button>

            <div className="sidebar-item">
              Progress
              <span className="sidebar-tag">SOON</span>
            </div>
          </nav>

          <div className="sidebar-divider"></div>

          <p className="sidebar-heading">INFORMATION</p>

          <nav aria-label="Information navigation">
            <button
              type="button"
              className={`sidebar-item ${activePage === 'about' ? 'active' : ''}`}
              onClick={() => onNavigate('about')}
              aria-current={activePage === 'about' ? 'page' : undefined}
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