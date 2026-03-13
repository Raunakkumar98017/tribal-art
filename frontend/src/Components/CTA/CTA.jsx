import React from "react";
import "./CTA.css";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-inner">
        <span className="cta-tag">✦ Make a Difference</span>
        <h2>Support <span>Tribal Art</span> & Crafts</h2>
        <p>
          Every purchase you make directly empowers indigenous artisans and helps
          preserve centuries-old traditions for future generations.
        </p>
        <div className="cta-buttons">
          <Link to="/Shop" className="cta-btn-primary">Shop Now</Link>
          <Link to="/About" className="cta-btn-outline">Our Mission</Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
