import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <span className="header-tag">✦ Preserving Heritage Since Ages</span>
        <h1>
          Discover the Soul of<br />
          <span>India's Tribal Art</span>
        </h1>
        <p>
          Explore centuries-old traditions through authentic handcrafted artworks,
          directly from the heartlands of India's indigenous artisan communities.
        </p>
        <div className="header-actions">
          <Link to="/Art of India" className="btn-primary">Explore Art of India</Link>
          <Link to="/Shop" className="btn-secondary">Visit Shop</Link>
        </div>
      </div>

      <div className="header-stats">
        <div className="stat">
          <span className="stat-number">4+</span>
          <span className="stat-label">States Featured</span>
        </div>
        <div className="stat">
          <span className="stat-number">500+</span>
          <span className="stat-label">Art Pieces</span>
        </div>
        <div className="stat">
          <span className="stat-number">100+</span>
          <span className="stat-label">Artisans</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
