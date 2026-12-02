import React from 'react';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">ECW</div>
              <div>
                <span className="footer-logo-main">ECW Pvt Ltd</span>
                <span className="footer-logo-sub">Interior Cushion Experts</span>
              </div>
            </div>
            <p>
              Sri Lanka's trusted vehicle interior cushion and upholstery specialists.
              Serving cars, vans, and buses with quality craftsmanship.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/ecwpvtltd" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/edirisinghacushionworks_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@edirisinghacushionworks" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="https://www.youtube.com/@edirisinghecushionworks" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://wa.me/94770103434" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#branches">Branches</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#services">Car Seat Upholstery</a></li>
              <li><a href="#services">Van Interior Cushions</a></li>
              <li><a href="#services">Bus Seat Upholstery</a></li>
              <li><a href="#services">Interior Design & Trim</a></li>
              <li><a href="#services">Cushion Repair</a></li>
              <li><a href="#services">Luxury Interiors</a></li>
            </ul>
          </div>

          {/* Branches */}
          <div className="footer-col">
            <h4>Our Locations</h4>
            <ul className="footer-branches">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Nittambuwa (Head Office)</strong>
                  <a href="tel:0770103434">077 010 34 34</a>
                </div>
              </li>
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Negombo</strong>
                  <a href="tel:0770103436">077 010 34 36</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Maps Row */}
      <div className="footer-maps">
        <div className="container footer-maps-grid">
          <div className="footer-map-item">
            <div className="footer-map-label">
              <i className="fas fa-building"></i>
              <span>Head Office – Nittambuwa</span>
              <a href="https://maps.app.goo.gl/VCLwKCvMTCQ7rLt67" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-external-link-alt"></i> Open in Maps
              </a>
            </div>
            <div className="footer-map-frame">
              <iframe
                title="Nittambuwa Branch Map"
                src="https://maps.google.com/maps?q=No.+6+Kandy+Road+Nawagamuwa+Nittambuwa+Sri+Lanka&output=embed&z=15"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="footer-map-item">
            <div className="footer-map-label">
              <i className="fas fa-store"></i>
              <span>Negombo Branch</span>
              <a href="https://maps.app.goo.gl/a6jwzMTz1SapFEYn9" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-external-link-alt"></i> Open in Maps
              </a>
            </div>
            <div className="footer-map-frame">
              <iframe
                title="Negombo Branch Map"
                src="https://maps.google.com/maps?q=Negombo+Sri+Lanka&output=embed&z=14"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} ECW Pvt Ltd. All rights reserved.</p>
          <p>Designed with <i className="fas fa-heart" style={{ color: '#e74c3c' }}></i> for quality interiors</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
