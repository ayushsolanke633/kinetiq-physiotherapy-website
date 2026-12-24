import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExpertCard from '../components/ExpertCard.jsx'
import FacilityCard from '../components/FacilityCard.jsx'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import {
  missionVisionItems,
  patientCareCommitments,
  philosophyStages,
  whyChooseItems,
} from '../data/aboutData.js'
import {
  aboutMedia,
  facilitiesList,
  heroMedia,
  sampleExperts,
  servicesList,
} from '../data/homeData.js'
import '../styles/about.css'

const careSuiteMedia = facilitiesList.find((item) => item.id === 'manual-suites')

function About() {
  return (
    <div className="about-page">
      {/* 1. About Hero */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="container about-hero-grid">
          <div className="about-hero-content">
            <span className="eyebrow">About KINETIQ</span>
            <h1 id="about-hero-heading" className="about-hero-title">
              Care that <em>moves</em> you forward.
            </h1>
            <p className="about-hero-description">
              At KINETIQ, we believe better movement creates better possibilities.
              Our approach combines thoughtful assessment, personalized
              physiotherapy, and guided rehabilitation.
            </p>
            <div className="about-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Contact Us</span>
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a href="#our-story" className="text-link">
                <span>Read Our Story</span>
                <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
            <nav className="about-hero-jump-nav" aria-label="About page sections">
              <a href="#our-story" className="about-jump-link">
                Our Story
              </a>
              <a href="#philosophy" className="about-jump-link">
                Philosophy
              </a>
              <a href="#experts" className="about-jump-link">
                Our Team
              </a>
              <a href="#facilities" className="about-jump-link">
                Spaces
              </a>
            </nav>
          </div>

          <div className="about-hero-media">
            <div className="about-hero-frame-accent" aria-hidden="true" />
            <ImageWithFallback
              src={aboutMedia.src}
              alt={aboutMedia.alt}
              frameClassName="about-hero-image-frame"
              className="about-hero-image"
              loading="eager"
              fallbackLabel="KINETIQ Physiotherapy Studio"
            />
            <div className="about-hero-caption">
              <span>Dedicated Rehabilitation Environment</span>
              <span className="about-hero-caption-accent">Calm · Intentional</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
      <section
        id="our-story"
        className="section section-surface-white"
        aria-labelledby="story-heading"
      >
        <div className="container story-grid">
          <div className="story-media">
            <ImageWithFallback
              src={heroMedia.src}
              alt={heroMedia.alt}
              frameClassName="story-image-frame"
              className="story-image"
              fallbackLabel="Empty sunlit KINETIQ treatment studio"
            />
            <div className="story-caption">
              <span>Empty daylight treatment studio prepared for care</span>
              <span>KINETIQ Studio</span>
            </div>
          </div>

          <div className="story-content">
            <div className="section-header">
              <span className="eyebrow">Our Story</span>
              <h2 id="story-heading" className="section-heading">
                Built around unhurried care and purposeful movement.
              </h2>
            </div>
            <p className="story-pull-quote">
              When care slows down enough to look closely, recovery becomes clearer,
              steadier, and more sustainable.
            </p>
            <div className="story-paragraphs">
              <p>
                KINETIQ was conceived to bridge the gap between clinical
                physiotherapy and real-world movement—creating a studio where
                rehabilitation feels focused, respectful, and genuinely tailored to
                the person standing in front of us.
              </p>
              <p>
                Our focus spans orthopedic recovery, injury rehabilitation,
                post-surgical progression, and everyday movement health. Rather than
                treating isolated symptoms on a quick schedule, we look at how daily
                habits, load, and lifestyle connect to the way you move.
              </p>
              <p>
                Personalized treatment sits at the heart of every session. By
                pairing clear explanations with progressive, guided care, we help
                individuals build confidence in their bodies and move toward lasting
                everyday function.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission and Vision */}
      <section
        className="section section-surface-ivory"
        aria-labelledby="mission-vision-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Purpose &amp; Direction</span>
            <h2 id="mission-vision-heading" className="section-heading">
              Guided by clear principles in every session.
            </h2>
          </div>

          <div className="mv-grid">
            {missionVisionItems.map(({ id, variant, label, title, description, icon: Icon }) => (
              <article key={id} className={`mv-card mv-card-${variant}`}>
                <div className="mv-top">
                  <span className="mv-label">{label}</span>
                  <span className="mv-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mv-title">{title}</h3>
                <p className="mv-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Expertise (Editorial Index Layout) */}
      <section
        className="section section-surface-white"
        aria-labelledby="expertise-heading"
      >
        <div className="container expertise-layout">
          <div className="expertise-intro">
            <div className="section-header">
              <span className="eyebrow">Our Expertise</span>
              <h2 id="expertise-heading" className="section-heading">
                Areas of focused physiotherapy care.
              </h2>
              <p className="section-description">
                Whether recovering from surgery, managing persistent discomfort, or
                rebuilding movement control, every area of practice is shaped around
                individual goals and steady progression.
              </p>
            </div>
            <Link to="/contact" className="text-link">
              <span>Discuss Your Needs</span>
              <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="expertise-list">
            {servicesList.map(({ id, title, description, icon: Icon }, index) => (
              <article key={id} className="expertise-row">
                <span className="expertise-row-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="expertise-row-body">
                  <div className="expertise-row-heading">
                    <span className="expertise-row-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.55} />
                    </span>
                    <h3 className="expertise-row-title">{title}</h3>
                  </div>
                  <p className="expertise-row-description">{description}</p>
                </div>
                <Link
                  to="/contact"
                  className="expertise-row-link"
                  aria-label={`Enquire about ${title}`}
                >
                  <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Treatment Philosophy */}
      <section
        id="philosophy"
        className="section section-surface-forest"
        aria-labelledby="philosophy-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Treatment Philosophy</span>
              <h2 id="philosophy-heading" className="section-heading">
                Four intentional stages guiding recovery.
              </h2>
            </div>
            <p className="section-description">
              A calm, structured rhythm keeps treatment transparent—ensuring each
              stage builds clearly upon the one before it.
            </p>
          </div>

          <ol className="philosophy-timeline">
            {philosophyStages.map(({ number, title, subtitle, description }) => (
              <li key={number} className="philosophy-stage">
                <span className="philosophy-stage-number" aria-hidden="true">
                  {number}
                </span>
                <span className="philosophy-stage-subtitle">{subtitle}</span>
                <h3 className="philosophy-stage-title">{title}</h3>
                <p className="philosophy-stage-description">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Meet Our Experts (Reused Sample Profiles) */}
      <section
        id="experts"
        className="section section-surface-white"
        aria-labelledby="about-experts-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Meet Our Experts</span>
              <h2 id="about-experts-heading" className="section-heading">
                The specialists behind our studio approach.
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

      {/* 7. Why Choose KINETIQ */}
      <section
        className="section section-surface-ivory"
        aria-labelledby="why-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Why Choose KINETIQ</span>
              <h2 id="why-heading" className="section-heading">
                Quiet clarity in how rehabilitation is delivered.
              </h2>
            </div>
            <p className="section-description">
              We focus on fundamentals done well—attentive care, practical goals,
              and an environment that supports steady progress.
            </p>
          </div>

          <div className="why-grid">
            {whyChooseItems.map(({ id, title, description, icon: Icon }) => (
              <article key={id} className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className="why-title">{title}</h3>
                <p className="why-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Facilities and Infrastructure */}
      <section
        id="facilities"
        className="section section-surface-white"
        aria-labelledby="about-facilities-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <span className="eyebrow">Facilities &amp; Infrastructure</span>
              <h2 id="about-facilities-heading" className="section-heading">
                Spaces designed for unhurried rehabilitation.
              </h2>
            </div>
            <p className="section-description">
              Three complementary environments allow each stage of care—assessment,
              hands-on therapy, and progressive strength—to feel natural and focused.
            </p>
          </div>

          <div className="facilities-grid">
            {facilitiesList.map((facility) => (
              <FacilityCard key={facility.id} {...facility} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Patient Care Approach */}
      <section
        className="section section-surface-ivory"
        aria-labelledby="patient-care-heading"
      >
        <div className="container care-grid">
          <div className="care-intro">
            <div className="section-header">
              <span className="eyebrow">Patient Care Approach</span>
              <h2 id="patient-care-heading" className="section-heading">
                Supporting you thoughtfully at every step.
              </h2>
              <p className="section-description">
                Rehabilitation works best as a partnership. From your very first
                conversation to ongoing progress reviews, our priority is making
                every stage understandable and encouraging.
              </p>
            </div>
            {careSuiteMedia && (
              <ImageWithFallback
                src={careSuiteMedia.image}
                alt={careSuiteMedia.imageAlt}
                frameClassName="care-image-frame"
                fallbackLabel="Quiet KINETIQ consultation suite"
              />
            )}
          </div>

          <ul className="care-list">
            {patientCareCommitments.map(({ id, title, description, icon: Icon }) => (
              <li key={id} className="care-item">
                <span className="care-item-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.55} />
                </span>
                <div className="care-item-content">
                  <h3 className="care-item-title">{title}</h3>
                  <p className="care-item-description">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Closing CTA */}
      <section className="about-cta-section" aria-labelledby="about-cta-heading">
        <div className="container about-cta-inner">
          <div className="about-cta-content">
            <span className="eyebrow">Begin Your Journey</span>
            <h2 id="about-cta-heading" className="about-cta-title">
              Your journey towards <em>better movement</em> starts here.
            </h2>
            <p className="about-cta-description">
              Connect with KINETIQ to arrange an initial consultation, ask questions
              about our approach, and take a steady first step forward.
            </p>
          </div>

          <div className="about-cta-actions">
            <Link to="/contact" className="btn btn-sand">
              <span>Book an Appointment</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <span className="about-cta-note">
              Initial consultations scheduled by appointment (sample note)
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
