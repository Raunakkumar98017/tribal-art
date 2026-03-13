import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './StateArtDetail.css';
import { statesData } from '../Components/TribalArts/TribalArts';

// Detailed info per state
const detailData = {
  bihar: {
    overview: [
      `Madhubani painting, also called Mithila art, is one of India's oldest and most vibrant folk art traditions. Originating from the Mithila region of Bihar — specifically the districts of Madhubani, Darbhanga, Sitamarhi, and Muzaffarpur — this art form has been practiced for over 2,500 years.`,
      `The tradition began on the walls and freshly plastered floors of homes (known as "kohbar") during significant occasions like weddings, festivals, and births. Women were the primary custodians of this art, using their fingers, twigs, brushes, and matchsticks as tools.`,
      `In the 1960s, a severe drought struck the region and the government asked artists to move the paintings to paper and canvas, which brought Madhubani art to the world stage. It was awarded the GI tag (Geographical Indication) in 2007.`,
    ],
    infoCard: {
      'Art Form': 'Madhubani / Mithila',
      'State': 'Bihar, India',
      'Origin': 'Mithila Region',
      'Age': '2500+ Years',
      'Recognition': 'GI Tag (2007)',
      'UNESCO': 'Intangible Heritage',
      'Medium': 'Paper, Canvas, Cloth, Walls',
      'Colors Used': 'Natural dyes, Mineral pigments',
    },
    techniques: [
      { icon: '🖌️', title: 'Kachni & Bharni', desc: 'Kachni uses fine line work and hatching. Bharni fills areas with solid, rich colors. Both styles coexist in the same artwork.' },
      { icon: '🌿', title: 'Natural Pigments', desc: 'Traditionally made from indigo, turmeric, cow dung, lamp soot, and sandal paste. Today, commercial colors supplement natural dyes.' },
      { icon: '📐', title: 'Double Line Borders', desc: 'Every Madhubani painting is bordered by a characteristic double-line border with geometric patterns, symbolizing completeness and protection.' },
      { icon: '🐾', title: 'No Empty Space', desc: 'A hallmark rule — every gap must be filled. Flowers, birds, animals, and geometric forms fill all negative space in the composition.' },
      { icon: '🦚', title: 'Symbolic Motifs', desc: 'Fish represents fertility, peacock represents beauty, lotus symbolizes purity, and the bamboo grove symbolizes life-giving nature.' },
      { icon: '✍️', title: 'Sub-styles', desc: 'Five distinct sub-styles exist: Bharni, Kachni, Tantrik, Godna, and Kohbar — each with specific themes and visual languages.' },
    ],
  },
  himachal: {
    overview: [
      `Kangra painting is one of the most revered schools of Indian miniature painting, emerging in the mid-18th century under the patronage of Raja Sansar Chand of Kangra in Himachal Pradesh. Though the Pahari school of painting has earlier roots, Kangra reached its zenith under Sansar Chand's court.`,
      `The art is distinguished by its lyrical quality, emotional depth, and exquisite rendering of nature — lush forests, flowing rivers, monsoon clouds — all serving as the backdrop for divine love stories, particularly the romance of Radha and Krishna from the Gita Govinda and Bihari's Satsai.`,
      `After the decline of royal patronage in the 19th century, Kangra painting fell into obscurity until dedicated scholars and the Indian government helped revive and preserve it. Today it carries a GI tag and is recognized as a precious part of India's cultural heritage.`,
    ],
    infoCard: {
      'Art Form': 'Kangra Miniature',
      'State': 'Himachal Pradesh',
      'Origin': 'Kangra Valley',
      'Century': '17th–18th CE',
      'Patron': 'Raja Sansar Chand',
      'Medium': 'Paper, Cloth (Wasli)',
      'Colors': 'Natural mineral pigments',
      'GI Tag': 'Registered',
    },
    techniques: [
      { icon: '🎨', title: 'Miniature Format', desc: 'Kangra paintings are characterized by their miniature scale — meticulously detailed compositions on small sheets of wasli (layered paper).' },
      { icon: '💎', title: 'Mineral Pigments', desc: 'Painters used lapis lazuli for blues, vermilion for reds, orpiment for yellows, and gold leaf for divine figures and ornamentation.' },
      { icon: '👁️', title: 'Elongated Eyes', desc: 'Kangra figures are recognized by their large, lotus-petal shaped eyes with a dreamy, distant gaze expressing devotion and longing.' },
      { icon: '🌊', title: 'Flowing Drapery', desc: 'Transparent veils, softly draped garments, and fluid lines create a sense of gentle movement in every Kangra composition.' },
      { icon: '🌿', title: 'Nature Backgrounds', desc: 'Elaborate landscape settings — rain-soaked forests, blooming gardens, twilight skies — are painted with botanical precision.' },
      { icon: '📏', title: 'Fine Brushwork', desc: 'Brushes made from squirrel hair create ultra-fine lines. A single brushstroke could depict strands of hair or flower petals.' },
    ],
  },
  jk: {
    overview: [
      `Basholi painting represents one of the most distinctive and pioneering schools of Pahari miniature art, flourishing in the Basohli kingdom in the Jammu region during the late 17th and early 18th centuries under the patronage of Raja Kripal Pal (r. 1678–1693).`,
      `Characterized by bold, luminous colors — particularly lemon yellow, vivid reds, and deep greens — Basholi paintings have an almost expressionistic quality unlike the refined gentleness of Kangra. Their faces show large lotus-petal eyes with visible pupils, and the figures have a strong, almost earthy presence.`,
      `A distinctive feature is the use of beetle-wing cases (elytra of Coleoptera beetles) embedded in the paintings to simulate the glittering effect of emeralds — a remarkable technical innovation. Basholi's primary themes include the Rasamanjari text, Bhagavata Purana, and Devi Mahatmya.`,
    ],
    infoCard: {
      'Art Form': 'Basholi Miniature',
      'Region': 'Basohli, J&K',
      'Origin': 'Late 17th Century',
      'Patron': 'Raja Kripal Pal',
      'Distinctive': 'Beetle-wing emeralds',
      'Primary Text': 'Rasamanjari',
      'Medium': 'Wasli paper, cloth',
      'Style': 'Pahari (Himalayan)',
    },
    techniques: [
      { icon: '🪲', title: 'Beetle-Wing Technique', desc: 'Iridescent beetle-wing cases (elytra) were physically embedded in the painting surface to create shimmering emerald-like jewel effects.' },
      { icon: '🌈', title: 'Bold Color Palette', desc: 'Unlike Kangra\'s soft pastels, Basholi uses luminous, intense colors — burning yellows, deep reds, and rich greens — with high contrast.' },
      { icon: '👁️', title: 'Expressive Faces', desc: 'Large lotus-petal eyes with visible pupils, strong brows, and pronounced features give Basholi faces an expressive, almost haunting quality.' },
      { icon: '📜', title: 'Rasamanjari Themes', desc: 'The Rasamanjari by Bhanudatta — a Sanskrit treatise on love — was the primary textual source, depicting various types of heroines (nayikas).' },
      { icon: '🏛️', title: 'Architectural Elements', desc: 'Painted architectural borders, formal palace settings, and stylized trees create a structured, almost theatrical stage for the figures.' },
      { icon: '✨', title: 'White Highlights', desc: 'Thick white paint was used for intricate jewelry details, revealing a mastery of contrast between dark skin tones and brilliant ornaments.' },
    ],
  },
  uttarakhand: {
    overview: [
      `Aipan is a sacred folk art unique to the Kumaon Himalayan region of Uttarakhand. The word "Aipan" is derived from the Sanskrit word "arpan" meaning offering — reflecting the deep spiritual significance of this art form as a gift to the divine.`,
      `Traditionally created by women of the Kumaoni community, Aipan is painted on freshly plastered floors and walls of homes using a red base (geru — red ochre clay) and white geometric and symbolic motifs drawn with bisvar (a solution of soaked rice paste). Unlike most Indian art forms, Aipan is not created on handheld paper — it is part of the living architecture of the home.`,
      `Each Aipan design is charged with spiritual meaning. The Shri Yantra, Lakshmi's footprints (Lakshmi Charan), cosmic mandalas, and depictions of local deities are the core symbols. Aipan is created during Deepawali, Navratri, weddings, childbirth, and other auspicious occasions. It received the Geographical Indication (GI) tag in 2021.`,
    ],
    infoCard: {
      'Art Form': 'Aipan / Arpan',
      'State': 'Uttarakhand',
      'Region': 'Kumaon Himalayas',
      'Materials': 'Geru + Bisvar (rice paste)',
      'GI Tag': '2021',
      'Created By': 'Women of Kumaon',
      'Setting': 'Floors, walls, thresholds',
      'Occasion': 'Festivals & ceremonies',
    },
    techniques: [
      { icon: '🔴', title: 'Geru Base', desc: 'Red ochre clay (geru) is applied to the surface — walls, floors, or paper — creating the signature warm red background of all Aipan art.' },
      { icon: '⚪', title: 'Bisvar (Rice Paste)', desc: 'Soaked and ground rice is mixed with water to form bisvar — the white paint used to draw intricate dots, geometric patterns, and sacred symbols.' },
      { icon: '🌸', title: 'Lakshmi Charan', desc: 'Small footprint motifs representing the arrival of Goddess Lakshmi are drawn from the threshold inward — a welcoming gesture to prosperity.' },
      { icon: '🔯', title: 'Yantra Geometry', desc: 'Sacred geometric patterns — triangles, circles, squares, and the Shri Yantra — form the cosmic architecture of Aipan compositions.' },
      { icon: '🎋', title: 'Contextual Creation', desc: 'Each Aipan type is occasion-specific: Navagraha Chakra for pujas, Chaura/Bathai for childbirth, Saptami for weddings.' },
      { icon: '🖐️', title: 'Finger & Cloth Tools', desc: 'Aipan is traditionally drawn using the index finger or rolled cotton cloth — no brushes — creating a distinctly handcrafted, organic quality.' },
    ],
  },
};

const StateArtDetail = () => {
  const { stateId } = useParams();
  const stateInfo = statesData.find(s => s.id === stateId);
  const details = detailData[stateId];

  if (!stateInfo || !details) {
    return (
      <div className="sad-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#2D1A0E', marginBottom: '1rem' }}>Art Page Not Found</h2>
          <p style={{ color: '#8D7B6A', marginBottom: '1.5rem' }}>This state's detailed art page is coming soon.</p>
          <Link to="/Art of India" style={{ color: '#8B4513', fontWeight: 700 }}>← Back to Art of India</Link>
        </div>
      </div>
    );
  }

  const heroImg = stateInfo.images[0].src;

  return (
    <div className="sad-page">
      {/* Hero */}
      <div className="sad-hero">
        <div className="sad-hero-bg">
          <img src={heroImg} alt={stateInfo.artName} />
        </div>
        <div className="sad-hero-content">
          <Link to="/Art of India" className="sad-back-link">← Back to Art of India</Link>
          <span className="sad-hero-tag">{stateInfo.emoji} {stateInfo.tag}</span>
          <h1>{stateInfo.state} — <span>{stateInfo.artName}</span></h1>
          <p className="sad-subtitle">A deep dive into the art, history, and techniques</p>
        </div>
      </div>

      <div className="sad-body">
        {/* Overview + Info Card */}
        <div className="sad-overview">
          <div className="sad-overview-text">
            <h2>About <span>{stateInfo.artName}</span></h2>
            <div className="sad-gold-line"></div>
            {details.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="sad-info-card">
            <h3>Quick Facts</h3>
            {Object.entries(details.infoCard).map(([key, val]) => (
              <div key={key} className="sad-info-row">
                <span className="sad-info-key">{key}</span>
                <span className="sad-info-val">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="sad-gallery-section">
          <h2>Art <span>Gallery</span></h2>
          <div className="sad-gallery-divider"></div>
          <div className="sad-gallery-grid">
            {stateInfo.images.map((img, i) => (
              <div key={i} className="sad-gallery-item">
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="sad-gallery-caption">
                  <span>{img.label}</span>
                  <p>{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Techniques */}
        <div className="sad-techniques">
          <h2>Techniques & <span>Characteristics</span></h2>
          <div className="sad-gallery-divider"></div>
          <div className="techniques-grid">
            {details.techniques.map((t, i) => (
              <div key={i} className="technique-card">
                <span className="technique-icon">{t.icon}</span>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateArtDetail;
