export default function ReviewStars({ rating }) {
  const filled = rating ?? 0;
  return <span className="sx-review-score">
    <span aria-hidden="true">{'★'.repeat(filled)}{'☆'.repeat(5 - filled)}</span>
    <span>{rating == null ? 'Unrated' : `${rating} of 5 stars`}</span>
  </span>;
}
