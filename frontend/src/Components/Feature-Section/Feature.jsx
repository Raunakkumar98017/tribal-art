import React from 'react';
import './Feature.css';
import art1 from "../Assets/art1.jpg";
import art2 from "../Assets/art2.jpg";
import art3 from "../Assets/art3.jpg";
import art4 from "../Assets/art4.jpg";

const artworks = [
  { img: art1, title: "Gond Masterpiece", region: "Madhya Pradesh" },
  { img: art2, title: "Warli Village Life", region: "Maharashtra" },
  { img: art3, title: "Pattachitra Tales", region: "Odisha" },
  { img: art4, title: "Madhubani Bloom", region: "Bihar" },
];

const Feature = () => {
  return (
    <div className="feature-section">
      <div className="feature-header">
        <span className="feature-tag">✦ Our Collection</span>
        <h2 className="gallery-title">Featured <span>Collections</span></h2>
        <div className="gallery-divider"></div>
        <p className="gallery-subtitle">
          Handpicked artworks from master artisans across the length and breadth of India.
        </p>
      </div>

      <div className="art-grid">
        {artworks.map((art, index) => (
          <div className="art-item" key={index}>
            <img src={art.img} alt={art.title} loading="lazy" />
            <div className="art-item-overlay">
              <span>{art.region}</span>
              <p>{art.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
