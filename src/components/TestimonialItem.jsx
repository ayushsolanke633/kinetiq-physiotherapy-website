function TestimonialItem({ quote, author, context, index }) {
  const formattedIndex = String(index + 1).padStart(2, '0')

  return (
    <figure className="testimonial-item">
      <div className="testimonial-meta-top">
        <span className="testimonial-index" aria-hidden="true">
          {formattedIndex}
        </span>
        <span className="testimonial-sample-label">Sample Testimonial</span>
      </div>
      <blockquote className="testimonial-quote">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="testimonial-caption">
        <span className="testimonial-author">{author}</span>
        <span className="testimonial-context">{context}</span>
      </figcaption>
    </figure>
  )
}

export default TestimonialItem
