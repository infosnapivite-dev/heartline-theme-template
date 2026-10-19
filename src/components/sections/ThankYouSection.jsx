import React from 'react';

export default function ThankYouSection() {
  return (
    <footer id="thankyou-section" className="thankyou-section-wrapper select-none">
      {/* Delicate Ornamental Divider */}
      <div id="thankyou-divider" className="thankyou-divider">
        <span className="thankyou-divider-line" />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#780C16" className="thankyou-heart-icon">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span className="thankyou-divider-line" />
      </div>

      {/* Calligraphic Script Title */}
      <h2 id="thankyou-title" className="thankyou-title">
        Thank You
      </h2>

      {/* Minimal Heartfelt Note */}
      <p id="thankyou-note" className="thankyou-note">
        For being a cherished part of our lives, our story, and our journey into forever.
      </p>

      {/* Couple Sign-off */}
      <p id="thankyou-couple" className="thankyou-couple">
        Aarav & Diya
      </p>

      {/* Date & Location */}
      <p id="thankyou-meta" className="thankyou-meta">
        08 . 12 . 2026 • Udaipur, Rajasthan
      </p>
    </footer>
  );
}
