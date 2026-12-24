function SectionHeader({ eyebrow, title, description, headingId, className = '' }) {
  return (
    <div className={`section-header ${className}`.trim()}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={headingId} className="section-heading">
        {title}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export default SectionHeader
