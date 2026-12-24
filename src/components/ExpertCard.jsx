import ImageWithFallback from './ImageWithFallback.jsx'

function ExpertCard({ name, role, bio, image, imageAlt }) {
  return (
    <article className="expert-card">
      <div className="expert-media">
        <ImageWithFallback
          src={image}
          alt={imageAlt}
          frameClassName="expert-photo-frame"
          className="expert-photo"
          fallbackLabel={`${role} visual placeholder`}
        />
        <span className="expert-badge">Sample Profile</span>
      </div>
      <div className="expert-body">
        <p className="expert-role">{role}</p>
        <h3 className="expert-name">{name}</h3>
        <p className="expert-bio">{bio}</p>
      </div>
    </article>
  )
}

export default ExpertCard
