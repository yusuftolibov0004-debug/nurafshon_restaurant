import './Testimonials.css'
import { testimonials } from '../data/testimonialsData'

export default function Testimonials() {
  return (
    <section id="reviews" className="testimonials">
      <div className="testimonials-inner">
        <div className="testimonials-head">
          <div className="testimonials-eyebrow">Mijozlar fikri</div>
          <h2>Mehmonlarimiz nima deydi</h2>
        </div>
        <div className="testimonials-track">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="testimonial-stars">{t.stars}</div>
              <p>"{t.text}"</p>
              <div className="testimonial-who">
                <div className="testimonial-avatar"></div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-meta">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}