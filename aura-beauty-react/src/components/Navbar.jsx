import { useState } from 'react';

export default function Navbar({ selectedCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">A</span>
          <span className="brand-text">
            Aura <em>Beauty</em>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="#booking" onClick={() => setMenuOpen(false)}>Book</a>
        </nav>

        <div className="nav-actions">
          <a href="#booking" className="btn btn-primary btn-sm">
            Selected ({selectedCount})
          </a>
          <button
            className="mobile-toggle"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
