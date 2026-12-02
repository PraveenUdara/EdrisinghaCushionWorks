import React, { useState, useEffect } from 'react';
import './Hero.css';

const slides = [
  '/680180769_1388420906660055_4372582846358524068_n.jpg',
  '/482343664_1053457256823090_7810262334697095993_n.jpg',
  '/Gemini_Generated_Image_lf4g3ilf4g3ilf4g.png',
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setAnimKey((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (idx) => {
    if (idx === current) return;
    setCurrent(idx);
    setAnimKey((prev) => prev + 1);
  };

  return (
    <section className="hero" id="home">
      {/* Slideshow backgrounds */}
      <div className="hero-slides">
        {slides.map((src, i) => (
          <div
            key={i}
            className={`hero-slide ${i === current ? 'active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          >
            {i === current && (
              <div
                key={animKey}
                className="hero-slide-zoom"
                style={{ backgroundImage: `url('${src}')` }}
              />
            )}
          </div>
        ))}
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <i className="fas fa-car"></i>
          <span>Vehicle Interior Cushion Specialists</span>
        </div>

        <h1 className="hero-title">
          Upgrade Your Ride<br />
          <span className="hero-title-accent">With Premium Interiors</span>
        </h1>

        <p className="hero-desc">
          ECW Pvt Ltd specializes in custom vehicle interior cushion work and upholstery
          for cars, vans, and buses. We bring comfort, style, and craftsmanship to every seat.
        </p>

        <div className="hero-actions">
          <a href="#services" className="btn-primary">
            <i className="fas fa-couch"></i>
            Explore Services
          </a>
          <a href="#contact" className="btn-outline">
            <i className="fas fa-phone"></i>
            Contact Us
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">10+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">5000+</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">2</span>
            <span className="stat-label">Branches</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">100%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="hero-scroll">
        <a href="#about">
          <div className="scroll-dot"></div>
          <span>Scroll Down</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
