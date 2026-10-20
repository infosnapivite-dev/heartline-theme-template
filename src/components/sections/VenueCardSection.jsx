import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VenueCardSection() {
  const [isNavigating, setIsNavigating] = useState(false);

  const handleOpenMap = () => {
    if (isNavigating) return;
    setIsNavigating(true);

    const query = encodeURIComponent('The Leela Palace Udaipur Lake Pichola Rajasthan India');
    setTimeout(() => {
      window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    }, 280);

    setTimeout(() => {
      setIsNavigating(false);
    }, 900);
  };

  return (
    <section className="venue-section-wrapper select-none">
      {/* Crimson Inset Card */}
      <div id="venue-card-block" className="venue-card-inner">
        {/* Paper Texture Overlay */}
        <div className="venue-paper-overlay" />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 className="venue-header-title">
            Celebrate With Us
          </h3>

          <div className="venue-location-tag">
            <MapPin size={14} color="rgba(255,255,255,0.85)" />
            <span>ROYAL VENUE</span>
          </div>

          <p className="venue-address-text">
            The Leela Palace
            <br />
            Lake Pichola, Udaipur, Rajasthan, India
          </p>
        </div>

        {/* Overlapping CTA Button Straddling Bottom */}
        <button
          type="button"
          onClick={handleOpenMap}
          className="venue-map-btn"
          aria-label="Get directions to The Leela Palace on Google Maps"
        >
          <span>Direction</span>
          <span className="venue-direction-icon-wrapper" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            {isNavigating && (
              <motion.span
                initial={{ scale: 0.6, opacity: 0.9 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(120, 12, 22, 0.4)',
                  pointerEvents: 'none',
                }}
              />
            )}
            <motion.span
              animate={isNavigating ? 'clicked' : 'idle'}
              variants={{
                idle: { scale: 1, rotate: 0, x: 0, y: 0 },
                clicked: {
                  scale: [1, 0.7, 1.45, 1.1, 1],
                  rotate: [0, -25, 45, 12, 0],
                  x: [0, -3, 6, 2, 0],
                  y: [0, 3, -6, -2, 0],
                  transition: {
                    duration: 0.65,
                    ease: [0.34, 1.56, 0.64, 1],
                  },
                },
              }}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Navigation
                size={13}
                style={{
                  color: '#780C16',
                  fill: 'rgba(120, 12, 22, 0.16)',
                  transform: 'rotate(0deg)',
                  transition: 'color 0.2s ease',
                }}
              />
            </motion.span>
          </span>
        </button>
      </div>
    </section>
  );
}
