import React from 'react';
import './About.css';

const features = [
  { icon: 'fas fa-medal', title: 'Premium Quality', desc: 'We use only the finest fabrics, leathers, and foams for long-lasting vehicle interiors.' },
  { icon: 'fas fa-ruler-combined', title: 'Custom Fit', desc: 'Every cushion and seat cover is crafted to fit your exact vehicle model and specifications.' },
  { icon: 'fas fa-clock', title: 'Fast Turnaround', desc: 'We work efficiently so your vehicle is back on the road as quickly as possible.' },
  { icon: 'fas fa-headset', title: 'Expert Team', desc: 'Our experienced craftsmen specialize in all types of vehicle interiors — cars, vans, and buses.' },
];

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-img-main">
              <img
                src="/338348224_560103422882898_3664326790762753910_n.jpg"
                alt="ECW Vehicle Interiors"
                className="about-img"
              />
            </div>
            <div className="about-img-secondary">
              <img
                src="/688060659_1395919842576828_3819746815433382663_n.jpg"
                alt="ECW Precision Work"
                className="about-img"
              />
            </div>
            <div className="about-badge-float">
              <i className="fas fa-award"></i>
              <div>
                <strong>10+ Years</strong>
                <span>of Excellence</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <span className="section-tag">About ECW</span>
            <h2 className="section-title">
              Sri Lanka's Trusted<br />Vehicle Interior Experts
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '20px' }}>
              ECW Pvt Ltd specializes in vehicle interior cushion work and upholstery for
              cars, vans, and buses. With years of hands-on experience, we deliver comfort
              and style to every vehicle we work on.
            </p>
            <p style={{ color: 'var(--gray)', lineHeight: '1.8', marginBottom: '36px', fontSize: '0.97rem' }}>
              Whether it's a single car seat repair or a full bus interior overhaul, our
              skilled team uses premium materials and proven techniques to get the job done
              right. We serve clients across multiple branches, making quality vehicle
              upholstery accessible wherever you are.
            </p>

            <div className="about-features">
              {features.map((f, i) => (
                <div className="about-feature" key={i}>
                  <div className="feature-icon">
                    <i className={f.icon}></i>
                  </div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary" style={{ marginTop: '36px' }}>
              <i className="fas fa-arrow-right"></i>
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
