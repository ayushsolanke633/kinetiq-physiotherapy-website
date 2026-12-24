import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function ServiceItem({ index, title, description, icon: Icon }) {
  const formattedIndex = String(index + 1).padStart(2, '0')

  return (
    <article className="service-item">
      <div className="service-item-top">
        <span className="service-icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.5} />
        </span>
        <span className="service-number" aria-hidden="true">
          {formattedIndex}
        </span>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <Link to="/contact" className="service-link" aria-label={`Enquire about ${title}`}>
        <span>Enquire</span>
        <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
      </Link>
    </article>
  )
}

export default ServiceItem
