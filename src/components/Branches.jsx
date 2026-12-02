import React, { useState } from 'react';
import './Branches.css';

const branches = [
  {
    id: 1,
    name: 'Head Office – Nittambuwa',
    address: 'No. 6, Kandy Road, Nawagamuwa, Nittambuwa (near Pasyala), Sri Lanka',
    phones: [
      { label: 'Hotline (Miss. Nilupa)', number: '0770103434' },
      { label: 'Hotline', number: '0770103424' },
      { label: 'Landline', number: '0332286729' },
      { label: 'Mr. Nishshanka', number: '0770127810' },
      { label: 'Mr. Prasanna', number: '0764863677' },
    ],
    email: 'ecw.pvt@gmail.com',
    hours: 'Mon–Sat: 8:00 AM – 6:00 PM',
    badge: 'Head Office',
    badgeColor: '#8B6914',
    icon: 'fas fa-building',
    mapUrl: 'https://maps.app.goo.gl/VCLwKCvMTCQ7rLt67',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.0!2d80.0850!3d7.1700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2f8b0b0b0b0b0%3A0x0!2sNo.+6+Kandy+Road+Nawagamuwa+Nittambuwa!5e0!3m2!1sen!2slk!4v1',
    mapQuery: 'No.+6+Kandy+Road+Nawagamuwa+Nittambuwa+Sri+Lanka',
  },
  {
    id: 2,
    name: 'Negombo Branch',
    address: 'Negombo, Sri Lanka',
    phones: [
      { label: 'Hotline', number: '0770103436' },
      { label: 'Main Line', number: '0312224225' },
      { label: 'Branch Manager', number: '0773113322' },
      { label: 'Mr. Sanjeewa', number: '0776459831' },
    ],
    email: 'ecw.pvt@gmail.com',
    hours: 'Mon–Sat: 8:30 AM – 5:30 PM',
    badge: 'Branch',
    badgeColor: '#6B4F0E',
    icon: 'fas fa-store',
    mapUrl: 'https://maps.app.goo.gl/a6jwzMTz1SapFEYn9',
    mapQuery: 'Negombo+Sri+Lanka',
  },
];

const Branches = () => {
  const [activeMap, setActiveMap] = useState(null);

  return (
    <section className="branches" id="branches">
      <div className="branches-bg">
        <div className="branches-overlay"></div>
      </div>
      <div className="container">
        <div className="branches-header">
          <span className="section-tag">Our Locations</span>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            Find Us Near You
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Two locations serving you across Sri Lanka — Nittambuwa and Negombo.
          </p>
        </div>

        <div className="branches-grid">
          {branches.map((branch) => (
            <div className="branch-card" key={branch.id}>
              <div className="branch-header">
                <div className="branch-icon">
                  <i className={branch.icon}></i>
                </div>
                <span className="branch-badge" style={{ background: branch.badgeColor }}>
                  {branch.badge}
                </span>
              </div>

              <h3>{branch.name}</h3>

              <div className="branch-details">
                <div className="branch-detail">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{branch.address}</span>
                </div>
                {branch.phones.map((p, idx) => (
                  <div className="branch-detail" key={idx}>
                    <i className={idx === 0 ? 'fas fa-phone' : 'fas fa-mobile-alt'}></i>
                    <span>{p.label}: <a href={`tel:${p.number}`}>{p.number}</a></span>
                  </div>
                ))}
                <div className="branch-detail">
                  <i className="fas fa-envelope"></i>
                  <a href={`mailto:${branch.email}`}>{branch.email}</a>
                </div>
                <div className="branch-detail">
                  <i className="fas fa-clock"></i>
                  <span>{branch.hours}</span>
                </div>
              </div>

              {/* Map embed */}
              <div className="branch-map">
                <iframe
                  title={`Map – ${branch.name}`}
                  src={`https://maps.google.com/maps?q=${branch.mapQuery}&output=embed&z=15`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="branch-actions">
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="branch-btn directions"
                >
                  <i className="fas fa-directions"></i>
                  Directions
                </a>
                <a
                  href={`https://wa.me/94${branch.phones[0].number.replace(/^0/, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="branch-btn whatsapp"
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp
                </a>
                <a href={`tel:${branch.phones[0].number}`} className="branch-btn call">
                  <i className="fas fa-phone"></i>
                  Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
