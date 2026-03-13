import React from "react";
import { Link } from "react-router-dom";
import "./AboutSection.css";
import aboutImage from "../Assets/about_img.jpg";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Side - Text Content */}
        <div className="about-text">
          <span className="about-tag">✦ Who We Are</span>
          <h2>About <span>Us</span></h2>
          <div className="about-divider"></div>
          <p>
            Welcome to Tribal Art & Crafts — a platform dedicated to preserving and promoting 
            the rich cultural heritage of India's indigenous artisans. We bridge the gap between 
            skilled craftspeople and global audiences.
          </p>
          <p>
            Our mission is to create a sustainable marketplace where authentic art finds homes 
            around the world, ensuring artisans receive fair recognition and compensation.
          </p>

          <div className="about-features">
            <div className="about-feature-item">
              <div className="about-feature-icon">🎨</div>
              <div>
                <h4>Authentic Art</h4>
                <p>100% handcrafted originals</p>
              </div>
            </div>
            <div className="about-feature-item">
              <div className="about-feature-icon">🤝</div>
              <div>
                <h4>Fair Trade</h4>
                <p>Direct artisan support</p>
              </div>
            </div>
            <div className="about-feature-item">
              <div className="about-feature-icon">🌿</div>
              <div>
                <h4>Sustainable</h4>
                <p>Eco-friendly practices</p>
              </div>
            </div>
            <div className="about-feature-item">
              <div className="about-feature-icon">🏆</div>
              <div>
                <h4>Heritage</h4>
                <p>Centuries-old traditions</p>
              </div>
            </div>
          </div>

          <Link to="/About" className="learn-more-btn">Learn More About Us</Link>
        </div>

        {/* Right Side - Image */}
        <div className="about-image">
          <img src={aboutImage} alt="Tribal Artisan at Work" loading="lazy" />
          <div className="about-image-badge">
            <span className="badge-number">100+</span>
            <span className="badge-label">Artisans Supported</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
