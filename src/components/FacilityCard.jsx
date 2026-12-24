import ImageWithFallback from './ImageWithFallback.jsx'

function FacilityCard({ title, description, image, imageAlt, featured = false }) {
  return (
    <article
      className={`facility-card ${featured ? 'facility-card-featured' : ''}`.trim()}
    >
      <ImageWithFallback
        src={image}
        alt={imageAlt}
        frameClassName="facility-image-frame"
        className="facility-image"
        fallbackLabel={title}
      />
      <div className="facility-body">
        <h3 className="facility-title">{title}</h3>
        <p className="facility-description">{description}</p>
      </div>
    </article>
  )
}

export default FacilityCard
