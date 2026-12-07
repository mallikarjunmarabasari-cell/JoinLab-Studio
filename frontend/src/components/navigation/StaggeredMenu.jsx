import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BookOpen, Info, ListChecks, Menu, Terminal, X } from 'lucide-react'
import { gsap } from 'gsap'
import './StaggeredMenu.css'

const navigationItems = [
  {
    id: 'playground',
    number: '01',
    label: 'Playground',
    description: 'Write and execute PostgreSQL queries',
    Icon: Terminal,
  },
  {
    id: 'notes',
    number: '02',
    label: 'Notes',
    description: 'Browse structured SQL learning material',
    Icon: BookOpen,
  },
  {
    id: 'practice',
    number: '03',
    label: 'Practice',
    description: 'Work through curated SQL exercises',
    Icon: ListChecks,
  },
  {
    id: 'about',
    number: '04',
    label: 'About',
    description: 'Learn about the SQLDesk workspace',
    Icon: Info,
  },
]

function StaggeredMenu({ activePage, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef(null)
  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const prelayersRef = useRef([])
  const navItemsRef = useRef([])
  const closeTimelineRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const duration = reducedMotion ? 0.01 : 0.62
    const timeline = gsap.timeline()

    timeline
      .fromTo(
        overlayRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: reducedMotion ? 0.01 : 0.2, ease: 'power1.out' }
      )
      .fromTo(
        prelayersRef.current.filter(Boolean),
        { xPercent: -102 },
        {
          xPercent: 0,
          duration,
          stagger: reducedMotion ? 0 : 0.075,
          ease: 'power4.out',
        },
        '-=0.02'
      )
      .fromTo(
        panelRef.current,
        { xPercent: -104 },
        { xPercent: 0, duration, ease: 'power4.out' },
        '-=0.43'
      )
      .fromTo(
        navItemsRef.current.filter(Boolean),
        { x: -24, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: reducedMotion ? 0.01 : 0.38,
          stagger: reducedMotion ? 0 : 0.065,
          ease: 'power3.out',
        },
        '-=0.28'
      )

    const focusFrame = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector('.sm-nav-item')?.focus()
    })

    function handleDocumentKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = Array.from(
        panelRef.current.querySelectorAll('button:not([disabled])')
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleDocumentKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleDocumentKeyDown)
      document.body.style.overflow = previousOverflow
      timeline.kill()
      closeTimelineRef.current?.kill()
    }
    // closeMenu is intentionally stable through a ref-free local callback below.
    // The menu is mounted only while open, so one animation timeline is sufficient.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  function closeMenu() {
    if (!isOpen || closeTimelineRef.current) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const duration = reducedMotion ? 0.01 : 0.34
    const timeline = gsap.timeline({
      onComplete: () => {
        closeTimelineRef.current = null
        setIsOpen(false)
        window.requestAnimationFrame(() => toggleRef.current?.focus())
      },
    })
    closeTimelineRef.current = timeline

    timeline
      .to(navItemsRef.current.filter(Boolean), {
        x: -16,
        autoAlpha: 0,
        duration,
        stagger: reducedMotion ? 0 : 0.025,
        ease: 'power2.in',
      })
      .to(panelRef.current, {
        xPercent: -104,
        duration,
        ease: 'power3.in',
      }, '-=0.08')
      .to(prelayersRef.current.filter(Boolean), {
        xPercent: -102,
        duration,
        stagger: reducedMotion ? 0 : 0.045,
        ease: 'power3.in',
      }, '-=0.2')
      .to(overlayRef.current, {
        autoAlpha: 0,
        duration: reducedMotion ? 0.01 : 0.16,
      }, '-=0.08')
  }

  function handleNavigate(page) {
    onNavigate(page)
    closeMenu()
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={`staggered-menu-trigger${isOpen ? ' is-open' : ''}`}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        onClick={() => {
          if (isOpen) closeMenu()
          else setIsOpen(true)
        }}
      >
        {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>

      {isOpen && createPortal(
        <div
          ref={overlayRef}
          className="sm-overlay"
          onMouseDown={(event) => {
            if (event.target === overlayRef.current) closeMenu()
          }}
        >
          <div className="sm-backdrop" aria-hidden="true" onClick={closeMenu} />
          <div className="sm-prelayers" aria-hidden="true">
            {[0, 1, 2].map((layer) => (
              <div
                className={`sm-prelayer sm-prelayer-${layer + 1}`}
                key={layer}
                ref={(element) => { prelayersRef.current[layer] = element }}
              />
            ))}
          </div>

          <section
            ref={panelRef}
            id="sqldesk-navigation-panel"
            className="sm-panel"
            role="dialog"
            aria-modal="true"
            aria-label="SQLDesk navigation"
          >
            <header className="sm-panel-header">
              <div>
                <span className="sm-panel-kicker">SQLDESK WORKSPACE</span>
                <h2>Navigate</h2>
              </div>
              <button
                type="button"
                className="sm-close-button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <nav className="sm-nav-list" aria-label="Main navigation">
              {navigationItems.map(({ id, number, label, description, Icon }, index) => (
                <button
                  key={id}
                  ref={(element) => { navItemsRef.current[index] = element }}
                  type="button"
                  className={`sm-nav-item${activePage === id ? ' is-active' : ''}`}
                  aria-current={activePage === id ? 'page' : undefined}
                  onClick={() => handleNavigate(id)}
                >
                  <span className="sm-nav-number">{number}</span>
                  <span className="sm-nav-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                  <span className="sm-nav-copy">
                    <strong>{label}</strong>
                    <small>{description}</small>
                  </span>
                  <span className="sm-nav-indicator" aria-hidden="true">↗</span>
                </button>
              ))}
            </nav>

            <footer className="sm-panel-footer">
              <span>SELECT A SECTION TO CONTINUE</span>
              <span>ESC TO CLOSE</span>
            </footer>
          </section>
        </div>,
        document.body
      )}
    </>
  )
}

export default StaggeredMenu
