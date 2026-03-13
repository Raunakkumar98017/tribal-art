import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Home.css';

// Art images
import madhubani3 from '../Components/Assets/Bihar/Madhubani_arts3.jpg';
import madhubani4 from '../Components/Assets/Bihar/Madhubani_arts4.jpg';
import kangra0 from '../Components/Assets/Himachal Pardesh/kangra_art.jpg';
import basholi0 from '../Components/Assets/J&k/basholi_arts.jpg';
import aipan0 from '../Components/Assets/Uttarakhand/aipan_art.jpg';

// Minimalist Features
// Base CARDS structure without the IDs
const BASE_CARDS = [
  { img: madhubani4, tag: 'Madhubani', title: 'Sacred Mandala' },
  { img: kangra0,   tag: 'Kangra', title: 'Radha Krishna' },
  { img: basholi0,  tag: 'Basholi', title: 'Rasamanjari' },
  { img: aipan0,    tag: 'Aipan', title: 'Ritual Art' },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeRight = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Home = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [dynamicCards, setDynamicCards] = useState(BASE_CARDS);

  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          // Map the first 4 real IDs to our visual cards
          if (data && data.length >= 4) {
            const updatedCards = BASE_CARDS.map((card, idx) => ({
              ...card,
              id: data[idx]._id // Assign real active DB ID to link
            }));
            setDynamicCards(updatedCards);
          }
        }
      } catch (err) {
        console.error("Could not fetch product IDs", err);
      }
    };
    fetchLatestProducts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setSent(true); setEmail(''); }
  };

  return (
    <div className="v3-home">
      {/* ── MINIMALIST HERO ── */}
      <section className="v3-hero">
        <div className="v3-hero-content">
          <motion.span 
            className="v3-hero-tag"
            variants={fadeUp} initial="hidden" animate="show"
          >
            Preserving Heritage Since Ages
          </motion.span>
          
          <motion.h1 
            className="v3-hero-h1"
            variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.2 }}
          >
            Discover the <br/>
            <span className="gold-italic">Soul</span> of India.
          </motion.h1>
          
          <motion.p 
            className="v3-hero-p"
            variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.4 }}
          >
            Journey through centuries-old tribal and folk art traditions. 
            Authentic handcrafted artworks sourced directly from India's indigenous artisan communities.
          </motion.p>
          
          <motion.div 
            className="v3-hero-btns"
            variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.6 }}
          >
            <Link to="/Shop" className="btn-primary">Explore Collection</Link>
          </motion.div>
        </div>

        <motion.div 
          className="v3-hero-image"
          variants={fadeLeft} initial="hidden" animate="show" transition={{ delay: 0.3 }}
        >
          <img src={madhubani3} alt="Tribal Art Banner" />
          <div className="hero-img-gradient"></div>
        </motion.div>
      </section>

      {/* ── NEW GALLERY GRID ── */}
      <section className="v3-gallery">
        <motion.div 
          className="v3-gallery-header"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <span className="v3-section-tag">Curated</span>
          <h2>Featured <em>Artworks</em></h2>
        </motion.div>

        <motion.div 
          className="v3-gallery-grid"
          variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        >
          {dynamicCards.map((item, idx) => (
            <motion.div key={idx} className="v3-card" variants={fadeUp}>
              <Link to={item.id ? `/product/${item.id}` : `/Shop`}>
                <div className="v3-card-img">
                  <img src={item.img} alt={item.title} loading="lazy" />
                  <div className="v3-card-overlay">
                    <span>View Artwork &rarr;</span>
                  </div>
                </div>
                <div className="v3-card-info">
                  <span className="v3-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="v3-gallery-footer">
           <Link to="/Shop" className="v3-view-all">Discover the full collection</Link>
        </div>
      </section>

      {/* ── MINIMALIST STORY ── */}
      <section className="v3-story">
        <motion.div 
          className="v3-story-inner"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          variants={fadeRight}
        >
          <span className="v3-section-tag">Our Mission</span>
          <h2>Art is a <em>Living</em> Heritage</h2>
          <p>
            India's tribal art traditions are not relics of a forgotten past — they are living languages spoken by millions of artisans today. From the mud walls of Bihar's Mithila villages to the Himalayan ateliers of Kangra valley, these art forms encode cosmologies, rituals, and profound identities.
          </p>
          <p>
            At Tribal Art, we bridge the gap between extraordinary artisans and art lovers worldwide — ensuring every purchase directly empowers its creator.
          </p>
          <Link to="/About" className="btn-secondary">Read Our Story</Link>
        </motion.div>
      </section>

      {/* ── CLEAN NEWSLETTER ── */}
      <section className="v3-newsletter">
        <motion.div 
          className="v3-nl-container"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2>Join the <em>Inner Circle</em></h2>
          <p>Subscribe to receive artisan stories, new artwork drops, and exclusive offers.</p>
          
          {sent ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="v3-nl-success">
              ✦ Thank you for subscribing.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="v3-nl-form">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </motion.div>
      </section>

    </div>
  );
};

export default Home;
