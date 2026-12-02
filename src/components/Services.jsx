import React from 'react';
import './Services.css';

const services = [
  {
    icon: 'fas fa-car',
    title: 'Car Seat Upholstery',
    desc: 'Full car seat re-upholstery and cushion work using premium leather, fabric, and foam. Custom designs to match your style.',
    features: ['Leather & fabric options', 'Custom foam padding', 'Front & rear seats', 'Headrest covers'],
    color: '#8B6914',
  },
  {
    icon: 'fas fa-shuttle-van',
    title: 'Van Interior Cushions',
    desc: 'Complete van interior cushion and seating solutions — ideal for passenger vans, minivans, and commercial vehicles.',
    features: ['Bench seat cushions', 'Side panel padding', 'Custom fit', 'Durable materials'],
    color: '#6B4F0E',
  },
  {
    icon: 'fas fa-bus',
    title: 'Bus Seat Upholstery',
    desc: 'Professional bus seat cushion replacement and upholstery for public transport, school buses, and private coaches.',
    features: ['Bulk seat work', 'Heavy-duty fabric', 'Foam replacement', 'Quick turnaround'],
    color: '#C9A84C',
  },
  {
    icon: 'fas fa-paint-roller',
    title: 'Interior Design & Trim',
    desc: 'Full vehicle interior makeovers including door panels, roof lining, dashboard trim, and decorative stitching.',
    features: ['Door panel lining', 'Roof lining', 'Dashboard trim', 'Custom stitching'],
    color: '#8B6914',
  },
  {
    icon: 'fas fa-tools',
    title: 'Cushion Repair & Restoration',
    desc: 'Restore worn-out or damaged vehicle cushions back to their original comfort and appearance at an affordable cost.',
    features: ['Foam restoration', 'Fabric patching', 'Stitching repair', 'Color matching'],
    color: '#6B4F0E',
  },
  {
    icon: 'fas fa-star',
    title: 'Custom Luxury Interiors',
    desc: 'Premium bespoke interior packages for luxury cars and VIP vehicles with high-end materials and finishing.',
    features: ['Genuine leather', 'Contrast stitching', 'Embroidery', 'VIP finish'],
    color: '#C9A84C',
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header">
          <span className="section-tag">Our Services</span>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            From single cushion modifications to complete vehicle interior transformations,
            we deliver exceptional craftsmanship tailored to your vehicle.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon" style={{ background: `linear-gradient(135deg, ${service.color}, ${service.color}cc)` }}>
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className="service-features">
                {service.features.map((f, j) => (
                  <li key={j}>
                    <i className="fas fa-check"></i>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="service-cta">
                Get a Quote <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
