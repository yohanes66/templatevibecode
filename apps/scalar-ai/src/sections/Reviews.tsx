import { reviews } from '../data/content'
import { delay } from '../lib/motion'

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <h2 data-reveal>What changed for our customers</h2>
        <div className="review-grid">
          {reviews.map((review, i) => (
            <figure className="review-card" data-reveal style={delay(i * 0.08)} key={review.name}>
              <img className="company-logo" src={`/logos/${review.logo}.svg`} alt={review.company} loading="lazy" />
              <blockquote>{review.quote}</blockquote>
              <figcaption className="reviewer">
                <img className="reviewer-avatar" src={`/images/avatar-${review.avatar}.png`} width="48" height="48" alt="" loading="lazy" />
                <span>
                  <strong>{review.name}<img src="/icons/verified.svg" width="16" height="16" alt="Verified" /></strong>
                  <small>{review.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
