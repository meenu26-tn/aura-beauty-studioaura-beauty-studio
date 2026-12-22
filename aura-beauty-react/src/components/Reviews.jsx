export default function Reviews({ reviews }) {
  return (
    <section className="section section-alt" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Testimonials</span>
          <h2>Loved by Our Clients</h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review-card" key={r.id}>
              <div className="stars">{r.rating}</div>
              <p>“{r.comment}”</p>
              <strong>{r.name}</strong>
              <small>{r.role}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
