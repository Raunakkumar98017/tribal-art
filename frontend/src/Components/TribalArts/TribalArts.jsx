import React, { useState, useEffect } from 'react';
import './TribalArts.css';
import { Link } from 'react-router-dom';

// Bihar - Madhubani Art Images
import madhubani0 from '../Assets/Bihar/Madhubani_arts.jpg';
import madhubani1 from '../Assets/Bihar/Madhubani_arts1.jpg';
import madhubani2 from '../Assets/Bihar/Madhubani_arts2.jpg';
import madhubani3 from '../Assets/Bihar/Madhubani_arts3.jpg';
import madhubani4 from '../Assets/Bihar/Madhubani_arts4.jpg';

// Himachal Pradesh - Kangra Art Images
import kangra0 from '../Assets/Himachal Pardesh/kangra_art.jpg';
import kangra1 from '../Assets/Himachal Pardesh/kangra_art1.jpg';
import kangra2 from '../Assets/Himachal Pardesh/kangra_art2.jpg';
import kangra3 from '../Assets/Himachal Pardesh/kangra_art3.jpg';
import kangra4 from '../Assets/Himachal Pardesh/kangra_art4.jpg';
import kangra5 from '../Assets/Himachal Pardesh/kangra_art5.jpg';

// J&K - Basholi Art Images
import basholi0 from '../Assets/J&k/basholi_arts.jpg';
import basholi1 from '../Assets/J&k/basholi_arts1.jpg';
import basholi2 from '../Assets/J&k/basholi_arts2.jpg';
import basholi3 from '../Assets/J&k/basholi_arts3.jpg';
import basholi4 from '../Assets/J&k/basholi_arts4.jpg';

// Uttarakhand - Aipan Art
import aipan0 from '../Assets/Uttarakhand/aipan_art.jpg';

export const statesData = [
  {
    id: 'bihar',
    state: 'Bihar',
    artName: 'Madhubani Art',
    region: 'Eastern India',
    index: '01',
    description: `Madhubani painting originates from the Mithila region of Bihar — practiced for over 2,500 years by women on the walls and floors of homes during festivals and ceremonies. Recognized globally as a UNESCO intangible cultural heritage, it is characterized by intricate geometric patterns, vibrant natural dyes, and mythological themes.`,
    images: [
      { src: madhubani0, title: 'Nature & Divinity', label: 'Traditional' },
      { src: madhubani1, title: 'Festival Motifs', label: 'Ritual' },
      { src: madhubani2, title: 'Tree of Life', label: 'Sacred' },
      { src: madhubani3, title: 'Krishna Leela', label: 'Mythological' },
      { src: madhubani4, title: 'Peacock Bloom', label: 'Auspicious' },
    ],
    stats: [{ num: '2500+', label: 'Years Old' }, { num: '5', label: 'Sub-styles' }, { num: 'UNESCO', label: 'Listed' }],
    available: true,
  },
  {
    id: 'himachal',
    state: 'Himachal Pradesh',
    artName: 'Kangra Paintings',
    region: 'Northern India',
    index: '02',
    description: `Kangra paintings emerged in the 17th century under the patronage of the Katoch dynasty in the Kangra Valley. This exquisite miniature style is celebrated for its delicate lines, soft pastels, and lyrical depictions of Radha-Krishna romance and the twelve seasons — Barahmasa.`,
    images: [
      { src: kangra0, title: 'Radha Krishna', label: 'Divine Love' },
      { src: kangra1, title: 'Raas Leela', label: 'Dance' },
      { src: kangra2, title: 'Forest Scene', label: 'Nature' },
      { src: kangra3, title: 'Royal Court', label: 'Pahari' },
      { src: kangra4, title: 'Barahmasa', label: 'Seasons' },
      { src: kangra5, title: 'Nayika', label: 'Classic' },
    ],
    stats: [{ num: '17th', label: 'Century' }, { num: '6', label: 'Art Forms' }, { num: 'GI', label: 'Tagged' }],
    available: true,
  },
  {
    id: 'jk',
    state: 'Jammu & Kashmir',
    artName: 'Basholi Paintings',
    region: 'Himalayan India',
    index: '03',
    description: `Basholi painting is one of the earliest schools of Pahari art, originating in Basohli during the late 17th century. Known for bold, luminous colors, expressive lotus-petal eyes, and the extraordinary use of actual beetle-wing cases to simulate glistening emeralds.`,
    images: [
      { src: basholi0, title: 'Rasamanjari', label: 'Love Poetry' },
      { src: basholi1, title: 'Sacred Offering', label: 'Devotional' },
      { src: basholi2, title: 'Royal Setting', label: 'Courtly' },
      { src: basholi3, title: 'Bhagavata Scene', label: 'Epic' },
      { src: basholi4, title: 'Nayika Bhed', label: 'Classical' },
    ],
    stats: [{ num: '1690', label: 'CE Origin' }, { num: 'Pahari', label: 'School' }],
    available: true,
    isSpecial: false,
  },
  {
    id: 'uttarakhand',
    state: 'Uttarakhand',
    artName: 'Aipan Art',
    region: 'Kumaon Himalayas',
    index: '04',
    description: `Aipan is a sacred ritualistic folk art native to the Kumaon region, created by women using red ochre (geru) and white rice paste (bisvar). Not painted on canvas — it lives on floors, walls, and thresholds as a living protective offering during festivals and ceremonies.`,
    images: [{ src: aipan0, title: 'Sacred Aipan', label: 'Ritual Art' }],
    stats: [{ num: 'GI', label: 'Tag 2021' }, { num: '100+', label: 'Motifs' }],
    available: true,
    isSpecial: true,
    characteristics: [
      '🔴 Red ochre (geru) base coating',
      '⚪ White rice paste (bisvar) motifs',
      '🙏 Created during festivals & auspicious events',
      '🌸 Depicts Lakshmi, Shri Yantra & cosmic symbols',
      '🏔️ Unique to the Kumaon Himalayan region',
    ],
  },
];

// All states (coming soon)
const allIndianStates = [
  { id: 'bihar', label: 'Bihar', available: true },
  { id: 'himachal', label: 'Himachal Pradesh', available: true },
  { id: 'jk', label: 'Jammu & Kashmir', available: true },
  { id: 'uttarakhand', label: 'Uttarakhand', available: true },
  { id: 'rajasthan', label: 'Rajasthan', available: false },
  { id: 'mp', label: 'Madhya Pradesh', available: false },
  { id: 'odisha', label: 'Odisha', available: false },
  { id: 'westbengal', label: 'West Bengal', available: false },
  { id: 'maharashtra', label: 'Maharashtra', available: false },
  { id: 'gujarat', label: 'Gujarat', available: false },
  { id: 'punjab', label: 'Punjab', available: false },
  { id: 'assam', label: 'Assam', available: false },
  { id: 'nagaland', label: 'Nagaland', available: false },
  { id: 'manipur', label: 'Manipur', available: false },
  { id: 'tamilnadu', label: 'Tamil Nadu', available: false },
  { id: 'kerala', label: 'Kerala', available: false },
];

// Panel component
const StatePanel = ({ stateObj, isEven }) => {
  const [activeImg, setActiveImg] = useState(0);

  const thumbsClass =
    stateObj.images.length <= 3 ? 'thumbs-3' :
    stateObj.images.length === 5 ? 'thumbs-5' : 'thumbs-4';

  if (stateObj.isSpecial) {
    return (
      <section id={stateObj.id} className="state-panel state-panel-aipan">
        <div className="state-panel-inner">
          <div className="state-panel-text">
            <div className="state-panel-region">{stateObj.region}</div>
            <span className="state-panel-number">{stateObj.index}</span>
            <h2 className="state-panel-state">{stateObj.state}</h2>
            <div className="state-panel-art">{stateObj.artName}</div>
            <div className="state-panel-divider"></div>
            <p className="state-panel-desc">{stateObj.description}</p>

            <div className="aipan-chars">
              {stateObj.characteristics.map((c, i) => (
                <div key={i} className="aipan-char-row">{c}</div>
              ))}
            </div>

            <div className="state-panel-stats">
              {stateObj.stats.map((s, i) => (
                <div key={i} className="sp-stat">
                  <span className="sp-stat-num">{s.num}</span>
                  <span className="sp-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <Link to={`/art/${stateObj.id}`} className="sp-read-btn">
              Explore in Detail
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>

          <div className="state-panel-gallery">
            <div className="aipan-single-img">
              <img src={stateObj.images[0].src} alt={stateObj.artName} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={stateObj.id} className={`state-panel ${isEven ? 'state-panel-even' : ''}`}>
      <div className="state-panel-inner">
        <div className="state-panel-text">
          <div className="state-panel-region">{stateObj.region}</div>
          <span className="state-panel-number">{stateObj.index}</span>
          <h2 className="state-panel-state">{stateObj.state}</h2>
          <div className="state-panel-art">{stateObj.artName}</div>
          <div className="state-panel-divider"></div>
          <p className="state-panel-desc">{stateObj.description}</p>

          <div className="state-panel-stats">
            {stateObj.stats.map((s, i) => (
              <div key={i} className="sp-stat">
                <span className="sp-stat-num">{s.num}</span>
                <span className="sp-stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <Link to={`/art/${stateObj.id}`} className="sp-read-btn">
            Explore in Detail
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>

        <div className="state-panel-gallery">
          {/* Main image */}
          <div className="sp-gallery-main">
            <img
              src={stateObj.images[activeImg].src}
              alt={stateObj.images[activeImg].title}
              loading="lazy"
            />
            <div className="sp-gallery-main-overlay"></div>
            <div className="sp-gallery-main-label">
              <span>{stateObj.images[activeImg].label}</span>
              <p>{stateObj.images[activeImg].title}</p>
            </div>
          </div>

          {/* Thumbnails */}
          {stateObj.images.length > 1 && (
            <div className={`sp-gallery-thumbs ${thumbsClass}`}>
              {stateObj.images.map((img, i) => (
                <div
                  key={i}
                  className={`sp-thumb ${i === activeImg ? 'sp-thumb-active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img.src} alt={img.title} loading="lazy" />
                  <div className="sp-thumb-overlay">
                    <p>{img.title}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const TribalArts = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsFilterOpen(false); // Reset to open when at top
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredStates = activeFilter === 'all'
    ? statesData
    : statesData.filter(s => s.id === activeFilter);

  const isUnavailableFilter =
    activeFilter !== 'all' && statesData.every(s => s.id !== activeFilter);

  const scrollToState = (id) => {
    setActiveFilter(id);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const offset = 152;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <div className="aoi-page">
      {/* ── Full-height Hero ── */}
      <div className="aoi-hero">
        <div className="aoi-hero-bg"></div>
        <div className="aoi-hero-content">
          <div className="aoi-hero-eyebrow">Cultural Heritage of India</div>
          <h1 className="aoi-hero-title">
            Art of
            <span className="gold">India</span>
          </h1>
          <p className="aoi-hero-subtitle">
            Embark on a visual journey through India's magnificent tribal and folk art traditions.
            Each state tells a unique story through strokes of color, ancient motifs, and sacred symbols.
          </p>
          <div className="aoi-hero-scroll-hint">
            <div className="aoi-hero-scroll-line"></div>
            Scroll to Explore
          </div>
        </div>
      </div>

      {/* ── Count Bar ── */}
      <div className="aoi-count-bar">
        <div className="aoi-count-item">
          <span className="aoi-count-num">4</span>
          <span className="aoi-count-label">States Documented</span>
        </div>
        <div className="aoi-count-item">
          <span className="aoi-count-num">28+</span>
          <span className="aoi-count-label">Artworks Showcased</span>
        </div>
        <div className="aoi-count-item">
          <span className="aoi-count-num">2500+</span>
          <span className="aoi-count-label">Years of Tradition</span>
        </div>
        <div className="aoi-count-item">
          <span className="aoi-count-num">28</span>
          <span className="aoi-count-label">States Coming Soon</span>
        </div>
      </div>

      {/* ── Filter Toggle Button ── */}
      <button 
        className={`aoi-filter-toggle ${isScrolled && !isFilterOpen ? 'visible' : ''}`}
        onClick={() => setIsFilterOpen(true)}
        aria-label="Open Filters"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      {/* ── Filter Bar ── */}
      <div className={`aoi-filter-section ${isScrolled && !isFilterOpen ? 'collapsed-filter' : ''}`}>
        <div className="aoi-filter-section-inner">
          <div className="aoi-filter-title">
            <span>Filter by State</span>
            {isScrolled && (
              <button className="aoi-filter-close" onClick={() => setIsFilterOpen(false)}>✕</button>
            )}
          </div>
          <div className="aoi-chips-wrap">
            <button
              className={`aoi-chip ${activeFilter === 'all' ? 'aoi-chip-active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >All States</button>
            {allIndianStates.map(s => (
              <button
                key={s.id}
                className={`aoi-chip ${activeFilter === s.id ? 'aoi-chip-active' : ''} ${!s.available ? 'aoi-chip-soon' : ''}`}
                onClick={() => s.available ? scrollToState(s.id) : null}
                title={!s.available ? 'Content coming soon' : undefined}
              >
                {s.label}{!s.available ? ' ·' : ''}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── State Panels ── */}
      {isUnavailableFilter ? (
        <div className="aoi-coming-soon">
          <div className="aoi-cs-inner">
            <div className="aoi-cs-icon">🚧</div>
            <h3>Coming Soon</h3>
            <p>We're currently documenting the art traditions of this state. Check back soon for incredible content!</p>
          </div>
        </div>
      ) : (
        filteredStates.map((stateObj, index) => (
          <StatePanel
            key={stateObj.id}
            stateObj={stateObj}
            isEven={index % 2 === 1}
          />
        ))
      )}

      {/* ── Bottom CTA ── */}
      <div className="aoi-bottom-cta">
        <h2>Discover the <span>Living Art</span> of India</h2>
        <p>Browse authentic handcrafted pieces from these traditions in our curated shop.</p>
        <Link to="/Shop" className="aoi-cta-link">Shop Tribal Art</Link>
      </div>
    </div>
  );
};

export default TribalArts;
