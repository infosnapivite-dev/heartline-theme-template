import React from 'react';
import { MapPin } from 'lucide-react';

export default function VenueCardSection() {
  const handleOpenMap = () => {
    const query = encodeURIComponent('The Leela Palace Udaipur Lake Pichola Rajasthan India');
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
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
        >
          <span>View on Google Maps</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
