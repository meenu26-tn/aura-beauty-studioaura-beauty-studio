export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">Luxury Bridal &amp; Beauty Studio</span>
          <h1>
            Timeless Glamour, <em>Crafted</em> for Your Glow
          </h1>
          <p className="hero-subtitle">
            Bespoke bridal makeup, editorial styling, and advanced skincare
            treatments designed to celebrate your natural beauty.
          </p>
          <div className="hero-cta">
            <a href="#services" className="btn btn-primary btn-lg">
              Explore Services
            </a>
            <a href="#booking" className="btn btn-outline btn-lg">
              View Selection
            </a>
          </div>
        </div>

        <div className="hero-card">
          <span className="hero-badge">HD &amp; Airbrush</span>
          <p className="hero-quote">
            “Radiance begins with healthy skin and effortless artistry.”
          </p>
          <span className="hero-author">— Aura Beauty Studio</span>
        </div>
      </div>
    </section>
  );
}
