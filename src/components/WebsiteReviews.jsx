import { useEffect, useRef, useState } from 'react';
import ReviewStars from './ReviewStars.jsx';
import CarrierTestimonials, { previewCarrierTestimonials } from './CarrierTestimonials.jsx';
import './website-reviews.css';

const liveSite = typeof window !== 'undefined' && ['www.smartexpedite.com', 'smartexpedite.com'].includes(window.location.hostname);
const endpoint = liveSite ? 'https://smartexpedite.app/website-api/reviews' : '/website-api/reviews';

export default function WebsiteReviews() {
  const [page, setPage] = useState(1);
  const [feed, setFeed] = useState(null);
  const [readError, setReadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [stars, setStars] = useState(0);
  const key = useRef(null);
  const submitting = useRef(false);
  const trigger = useRef(null);

  useEffect(() => {
    const abort = new AbortController();
    setFeed(null);
    setReadError(false);
    (async () => {
      const response = await fetch(endpoint + '?page=' + page, { signal: abort.signal, credentials: 'omit' });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!abort.signal.aborted) setFeed(result);
    })().catch(() => { if (!abort.signal.aborted) setReadError(true); });
    return () => abort.abort();
  }, [page, attempt]);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const submission = {
        role: data.get('role'), stars: Number(data.get('stars')), comment: data.get('comment'),
        contact_email: data.get('email'), consent: data.has('consent'),
      };
      const signature = JSON.stringify(submission);
      if (key.current?.signature !== signature) key.current = { signature, id: crypto.randomUUID() };
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...submission, submission_key: key.current.id }),
      });
      const result = await response.json();
      if (!response.ok || result.accepted !== true) throw new Error(result.error || 'Please try submitting again.');
      setNotice('Thanks. Your review is pending moderation.');
      form.reset();
      setOpen(false);
      setStars(0);
      key.current = null;
      trigger.current?.focus({ preventScroll: true });
    } catch (err) {
      setError(err instanceof TypeError || err instanceof SyntaxError ? 'Unable to reach the review service. Please try again.' : err.message);
    } finally {
      setBusy(false);
      submitting.current = false;
    }
  }

  return <section id="reviews" className="section sx-scan sx-reviews" aria-labelledby="website-reviews-heading">
    <div className="container"><div className="card-glass sx-reviews-card">
      <div className="sx-reviews-head"><div><h2 id="website-reviews-heading">Reviews</h2>
        {feed?.count > 0 && <p><strong>{Number(feed.average).toFixed(1)} out of 5</strong> · {feed.count} published {feed.count === 1 ? 'review' : 'reviews'}</p>}
      </div>{!readError && <button type="button" className="btn btn-primary" ref={trigger} aria-expanded={open} aria-controls="website-review-form"
        aria-disabled={busy} onClick={() => { if (busy) return; setOpen(!open); setNotice(''); setError(''); }}>Leave a Review</button>}</div>
      {readError ? <p>Reviews are temporarily unavailable. To share your experience, email <a href="mailto:support@smartexpedite.com">support@smartexpedite.com</a>. <button type="button" className="sx-text-link" onClick={() => setAttempt(attempt + 1)}>Retry</button></p>
        : !feed ? <p aria-live="polite">Loading reviews…</p> : feed.count === 0 ? <p>No published star ratings yet.</p> : <>
          <ul className="sx-reviews-list">{feed.reviews.map((review, index) =>
            <li key={index}><strong>{review.role === 'shipper' ? 'Shipper' : 'Carrier'}</strong> · <ReviewStars rating={review.stars} />
              {review.comment && <p>{review.comment}</p>}</li>)}</ul>
          {(page > 1 || feed.next) && <nav className="btn-group" aria-label="Review pages">
            {page > 1 && <button type="button" onClick={() => setPage(page - 1)}>Previous reviews</button>}
            {feed.next && <button type="button" onClick={() => setPage(feed.next)}>Next reviews</button>}
          </nav>}</>}
      <p role="status" className="sx-review-notice">{notice}</p>
      <form id="website-review-form" hidden={!open || readError} onSubmit={submit}>
        <fieldset disabled={busy} className="sx-review-fields"><legend>Share your experience</legend>
          <label>Your role<select name="role" required defaultValue=""><option value="" disabled>Choose your role</option><option value="shipper">Shipper</option><option value="carrier">Carrier</option></select></label>
          <fieldset className="sx-review-rating"><legend>Your rating</legend>
            <div>{[1, 2, 3, 4, 5].map(n => <label key={n} className={stars >= n ? 'filled' : ''}>
              <input type="radio" name="stars" value={n} checked={stars === n} required onChange={() => setStars(n)} aria-label={n + (n === 1 ? ' star' : ' stars')} />
              <span aria-hidden="true">{stars >= n ? '★' : '☆'}</span></label>)}</div></fieldset>
          <label>Your review (optional)<textarea name="comment" maxLength={2000} rows={3} placeholder="What was your experience?" /></label>
          <label>Email for verification <input type="email" name="email" autoComplete="email" maxLength={254} required aria-describedby="review-email-note" /></label>
          <small id="review-email-note">Only moderators can see your email. Leave names, shipment IDs and contact details out of your review.</small>
          <label className="sx-review-consent"><input type="checkbox" name="consent" required />I’m sharing my own experience and agree that my role, star rating and written review may appear publicly after moderation.</label>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary">{busy ? 'Submitting…' : 'Submit review'}</button>
        </fieldset>
      </form>
      {previewCarrierTestimonials && <CarrierTestimonials />}
    </div></div>
  </section>;
}
