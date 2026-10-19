import React from 'react';

export default function HeroSection() {
  return (
    <section className="hero-container select-none">
      {/* Background Watermark Script "yes" */}
      <div className="watermark-yes">
        yes
      </div>

      {/* Couple Names */}
      <h1 className="names-lockup">
        Aarav &amp; Diya
      </h1>

      {/* Tilted Calligraphic Sub-caption */}
      <p className="hero-subtitle">
        We're Getting Married!
      </p>

      {/* Dual Floating Photo Cards */}
      <div className="photos-wrapper">
        {/* Side-by-side Floating B&W Couple Photo Cards */}
        <div className="photos-row">
          {/* Left Floating Card: candid embrace */}
          <div className="floating-card floating-card-left">
            <img
              src="/images/couple-bw-1.jpg"
              alt="Aarav & Diya"
              loading="eager"
              decoding="sync"
              className="floating-card-img"
            />
          </div>

          {/* Right Floating Card: outdoors couple */}
          <div className="floating-card floating-card-right">
            <img
              src="/images/couple-bw-2.jpg"
              alt="Aarav & Diya celebrating"
              loading="eager"
              decoding="sync"
              className="floating-card-img"
            />
          </div>
        </div>
      </div>

      {/* Centered Invitation Greeting Copy */}
      <p className="hero-greeting-copy">
        Together with our families, we joyfully request the pleasure of your company to celebrate our royal wedding union!
      </p>
    </section>
  );
}
