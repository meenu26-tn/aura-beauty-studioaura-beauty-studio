export default function ServiceCard({ item, onAdd }) {
  return (
    <article className="service-card">
      <div className="card-banner" style={{ background: item.accent }}>
        <span className="card-tag">{item.category}</span>
        <span className="card-duration">{item.duration}</span>
      </div>
      <div className="card-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="card-footer">
          <strong className="price">₹{item.price.toLocaleString('en-IN')}</strong>
          <button className="btn btn-primary btn-sm" onClick={() => onAdd(item)}>
            + Select
          </button>
        </div>
      </div>
    </article>
  );
}
