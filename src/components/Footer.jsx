import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { socialProfiles, studioContact } from '../data/contactData.js'
import './Footer.css'

const currentYear = new Date().getFullYear()

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book Appointment', to: '/contact#contact-form' },
]

const serviceLinks = [
  'Orthopedic Physiotherapy',
  'Sports Injury Rehabilitation',
  'Neurological Rehabilitation',
  'Post-Surgical Rehabilitation',
  'Pain Management',
  'Posture & Movement Correction',
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-link" aria-label="KINETIQ Home">
              <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">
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
              <span>
                <span className="footer-brand-name">KINETIQ</span>
                <span className="footer-brand-sub">Movement Studio</span>
              </span>
            </Link>
            <p className="footer-tagline">
              Thoughtful, individualized physiotherapy and rehabilitation designed
              to help you restore confidence in everyday movement.
            </p>
            <div className="footer-socials" aria-label="Social media links (placeholder)">
              {socialProfiles.map(({ id, label, href, handle }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={`${label} placeholder link (${handle})`}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-list">
              {navigationLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-list">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link to="/#services" className="footer-link">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Studio Details</h2>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                {studioContact.directionsUrl ? (
                  <a
                    href={studioContact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {studioContact.addressLabel}
                  </a>
                ) : (
                  <span>{studioContact.addressLabel}</span>
                )}
              </li>
              <li className="footer-contact-item">
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                {studioContact.phoneHref ? (
                  <a href={studioContact.phoneHref}>{studioContact.phoneLabel}</a>
                ) : (
                  <span>{studioContact.phoneLabel}</span>
                )}
              </li>
              <li className="footer-contact-item">
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                {studioContact.emailHref ? (
                  <a href={studioContact.emailHref}>{studioContact.emailLabel}</a>
                ) : (
                  <span>{studioContact.emailLabel}</span>
                )}
              </li>
              <li className="footer-contact-item">
                <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{studioContact.hoursLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} KINETIQ Physiotherapy &amp; Movement Studio.</p>
          <p>Demonstration concept — contact details and profiles are placeholders.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
