import ServiceCard from './ServiceCard.jsx';

export default function ServiceList({
  services,
  categories,
  activeCategory,
  onSelectCategory,
  onAddItem
}) {
  // filter() — keeps only items matching the active category (Slide 11)
  const visible =
    activeCategory === 'All'
      ? services
      : services.filter((item) => item.category === activeCategory);

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Menu</span>
          <h2>Signature Beauty &amp; Makeup Services</h2>
          <p>Filter by category and add services to your booking list.</p>
        </div>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* map() with key={item.id} — stamps out reusable ServiceCard (Slide 11) */}
        <div className="services-grid">
          {visible.map((item) => (
            <ServiceCard key={item.id} item={item} onAdd={onAddItem} />
          ))}
        </div>
      </div>
    </section>
  );
}
