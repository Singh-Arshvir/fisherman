"use client";

import { useState, useEffect } from 'react';

const fishes = [
  {
    id: 1,
    name: 'Catfish',
    species: 'Clarias batrachus',
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800&q=80",
    habitat: 'River Bottom & Muddy Banks',
    size: '30–120 cm',
    weight: '2–15 kg',
    season: 'Year-round',
    tip: 'Best caught at night using live bait or earthworms near the river bottom.',
    color: '#3d4b2e',
  },
  {
    id: 2,
    name: 'Golden Carp',
    species: 'Cyprinus carpio',
    image: "https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg",
    habitat: 'Slow-moving Rivers & Ponds',
    size: '30–90 cm',
    weight: '1–10 kg',
    season: 'Spring – Autumn',
    tip: 'Carp are bottom-feeders. Use dough bait or corn pellets near muddy banks.',
    color: '#8a6a2e',
  },
  {
    id: 3,
    name: 'River Rohu',
    species: 'Labeo rohita',
    image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80",
    habitat: 'Large Rivers & Reservoirs',
    size: '40–100 cm',
    weight: '2–12 kg',
    season: 'Monsoon & Winter',
    tip: 'Rohu are surface feeders. Use mustard cake or water hyacinth at dawn.',
    color: '#2e5a4b',
  },
  {
    id: 4,
    name: 'Freshwater Tilapia',
    species: 'Oreochromis niloticus',
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    habitat: 'Ponds, Lakes & Slow Streams',
    size: '20–50 cm',
    weight: '0.5–4 kg',
    season: 'Summer & Monsoon',
    tip: 'Tilapia are hardy and easy to catch. Simple hook-and-line with bread works well.',
    color: '#2e4a6a',
  },
  {
    id: 5,
    name: 'Snakehead',
    species: 'Channa striata',
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80",
    habitat: 'Swamps, Marshes & Paddy Fields',
    size: '30–90 cm',
    weight: '0.5–5 kg',
    season: 'Monsoon',
    tip: 'Snakeheads are aggressive. Use live frogs or small fish as bait near dense vegetation.',
    color: '#4a2e2e',
  },
  {
    id: 6,
    name: 'Hilsa',
    species: 'Tenualosa ilisha',
    image: "https://images.unsplash.com/photo-1516685018646-549198525c1b",
    habitat: 'Estuaries & Tidal Rivers',
    size: '25–60 cm',
    weight: '0.5–3 kg',
    season: 'Monsoon',
    tip: 'Hilsa migrate upstream during rains. Use fine nets or cast lines in tidal currents.',
    color: '#3a3a6a',
  }
];

function FishCard({ fish, onClick }) {
  return (
    <div
      className="fish-card"
      onClick={() => onClick(fish)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(fish)}
    >
      <div
        className="fish-img"
        style={{ backgroundImage: `url('${fish.image}')` }}
      >
        <div className="fish-overlay">
          <span className="fish-tap-hint">Tap to explore →</span>
        </div>
      </div>
      <div className="fish-card-body">
        <span className="badge">{fish.species}</span>
        <h3 className="fish-name">{fish.name}</h3>
        <p className="fish-habitat">📍 {fish.habitat}</p>
      </div>
    </div>
  );
}

function FishModal({ fish, onClose }) {
  if (!fish) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div
          className="modal-img"
          style={{ backgroundImage: `url('${fish.image}')` }}
        />
        <div className="modal-body">
          <span className="badge">{fish.species}</span>
          <h2 className="modal-title">{fish.name}</h2>
          <div className="modal-stats">
            <div className="stat-item">
              <span className="label">🏞 Habitat</span>
              <span className="value">{fish.habitat}</span>
            </div>
            <div className="stat-item">
              <span className="label">📏 Size</span>
              <span className="value">{fish.size}</span>
            </div>
            <div className="stat-item">
              <span className="label">⚖ Weight</span>
              <span className="value">{fish.weight}</span>
            </div>
            <div className="stat-item">
              <span className="label">📅 Best Season</span>
              <span className="value">{fish.season}</span>
            </div>
          </div>
          <div className="modal-tip">
            <span className="tip-label">🎣 Fishing Tip</span>
            <p>{fish.tip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedFish, setSelectedFish] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selectedFish ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedFish]);

  return (
    <div className="portfolio-container">
      <nav>
        <a href="#" className="logo">RAMU · FISHERMAN</a>
        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#catch">My Catch</a>
          <a href="#heritage">My Story</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO — 3D Underwater Video Background */}
      <section id="hero" className="section hero-section">
        <div className="video-bg-wrap">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="video-bg-frame"
          >
            {/* Rural fisherman casting a net / fishing by river */}
            <source src="/video.mp4" type="video/mp4" />
            <source src="/video2.mp4" type="video2/mp4" />
          </video>
          <div className="video-overlay" />
        </div>
        <div className="reveal active hero-content">
          <div className="rural-slug">River Fisherman · Local Community</div>
          <h1 className="main-title">RIVER BORN,<br />RIVER RAISED</h1>
          <p style={{ maxWidth: '560px', fontSize: '1.15rem', color: 'var(--text-primary)', opacity: 0.9, marginBottom: '2rem' }}>
            I fish the same rivers my grandfather taught me. Every cast is a skill,
            every catch is a livelihood — this is my work, my life, and my pride.
          </p>
          <a href="#catch" className="btn">See What I Catch</a>
        </div>
      </section>

      {/* FISH GALLERY */}
      <section id="catch" className="section">
        <div className="reveal">
          <div className="rural-slug">Fresh From the River</div>
          <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>MEET THE FISH</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
            Click any card to learn about the species, where to find them, and how to catch them.
          </p>
          <div className="fish-grid">
            {fishes.map(fish => (
              <FishCard key={fish.id} fish={fish} onClick={setSelectedFish} />
            ))}
          </div>
        </div>
      </section>

      {/* HERITAGE */}
      <section id="heritage" className="section">
        <div className="grid-2 reveal">
          <div className="glass-panel">
            <div className="rural-slug">My Story</div>
            <h2 style={{ marginBottom: '1.2rem' }}>WHO I AM</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              My name is Ramu. I have been a fisherman since I was twelve years old.
              Every morning before sunrise I go to the river with my net and my patience.
              I don't have a business — I have a craft, passed down from my grandfather.
            </p>
            <div className="modal-stats">
              <div className="stat-item">
                <span className="label">Experience</span>
                <span className="value">30+ Years</span>
              </div>
              <div className="stat-item">
                <span className="label">Generation</span>
                <span className="value">4th Gen Fisher</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="glass-panel reveal" style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div className="rural-slug" style={{ justifyContent: 'center' }}>Get In Touch</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>BUY FRESH FISH</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
            I sell my catch daily at the local market and directly to families in the area.
            Fresh, seasonal, and straight from the river — no middlemen.
          </p>
          <a href="tel:+919999999999" className="btn">Call to Order</a>
        </div>
      </section>

      <footer style={{ padding: '2.5rem 10%', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <p>© 2026 Ramu · River Fisherman · Serving the local community for 30 years</p>
      </footer>

      {/* FISH MODAL */}
      {selectedFish && (
        <FishModal fish={selectedFish} onClose={() => setSelectedFish(null)} />
      )}
    </div>
  );
}
