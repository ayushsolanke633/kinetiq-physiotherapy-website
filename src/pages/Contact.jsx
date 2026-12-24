import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Navigation,
  RotateCcw,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import {
  contactDetails,
  contactFaqs,
  contactMedia,
  enquiryTypes,
  socialProfiles,
  studioContact,
} from '../data/contactData.js'
import '../styles/contact.css'

const initialFormValues = {
  fullName: '',
  email: '',
  phone: '',
  enquiryType: '',
  preferredDate: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const indianPhonePattern = /^(?:\+91)?[6-9]\d{9}$/

function validateField(name, rawValue) {
  const value = rawValue.trim()

  switch (name) {
    case 'fullName':
      if (!value) return 'Please enter your full name.'
      if (value.length < 2) return 'Full name must be at least 2 characters.'
      return ''

    case 'email':
      if (!value) return 'Please enter your email address.'
      if (!emailPattern.test(value)) return 'Please enter a valid email address.'
      return ''

    case 'phone': {
      if (!value) return 'Please enter your phone number.'
      const normalized = value.replace(/[\s-]+/g, '')
      if (!indianPhonePattern.test(normalized)) {
        return 'Enter a valid 10-digit Indian mobile number (optional +91).'
      }
      return ''
    }

    case 'enquiryType':
      if (!value) return 'Please select an enquiry type.'
      return ''

    case 'message':
      if (!value) return 'Please share a brief message about your enquiry.'
      if (value.length < 10) return 'Message must be at least 10 characters.'
      return ''

    default:
      return ''
  }
}

function validateAllFields(values) {
  const nextErrors = {}
  const requiredFields = ['fullName', 'email', 'phone', 'enquiryType', 'message']

  requiredFields.forEach((field) => {
    const message = validateField(field, values[field])
    if (message) {
      nextErrors[field] = message
    }
  })

  return nextErrors
}

function SocialGlyph({ id }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" strokeLinecap="round" />
    </svg>
  )
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="field-error" role="alert">
      <AlertCircle size={14} strokeWidth={1.8} aria-hidden="true" />
      <span>{message}</span>
    </p>
  )
}

function Contact() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [openFaqId, setOpenFaqId] = useState(contactFaqs[0].id)
  const formRef = useRef(null)
  const confirmationRef = useRef(null)

  useEffect(() => {
    if (submittedData) {
      confirmationRef.current?.focus()
    }
  }, [submittedData])

  const handleFieldChange = (event) => {
    const { name, value } = event.target

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear an existing error immediately once the field becomes valid.
    if (errors[name]) {
      const updatedError = validateField(name, value)
      setErrors((prev) => {
        if (!updatedError) {
          const next = { ...prev }
          delete next[name]
          return next
        }
        return { ...prev, [name]: updatedError }
      })
    }
  }

  const handleFieldBlur = (event) => {
    const { name, value } = event.target
    if (name === 'preferredDate') return
    if (!value && !errors[name]) return

    const fieldError = validateField(name, value)
    setErrors((prev) => {
      if (!fieldError) {
        const next = { ...prev }
        delete next[name]
        return next
      }
      return { ...prev, [name]: fieldError }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateAllFields(formValues)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmittedData(null)

      const firstInvalidField = Object.keys(validationErrors)[0]
      const fieldElement = formRef.current?.querySelector(`[name="${firstInvalidField}"]`)
      fieldElement?.focus()
      return
    }

    setErrors({})
    setSubmittedData({
      fullName: formValues.fullName.trim(),
      enquiryType: formValues.enquiryType,
      preferredDate: formValues.preferredDate,
    })
  }

  const handleReset = () => {
    setFormValues(initialFormValues)
    setErrors({})
    setSubmittedData(null)
  }

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="contact-page">
      {/* 1. Contact Hero */}
      <section className="contact-hero" aria-labelledby="contact-hero-heading">
        <div className="container">
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb-list">
              <li>
                <Link to="/" className="breadcrumb-link">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-separator" aria-hidden="true">
                /
              </li>
              <li className="breadcrumb-current" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>

          <div className="contact-hero-grid">
            <div className="contact-hero-content">
              <span className="eyebrow">Contact KINETIQ</span>
              <h1 id="contact-hero-heading" className="contact-hero-title">
                Let&apos;s get you <em>moving</em> again.
              </h1>
              <p className="contact-hero-description">
                Have a question about treatment, recovery, or getting started?
                We&apos;d love to hear from you.
              </p>
              <div className="contact-hero-actions">
                <a href="#contact-form" className="btn btn-primary">
                  <span>Send an Enquiry</span>
                  <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a href="#get-in-touch" className="text-link">
                  <span>Studio Details</span>
                  <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-hero-media">
              <div className="contact-hero-accent" aria-hidden="true" />
              <ImageWithFallback
                src={contactMedia.hero.src}
                alt={contactMedia.hero.alt}
                frameClassName="contact-hero-image-frame"
                className="contact-hero-image"
                loading="eager"
                fallbackLabel="Empty sunlit KINETIQ reception interior"
              />
              <div className="contact-hero-caption">
                <span>Reception &amp; Waiting Area</span>
                <span className="contact-hero-caption-accent">Calm · Welcoming</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Information */}
      <section
        id="get-in-touch"
        className="section section-surface-white"
        aria-labelledby="get-in-touch-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Contact Details</span>
              <h2 id="get-in-touch-heading" className="section-heading">
                Get in touch
              </h2>
            </div>
            <p className="contact-disclaimer-bar">
              Fictional studio placeholders — update values in contactData.js.
            </p>
          </div>

          <div className="contact-info-grid">
            {contactDetails.map(({ id, label, value, href, note, icon: Icon }) => (
              <article key={id} className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className="contact-info-label">{label}</h3>
                {href ? (
                  <a
                    href={href}
                    className="contact-info-value"
                    target={id === 'address' ? '_blank' : undefined}
                    rel={id === 'address' ? 'noopener noreferrer' : undefined}
                  >
                    {value}
                  </a>
                ) : (
                  <p className="contact-info-value">{value}</p>
                )}
                <p className="contact-info-note">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Contact Form */}
      <section
        id="contact-form"
        className="section section-surface-ivory"
        aria-labelledby="contact-form-heading"
      >
        <div className="container contact-form-layout">
          <div className="contact-form-intro">
            <div className="section-header">
              <span className="eyebrow">Enquiry Form</span>
              <h2 id="contact-form-heading" className="section-heading">
                Send us a message
              </h2>
              <p className="section-description">
                Share a few details about your goals or enquiry. All required fields
                are validated right in your browser before displaying a confirmation.
              </p>
            </div>

            <div className="contact-form-notes">
              <div className="form-note-item">
                <CheckCircle2 size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Frontend-only demonstration form — no personal data is transmitted
                  or stored in your browser.
                </span>
              </div>
              <div className="form-note-item">
                <Calendar size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  You may optionally include a preferred appointment date to indicate
                  your ideal timing.
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            {submittedData ? (
              <div
                ref={confirmationRef}
                tabIndex={-1}
                className="form-confirmation"
                role="status"
                aria-live="polite"
              >
                <span className="confirmation-icon" aria-hidden="true">
                  <CheckCircle2 size={26} strokeWidth={1.5} />
                </span>
                <h3 className="confirmation-title">Thank you for reaching out!</h3>
                <p className="confirmation-text">
                  Your enquiry has been validated successfully. This is a
                  demonstration form; no appointment request has been transmitted.
                </p>
                <div className="confirmation-summary">
                  <p>
                    <strong>Name:</strong> {submittedData.fullName}
                  </p>
                  <p>
                    <strong>Enquiry Type:</strong> {submittedData.enquiryType}
                  </p>
                  {submittedData.preferredDate && (
                    <p>
                      <strong>Preferred Date:</strong> {submittedData.preferredDate}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleReset}
                >
                  <RotateCcw size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Reset Form</span>
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="fullName" className="form-label">
                      Full Name<span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. Rohan Kulkarni"
                      value={formValues.fullName}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`form-control ${errors.fullName ? 'is-invalid' : ''}`.trim()}
                    />
                    <FieldError id="fullName-error" message={errors.fullName} />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-label">
                      Email Address<span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="name@example.com"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`.trim()}
                    />
                    <FieldError id="email-error" message={errors.email} />
                  </div>
                </div>

                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="phone" className="form-label">
                      Phone Number<span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formValues.phone}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`.trim()}
                    />
                    <FieldError id="phone-error" message={errors.phone} />
                  </div>

                  <div className="form-field">
                    <label htmlFor="enquiryType" className="form-label">
                      Enquiry Type<span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      required
                      value={formValues.enquiryType}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(errors.enquiryType)}
                      aria-describedby={
                        errors.enquiryType ? 'enquiryType-error' : undefined
                      }
                      className={`form-control ${errors.enquiryType ? 'is-invalid' : ''}`.trim()}
                    >
                      <option value="">Select an enquiry type</option>
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <FieldError id="enquiryType-error" message={errors.enquiryType} />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="preferredDate" className="form-label">
                    Preferred Appointment Date
                    <span className="form-optional">(Optional)</span>
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={formValues.preferredDate}
                    onChange={handleFieldChange}
                    className="form-control"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message" className="form-label">
                    Message<span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us briefly about your question, injury, or movement goals..."
                    value={formValues.message}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`form-control ${errors.message ? 'is-invalid' : ''}`.trim()}
                  />
                  <FieldError id="message-error" message={errors.message} />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <span>Submit Enquiry</span>
                    <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                  >
                    <RotateCcw size={15} strokeWidth={1.6} aria-hidden="true" />
                    <span>Reset Form</span>
                  </button>
                </div>

                <p className="form-submit-note">
                  Required fields are marked with *. Submitting runs client-side
                  validation only and does not book an actual appointment.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. Visit Our Studio */}
      <section
        id="visit-studio"
        className="section section-surface-white"
        aria-labelledby="visit-studio-heading"
      >
        <div className="container visit-grid">
          <ImageWithFallback
            src={contactMedia.studio.src}
            alt={contactMedia.studio.alt}
            frameClassName="visit-image-frame"
            fallbackLabel="Empty sunlit KINETIQ movement studio"
          />

          <div className="visit-content">
            <div className="section-header">
              <span className="eyebrow">Studio Location</span>
              <h2 id="visit-studio-heading" className="section-heading">
                Visit our studio
              </h2>
              <p className="section-description">
                A calm, daylight-filled physiotherapy and movement environment
                designed for unhurried one-on-one rehabilitation.
              </p>
            </div>

            <div className="visit-placeholder-box">
              <span className="visit-placeholder-label">
                <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>Location Placeholder</span>
              </span>
              <p className="visit-placeholder-address">{studioContact.addressLabel}</p>
              <p className="visit-placeholder-note">
                Map embed intentionally omitted until a real clinic address and map
                link are configured in <code>src/data/contactData.js</code>.
              </p>
            </div>

            {studioContact.directionsUrl ? (
              <a
                href={studioContact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Navigation size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Get Directions</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ) : (
              <span className="directions-disabled" aria-disabled="true">
                <Navigation size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Directions link configurable in contactData.js</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section
        id="faq"
        className="section section-surface-ivory"
        aria-labelledby="faq-heading"
      >
        <div className="container faq-layout">
          <div className="section-header">
            <span className="eyebrow">Common Questions</span>
            <h2 id="faq-heading" className="section-heading">
              Frequently asked questions
            </h2>
            <p className="section-description">
              General guidance on preparing for your first consultation and what to
              expect when visiting the studio.
            </p>
          </div>

          <div className="faq-list">
            {contactFaqs.map(({ id, question, answer }) => {
              const isOpen = openFaqId === id
              const buttonId = `faq-button-${id}`
              const panelId = `faq-panel-${id}`

              return (
                <div
                  key={id}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`.trim()}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(id)}
                    >
                      <span className="faq-question">{question}</span>
                      <span className="faq-chevron" aria-hidden="true">
                        <ChevronDown size={20} strokeWidth={1.55} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-answer">{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Social Links */}
      <section className="social-section" aria-labelledby="social-heading">
        <div className="container social-inner">
          <div className="social-copy">
            <h2 id="social-heading" className="social-heading">
              Connect with KINETIQ
            </h2>
            <p className="social-note">
              Placeholder links for demonstration — not verified social accounts.
            </p>
          </div>

          <div className="social-links-row">
            {socialProfiles.map(({ id, label, handle, href }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label={`${label} placeholder link (${handle})`}
              >
                <SocialGlyph id={id} />
                <span>{label}</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final Appointment CTA */}
      <section className="contact-cta-section" aria-labelledby="contact-cta-heading">
        <div className="container contact-cta-inner">
          <div className="contact-cta-content">
            <span className="eyebrow">Ready When You Are</span>
            <h2 id="contact-cta-heading" className="contact-cta-title">
              Your next chapter starts with <em>movement.</em>
            </h2>
            <p className="contact-cta-description">
              Take the first step towards better movement and a more active
              lifestyle.
            </p>
          </div>

          <div className="contact-cta-actions">
            <a href="#contact-form" className="btn btn-sand">
              <span>Go to Enquiry Form</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
