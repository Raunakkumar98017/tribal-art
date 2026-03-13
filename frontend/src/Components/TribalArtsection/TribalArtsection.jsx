import React from 'react';
import './TribalArtsection.css';
import { Link } from 'react-router-dom';

const TribalArtsection = () => {
  return (
    <section className="explore-section">
      <div className="explore-inner">
        <span className="explore-tag">✦ Cultural Heritage</span>
        <h2 className="explore-title">
          Explore <span>Tribal Arts</span><br />Across India
        </h2>
        <div className="explore-divider"></div>
        <p className="explore-description">
          Dive into the rich and diverse world of tribal art from various regions of India. 
          Each piece narrates a story of tradition, culture, and heritage — crafted with 
          intricate details and vibrant colors by indigenous artisans.
        </p>
        <Link to="/Art of India" className="explore-btn">Discover Art of India</Link>

        <div className="explore-states">
          <span className="explore-state-chip">Bihar · Madhubani</span>
          <span className="explore-state-chip">Himachal Pradesh · Kangra</span>
          <span className="explore-state-chip">J&K · Basholi</span>
          <span className="explore-state-chip">Uttarakhand · Aipan</span>
        </div>
      </div>
    </section>
  );
}

export default TribalArtsection;
