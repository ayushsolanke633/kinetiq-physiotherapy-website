# KINETIQ — Physiotherapy & Movement Studio

A responsive frontend website for a fictional physiotherapy and rehabilitation studio, developed using React.js and Vite.

## Features

- **Responsive homepage** — Editorial hero, trust indicators, studio introduction, six physiotherapy services, four-stage treatment approach, sample expert profiles, sample testimonial placeholders, facilities gallery, and appointment CTA.
- **About Us page** — Studio story, mission and vision, specializations index, rehabilitation philosophy timeline, sample team profiles, care principles, facilities showcase, and patient care commitments.
- **Contact Us page** — Breadcrumb hero, configurable studio contact placeholders, frontend-validated enquiry form, studio location section, accessible FAQ accordion, and placeholder social links.
- **React Router navigation** — Client-side routing across `/`, `/about`, and `/contact` with hash-link scrolling, scroll restoration, active link indicators, and fallback routing.
- **Contact form validation** — Live error clearing and accessible validation for full name, email format, 10-digit Indian mobile number (with optional `+91` and spaces), enquiry type, optional preferred date, and message length, with a local demonstration confirmation and form reset.
- **Interactive FAQ accordion** — Accessible expand/collapse controls powered by React state and ARIA attributes.
- **Reusable React components** — Shared `Navbar`, `Footer`, `MainLayout`, `SectionHeader`, `ServiceItem`, `ExpertCard`, `TestimonialItem`, `FacilityCard`, and `ImageWithFallback`.
- **Responsive mobile navigation** — Sticky header with an accessible mobile menu drawer supporting `Escape` key dismissal and automatic close on navigation.
- **Human-free visual assets** — Cohesive editorial photography bundled locally in `src/assets/` depicting only empty studio interiors, reception spaces, and rehabilitation equipment.

## Technologies

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router DOM
- Lucide React

## Project Structure

```text
physio-care-website/
├── public/
├── src/
│   ├── assets/        # Locally bundled human-free studio & equipment photography
│   ├── components/    # Reusable UI components (Navbar, Footer, cards, helpers)
│   ├── data/          # Page data and configurable contact placeholders
│   ├── layouts/       # Shared MainLayout wrapper
│   ├── pages/         # Home, About, and Contact route pages
│   ├── styles/        # Global tokens and page-specific stylesheets
│   ├── App.jsx        # Route definitions
│   └── main.jsx       # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

## Installation Instructions

```bash
git clone YOUR_REPOSITORY_URL
cd physio-care-website
npm install
npm run dev
```

## Build Commands

```bash
npm run lint
npm run build
```

## Important Note

**KINETIQ — Physiotherapy & Movement Studio** is a fictional demonstration clinic created as a frontend developer internship assessment project. All contact details (`[Clinic Phone Number]`, `[Clinic Email Address]`, `[Complete Studio Address]`, `[Clinic Working Hours]`), social media links, sample physiotherapist profiles, and testimonial placeholders are sample content and must be replaced with verified information before real-world use. The contact form runs client-side validation only and does not transmit or store submitted data.
