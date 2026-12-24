import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const navLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function BrandLogo() {
  return (
    <Link to="/" className="brand-link" aria-label="KINETIQ Home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 28 28" width="26" height="26" fill="none">
          <rect
            x="1.25"
            y="1.25"
            width="25.5"
            height="25.5"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M8.5 7V21M19.5 7L10.5 14L19.5 21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      </span>
      <span className="brand-wordmark">
        <span className="brand-name">KINETIQ</span>
        <span className="brand-sub">Movement Studio</span>
      </span>
    </Link>
  )
}

function Navbar() {
  const [openRouteKey, setOpenRouteKey] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const currentRouteKey = `${location.pathname}${location.hash}`
  const menuOpen = openRouteKey === currentRouteKey

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenRouteKey(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setOpenRouteKey(null)
  const toggleMenu = () =>
    setOpenRouteKey((prev) => (prev === currentRouteKey ? null : currentRouteKey))

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <BrandLogo />

          <nav className="desktop-nav" aria-label="Main navigation">
            <ul className="nav-list">
              {navLinks.map(({ label, to, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'is-active' : ''}`.trim()
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary nav-cta">
              Book Appointment
            </Link>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMenu}
          >
            {menuOpen ? (
              <X size={21} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu size={21} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav-panel ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {navLinks.map(({ label, to, end }) => (
              <li key={to} className="mobile-nav-item">
                <NavLink
                  to={to}
                  end={end}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? 'is-active' : ''}`.trim()
                  }
                >
                  <span>{label}</span>
                  <span className="mobile-nav-link-dot" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-nav-footer">
            <Link
              to="/contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="btn btn-primary mobile-nav-cta"
            >
              <span>Book an Appointment</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <p className="mobile-nav-note">
              Physiotherapy &amp; Movement Studio — Appointments scheduled by
              enquiry.
            </p>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Navbar
