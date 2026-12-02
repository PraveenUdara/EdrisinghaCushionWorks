import React, { useState } from 'react';
import './Testimonials.css';

const videos = [
  '/feedback/AQNFZHsa9lQaCd6gyP0inpXaVxRIfCrPURvnYuhRtcc55F_LrgAR_AvOS1FwNcyS4p336NEVPrctAxHtFXjXBiECGD50rgv9kSVU_19QvCuV6Q.mp4',
  '/feedback/AQNj7psVpPUo4uWo087VET0gp2_uuh5xsgHLl9U7LDLa8hLNSUf2cM8DH3aA0m6o1A91p83PnwWJSsG-z06c3T01zjNstf99tcVlzd6rKALo4A.mp4',
  '/feedback/AQO615ztTBQW1_ft1E2C8vsXKzTOsSY4OozrN3TLtuAWzLauiTqVEcbTTABTmE6OZDodDV-_xcIrrD0wJoxlNliexysIs_Tx3egcFnxKefIYNw.mp4',
  '/feedback/AQPMsVEOSWntWczycZ46Gjfl7-doZTRLZnv6m68SkhsHFwWCTdWCXRpkkd94zQxDOAmpopeNyUolN2zALT994rrwmwn926qEwdJxnLULJKcJSw.mp4',
  '/feedback/AQPOduMv4o5CoTlrcndRTTIAiG1suXE1W20jc1H3bNAxU53AXXRlHuaXpzWQp606qG_SVkVIp7RgPLgtbZr0Uhmm5j1nRynZayllUwTSI2lqsw.mp4',
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState('');

  const prev = () => {
    setDirection('left');
    setTimeout(() => {
      setCurrent((c) => (c === 0 ? videos.length - 1 : c - 1));
      setDirection('');
    }, 50);
  };

  const next = () => {
    setDirection('right');
    setTimeout(() => {
      setCurrent((c) => (c === videos.length - 1 ? 0 : c + 1));
      setDirection('');
    }, 50);
  };

  const getPosition = (index) => {
    if (index === current) return 'center';
    const diff = (index - current + videos.length) % videos.length;
    if (diff === 1) return 'right';
    if (diff === videos.length - 1) return 'left';
    return 'hidden';
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-tag">Client Feedback</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Real video testimonials from satisfied customers across Sri Lanka.
          </p>
        </div>

        <div className="video-carousel">
          <button className="carousel-arrow left" onClick={prev} aria-label="Previous video">
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="video-stack">
            {videos.map((src, i) => {
              const pos = getPosition(i);
              return (
                <div
                  key={i}
                  className={`video-card ${pos} ${direction}`}
                  style={{ zIndex: pos === 'center' ? 10 : pos === 'left' || pos === 'right' ? 5 : 1 }}
                >
                  <video
                    src={src}
                    controls
                    playsInline
                    preload="metadata"
                    className="video-player"
                  />
                </div>
              );
            })}
          </div>

          <button className="carousel-arrow right" onClick={next} aria-label="Next video">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <div className="carousel-dots">
          {videos.map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === current ? 'active' : ''}`}
              onClick={() => {
                setDirection(i > current ? 'right' : 'left');
                setTimeout(() => {
                  setCurrent(i);
                  setDirection('');
                }, 50);
              }}
              aria-label={`Go to video ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
