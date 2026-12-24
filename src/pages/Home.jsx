import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExpertCard from '../components/ExpertCard.jsx'
import FacilityCard from '../components/FacilityCard.jsx'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import ServiceItem from '../components/ServiceItem.jsx'
import TestimonialItem from '../components/TestimonialItem.jsx'
import {
  aboutMedia,
  approachSteps,
  facilitiesList,
  heroMedia,
  sampleExperts,
  sampleTestimonials,
  servicesList,
  trustItems,
} from '../data/homeData.js'
import '../styles/home.css'

function Home() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Physiotherapy &amp; Movement Studio</span>
            <h1 id="hero-heading" className="hero-title">
              Move better. Feel <em>stronger.</em> Live fully.
            </h1>
            <p className="hero-description">
              Thoughtful, one-on-one physiotherapy and rehabilitation crafted around
              the way your body actually moves. From injury recovery to everyday
              mobility, we guide you forward with calm precision.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Book an Appointment</span>
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a href="#services" className="btn btn-secondary">
                Explore Our Services
              </a>
            </div>
            <div className="hero-meta-note" aria-label="Studio approach highlights">
              <div className="hero-meta-item">
                <span className="hero-meta-label">Session Format</span>
                <span className="hero-meta-value">Dedicated 1-on-1 Care</span>
              </div>
              <span className="hero-meta-divider" aria-hidden="true" />
              <div className="hero-meta-item">
                <span className="hero-meta-label">Practice Focus</span>
                <span className="hero-meta-value">Active Rehabilitation</span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-backdrop" aria-hidden="true" />
            <ImageWithFallback
              src={heroMedia.src}
              alt={heroMedia.alt}
              frameClassName="hero-image-frame"
              className="hero-image"
              loading="eager"
              fallbackLabel="KINETIQ Physiotherapy Studio"
            />
            <div className="hero-caption">
              <span>Treatment &amp; Movement Studio</span>
              <span className="hero-caption-accent">Studio 01 · Natural Light</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Section */}
      <section className="trust-section" aria-label="Why choose KINETIQ">
        <div className="container">
          <div className="trust-grid">
            {trustItems.map(({ id, title, description, icon: Icon }) => (
              <div key={id} className="trust-item">
                <span className="trust-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.45} />
                </span>
                <h2 className="trust-title">{title}</h2>
                <p className="trust-description">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Introduction */}
      <section className="section section-surface-ivory" aria-labelledby="about-heading">
        <div className="container about-grid">
          <div className="about-media">
            <ImageWithFallback
              src={aboutMedia.src}
              alt={aboutMedia.alt}
              frameClassName="about-image-frame"
              fallbackLabel="KINETIQ Treatment Studio"
            />
            <div className="about-media-caption">
              <span>Restorative clinical space designed for calm focus</span>
              <span>KINETIQ Studio</span>
            </div>
          </div>

          <div className="about-content">
            <SectionHeader
              eyebrow="About KINETIQ"
              headingId="about-heading"
              title="Rehabilitation built around listening first."
            />
            <p className="about-pull">
              Good recovery never feels rushed. It begins with understanding your
              movement, your routine, and what you want to return to.
            </p>
            <div className="about-body">
              <p>
                KINETIQ is a specialist physiotherapy and movement studio bringing
                together clinical assessment, hands-on therapy, and guided strength
                training inside a quiet, welcoming environment.
              </p>
              <p>
                Rather than offering standardized exercise sheets, every care plan
                evolves alongside your progress—helping you build durable strength,
                reduce discomfort, and move with lasting confidence.
              </p>
            </div>
            <Link to="/about" className="text-link">
              <span>Discover Our Philosophy</span>
              <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section
        id="services"
        className="section section-surface-white"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Our Services</span>
              <h2 id="services-heading" className="section-heading">
                Focused disciplines for every stage of movement.
              </h2>
            </div>
            <p className="section-description">
              Each service integrates thorough assessment with practical, active
              rehabilitation tailored to your body and daily demands.
            </p>
          </div>

          <div className="services-grid">
            {servicesList.map((service, index) => (
              <ServiceItem key={service.id} index={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Treatment Approach */}
      <section
        className="section section-surface-forest"
        aria-labelledby="approach-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Treatment Approach</span>
              <h2 id="approach-heading" className="section-heading">
                A clear, steady process from first visit to lasting strength.
              </h2>
            </div>
            <p className="section-description">
              Four structured stages ensure you always understand why you are doing
              an exercise and how your recovery is progressing.
            </p>
          </div>

          <ol className="approach-timeline">
            {approachSteps.map(({ number, title, description }) => (
              <li key={number} className="approach-step">
                <span className="approach-step-number" aria-hidden="true">
                  {number}
                </span>
                <h3 className="approach-step-title">{title}</h3>
                <p className="approach-step-description">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Experts Section (Sample Profiles) */}
      <section className="section section-surface-white" aria-labelledby="experts-heading">
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Our Team</span>
              <h2 id="experts-heading" className="section-heading">
                Meet the specialists guiding every session.
              </h2>
            </div>
            <p className="disclaimer-note">
              Sample profiles for demonstration purposes — not verified clinic staff.
            </p>
          </div>

          <div className="experts-grid">
            {sampleExperts.map((expert) => (
              <ExpertCard key={expert.id} {...expert} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section (Sample Placeholders) */}
      <section
        className="section section-surface-ivory"
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Patient Perspectives</span>
              <h2 id="testimonials-heading" className="section-heading">
                Stories of steady, supported recovery.
              </h2>
            </div>
            <p className="disclaimer-note">
              Illustrative testimonial placeholders — not verified patient reviews.
            </p>
          </div>

          <div className="testimonials-grid">
            {sampleTestimonials.map((item, index) => (
              <TestimonialItem key={item.id} index={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Facilities Section */}
      <section
        className="section section-surface-white"
        aria-labelledby="facilities-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Studio Spaces</span>
              <h2 id="facilities-heading" className="section-heading">
                Calm architecture designed for focused movement.
              </h2>
            </div>
            <p className="section-description">
              Every corner balances clinical utility with natural light, tactile
              materials, and quiet privacy so you can concentrate fully on recovery.
            </p>
          </div>

          <div className="facilities-grid">
            {facilitiesList.map((facility) => (
              <FacilityCard key={facility.id} {...facility} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Appointment CTA */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container cta-inner">
          <div className="cta-content">
            <span className="eyebrow">Begin Your Recovery</span>
            <h2 id="cta-heading" className="cta-title">
              Ready to move with <em>more ease</em> and confidence?
            </h2>
            <p className="cta-description">
              Schedule an initial assessment to discuss your goals, explore how
              physiotherapy can support you, and build a clear plan forward.
            </p>
          </div>

          <div className="cta-action-group">
            <Link to="/contact" className="btn btn-sand">
              <span>Book an Appointment</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <span className="cta-meta">
              Response within 1 business day (sample note)
            </span>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
