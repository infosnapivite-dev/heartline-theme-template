import React from 'react';

/**
 * OpeningSplash — Redesigned Royal Wedding Invitation Opening Page
 * - Full-bleed luxury editorial layout (NO CARD CONTAINER)
 * - Authentic theme palette: Cream (#FAF7F5), Royal Burgundy (#780C16), Gold (#C5A059), Charcoal (#2B2B2B)
 * - Intertwined royal crest & monogram, high-fashion typography, and refined CTA
 * - Part of the unified single wide panoramic canvas
 */
export default function OpeningSplash({ onTriggerOpen, isOpening }) {
  return (
    <div
      className="opening-full-page gpu-accelerated"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Background Ambient Multi-Size Watermarks Layer */}
      <div className="opening-ambient-watermarks" aria-hidden="true">
        <span className="opening-wm opening-wm-love">Love</span>
        <span className="opening-wm opening-wm-always">Always</span>
        <span className="opening-wm opening-wm-monogram">A &amp; D</span>
        <span className="opening-wm opening-wm-soulmates">Soulmates</span>
        <span className="opening-wm opening-wm-together">Together</span>
        <span className="opening-wm opening-wm-devotion">Devotion</span>
        <span className="opening-wm opening-wm-eternity">Eternity</span>
      </div>

      {/* Center Section: Core Invitation Lockup */}
      <div className="opening-main-lockup">
        {/* Soft Watermark Script "Forever" in background */}
        <div className="opening-watermark-bg" aria-hidden="true">
          Forever
        </div>
        {/* Calligraphic introductory lead */}
        <p className="opening-calligraphy-leadin">
          Together with our families
        </p>

        {/* Grand Couple Names Hero */}
        <h1 className="opening-names-hero">
          Aarav &amp; Diya
        </h1>

        {/* Ornamental divider with golden diamond gem */}
        <div className="opening-ornamental-divider">
          <span className="opening-divider-line" />
          <span className="opening-divider-gem">✦</span>
          <span className="opening-divider-line" />
        </div>

        {/* Romantic quote */}
        <p className="opening-vow-text">
          Two lives, two hearts, joined in friendship, united forever in love.
        </p>

        {/* Date and Palace Location */}
        <div className="opening-date-block">
          <p className="opening-date-main">
            08 • DECEMBER • 2026
          </p>
          <p className="opening-venue-sub">
            The Leela Palace • Udaipur
          </p>
        </div>
      </div>

      {/* Bottom Section: Royal Pill CTA Button */}
      <div className="opening-cta-block">
        <button
          type="button"
          onClick={onTriggerOpen}
          disabled={isOpening}
          className="opening-royal-btn"
          aria-label="Open Royal Wedding Invitation"
        >
          <span className="opening-btn-text">Open Invitation</span>
          <span className="opening-btn-icon">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>

        <p className="opening-tap-hint">
          Tap to unveil our celebration
        </p>
      </div>
    </div>
  );
}
