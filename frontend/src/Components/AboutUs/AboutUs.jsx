import React from 'react';
import './AboutUs.css';
import { Link } from 'react-router-dom';
import aboutImage from '../Assets/about_img.jpg';

const values = [
  { icon: '🎨', title: 'Authenticity', desc: 'Every artwork is 100% handcrafted by indigenous artists using traditional methods passed through generations.' },
  { icon: '🤝', title: 'Fair Trade', desc: 'We ensure artisans receive fair compensation and recognition for their extraordinary skill and creativity.' },
  { icon: '🌿', title: 'Sustainability', desc: 'Using natural dyes, eco-friendly materials, and traditional techniques that honor the Earth.' },
  { icon: '📚', title: 'Education', desc: 'We document and share the stories, history, and techniques behind each art form for cultural preservation.' },
];

const stats = [
  { num: '4+', label: 'States Featured' },
  { num: '500+', label: 'Art Pieces' },
  { num: '100+', label: 'Artisans' },
  { num: '10+', label: 'Art Traditions' },
];

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <div className="about-hero-inner">
          <span className="about-hero-tag">✦ Our Story</span>
          <h1>About <span>Tribal Art</span></h1>
          <div className="about-hero-divider"></div>
          <p>
            We are a platform born from a deep love for India's indigenous artisan communities —
            dedicated to preserving their rich cultural heritage and bringing their masterpieces to the world.
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="about-stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="about-stat-item">
            <span className="about-stat-num">{s.num}</span>
            <span className="about-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Mission Section */}
      <div className="about-mission">
        <div className="mission-text">
          <span className="section-tag">✦ Our Mission</span>
          <h2>Preserving <span>Heritage</span>,<br />Empowering Artisans</h2>
          <div className="section-gold-line"></div>
          <p>
            Tribal Art & Crafts was founded with a singular vision — to create a bridge between 
            India's most gifted indigenous artisans and art lovers across the globe. We believe 
            that every handcrafted piece carries the soul of its maker and the wisdom of centuries.
          </p>
          <p>
            Our curated marketplace ensures that authentic art from regions like Bihar, Himachal Pradesh, 
            Jammu & Kashmir, and Uttarakhand finds homes worldwide, while artisans receive the recognition 
            and fair compensation they truly deserve.
          </p>
          <p>
            Beyond commerce, we are dedicated to documentation and education — sharing the stories 
            behind each tradition so these art forms thrive for generations to come.
          </p>
        </div>

        <div className="mission-image">
          <img src={aboutImage} alt="Tribal Artisan at Work" loading="lazy" />
          <div className="mission-image-badge">
            <strong>100+</strong>
            <span>Artisans Supported</span>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="about-values">
        <div className="about-values-inner">
          <h2>What We <span>Stand For</span></h2>
          <div className="values-divider"></div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <div className="about-cta-inner">
          <h2>Ready to <span>Explore?</span></h2>
          <p>
            Discover the rich tapestry of India's tribal art traditions, or shop authentic 
            handcrafted pieces directly from the artisans who create them.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/Art of India" className="about-cta-btn">Art of India</Link>
            <Link to="/Shop" className="about-cta-btn" style={{ background: 'transparent', border: '1.5px solid rgba(249,244,237,0.4)', color: '#F9F4ED' }}>Shop Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
