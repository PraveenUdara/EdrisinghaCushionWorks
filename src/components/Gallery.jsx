import React, { useState } from 'react';
import './Gallery.css';

const galleryItems = [
  { id: 1, category: 'sofa', label: 'Luxury Sofa Cushions', icon: 'fas fa-couch', color: '#2d1a00' },
  { id: 2, category: 'chair', label: 'Accent Chair Upholstery', icon: 'fas fa-chair', color: '#1a1a2e' },
  { id: 3, category: 'bedroom', label: 'Tufted Headboard', icon: 'fas fa-bed', color: '#0d2818' },
  { id: 4, category: 'sofa', label: 'Velvet Sofa Makeover', icon: 'fas fa-couch', color: '#2a0a2a' },
  { id: 5, category: 'outdoor', label: 'Outdoor Cushion Set', icon: 'fas fa-umbrella-beach', color: '#1a2a0d' },
  { id: 6, category: 'chair', label: 'Dining Chair Set', icon: 'fas fa-chair', color: '#2a1a0a' },
  { id: 7, category: 'bedroom', label: 'Bedroom Cushion Collection', icon: 'fas fa-bed', color: '#0a1a2a' },
  { id: 8, category: 'sofa', label: 'Corner Sofa Cushions', icon: 'fas fa-couch', color: '#1a0a0a' },
  { id: 9, category: 'outdoor', label: 'Garden Bench Cushions', icon: 'fas fa-leaf', color: '#0a2a1a' },
];

const filters = ['all', 'sofa', 'chair', 'bedroom', 'outdoor'];

const Gallery = () => {
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? galleryItems : galleryItems.filter(g => g.category === active);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery-header">
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">Portfolio Gallery</h2>
          <p className="section-subtitle">
            Browse through our collection of completed projects showcasing our
            craftsmanship and attention to detail.
          </p>
        </div>

        <div className="gallery-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${active === f ? 'active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((item) => (
            <div className="gallery-item" key={item.id}>
              <div className="gallery-img" style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}99)` }}>
                <i className={item.icon}></i>
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <h4>{item.label}</h4>
                    <span>{item.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-cta">
          <p>Want to see more of our work?</p>
          <a href="https://www.facebook.com/ecwpvtltd" target="_blank" rel="noopener noreferrer" className="btn-primary">
            <i className="fab fa-facebook"></i>
            Visit Our Facebook Page
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
