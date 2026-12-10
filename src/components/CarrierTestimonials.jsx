import ReviewStars from './ReviewStars.jsx';

// The two selected excerpts can be reviewed on localhost while contributor
// authenticity and republication records are outstanding.
export const previewCarrierTestimonials = import.meta.env.DEV && typeof window !== 'undefined'
  && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

export default function CarrierTestimonials() {
  return <section id="carrier-testimonials" className="sx-review-testimonials" aria-labelledby="carrier-testimonials-title">
    <p className="section-label">Local preview</p>
    <h3 id="carrier-testimonials-title">Carrier Testimonials</h3>
    <div className="grid md-grid-2 gap-5">
      {[
        ['Maria Rodriguez', 'The dispatch team is always helpful when I need them.'],
        ['Robert Bautista', 'No more guessing, no more feeling shorted.'],
      ].map(([name, quote]) => <figure key={name} className="testimonial-card">
        <ReviewStars />
        <blockquote className="testimonial-quote" cite="https://smartexpedite.com/carriers">“{quote}”</blockquote>
        <figcaption className="testimonial-name">{name}</figcaption>
      </figure>)}
    </div>
  </section>;
}
