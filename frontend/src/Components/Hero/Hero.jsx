import React from 'react';
import './Hero.css';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">🎨 Authentic Handcrafted Art</span>
        <h2>
          Explore <span>Authentic</span><br />Tribal Art & Crafts
        </h2>
        <p>
          Journey through the vibrant traditions of India's indigenous artisans —
          where every brushstroke tells a story of culture, identity, and heritage.
        </p>
        <div className="hero-buttons">
          <Link to="/Art of India" className="hero-btn-primary">Art of India</Link>
          <Link to="/Shop" className="hero-btn-outline">Shop Collections</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
