import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    branch: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', phone: '', branch: '', service: '', message: '' });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-header">
          <span className="section-tag">Contact Us</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Ready to transform your space? Reach out to us and our team will
            get back to you with a personalised quote.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info Side */}
          <div className="contact-info">
            <div className="info-card">
              <h3>Head Office – Nittambuwa</h3>
              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-map-marker-alt"></i></div>
                  <div>
                    <strong>Address</strong>
                    <span>No. 6, Kandy Road, Nawagamuwa, Nittambuwa (near Pasyala), Sri Lanka</span>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-phone"></i></div>
                  <div>
                    <strong>Landline</strong>
                    <a href="tel:0332286729">033 228 67 29</a>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-mobile-alt"></i></div>
                  <div>
                    <strong>Hotline (Miss. Nilupa)</strong>
                    <a href="tel:0770103434">077 010 34 34</a>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-mobile-alt"></i></div>
                  <div>
                    <strong>Hotline</strong>
                    <a href="tel:0770103424">077 010 34 24</a>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-envelope"></i></div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:ecw.pvt@gmail.com">ecw.pvt@gmail.com</a>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><i className="fas fa-clock"></i></div>
                  <div>
                    <strong>Working Hours</strong>
                    <span>Mon–Sat: 8:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <a href="https://www.facebook.com/ecwpvtltd" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/edirisinghacushionworks_/" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.tiktok.com/@edirisinghacushionworks" target="_blank" rel="noopener noreferrer" className="social-link tiktok">
                  <i className="fab fa-tiktok"></i>
                </a>
                <a href="https://www.youtube.com/@edirisinghecushionworks" target="_blank" rel="noopener noreferrer" className="social-link youtube">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="https://wa.me/94770103434" target="_blank" rel="noopener noreferrer" className="social-link whatsapp">
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>

            <div className="quick-contact">
              <h4>Quick Contact</h4>
              <div className="quick-btns">
                <a href="tel:0770103434" className="quick-btn call">
                  <i className="fas fa-phone"></i>
                  Call Main Branch
                </a>
                <a href="https://wa.me/94770103434" target="_blank" rel="noopener noreferrer" className="quick-btn wa">
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="success-msg">
                <i className="fas fa-check-circle"></i>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will contact you shortly.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Send Us a Message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+94 77 000 0000"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="branch">Nearest Branch</label>
                    <select id="branch" name="branch" value={form.branch} onChange={handleChange}>
                      <option value="">Select a branch</option>
                      <option value="nittambuwa">Nittambuwa (Head Office)</option>
                      <option value="negombo">Negombo</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Required</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a service</option>
                    <option value="car-seat">Car Seat Upholstery</option>
                    <option value="van-interior">Van Interior Cushions</option>
                    <option value="bus-seat">Bus Seat Upholstery</option>
                    <option value="interior-trim">Interior Design & Trim</option>
                    <option value="repair">Cushion Repair & Restoration</option>
                    <option value="luxury">Custom Luxury Interiors</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project or requirements..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <i className="fas fa-paper-plane"></i>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
