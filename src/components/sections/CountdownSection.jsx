import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    id: 1,
    src: '/images/couple-color-arch.jpg',
    alt: 'Aarav & Diya — Sunset Romance',
  },
  {
    id: 2,
    src: '/images/couple-gallery-2.jpg',
    alt: 'Aarav & Diya — Royal Moments',
  },
  {
    id: 3,
    src: '/images/couple-gallery-3.jpg',
    alt: 'Aarav & Diya — Together Forever',
  },
  {
    id: 4,
    src: '/images/couple-bw-1.jpg',
    alt: 'Aarav & Diya — Sacred Bond',
  },
  {
    id: 5,
    src: '/images/couple-bw-2.jpg',
    alt: 'Aarav & Diya — Love & Joy',
  },
];

export default function CountdownSection() {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);
  const touchStartX = useRef(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 152,
    hours: 5,
    minutes: 18,
    seconds: 18,
  });

  // Preload all gallery images for instant seamless transitions
  useEffect(() => {
    GALLERY_ITEMS.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) handleNext();
    else if (diff < -40) handlePrev();
  };

  useEffect(() => {
    const targetDate = new Date('2026-12-08T11:00:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="countdown-section-wrapper select-none">
      {/* Curved Arch SVG Text */}
      <div className="arch-text-svg">
        <svg style={{ width: '100%', height: '100%', overflow: 'visible' }} viewBox="0 0 320 60">
          <defs>
            <path
              id="quote-arch-path"
              d="M 30 52 Q 160 8 290 52"
              fill="none"
            />
          </defs>
          <text style={{ fontFamily: 'var(--font-royal, serif)', fontSize: '11.5px', fill: '#780C16', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>
            <textPath href="#quote-arch-path" startOffset="50%" textAnchor="middle">
              TWO SOULS, ONE HEART • BOUND BY SACRED VOWS
            </textPath>
          </text>
        </svg>
      </div>

      {/* Convex-Arched Gallery Carousel Frame */}
      <div
        id="arch-photo-frame"
        className="arch-photo-frame"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="arch-photo-inner">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentPhotoIdx}
              src={GALLERY_ITEMS[currentPhotoIdx].src}
              alt={GALLERY_ITEMS[currentPhotoIdx].alt}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="arch-photo-img"
              loading="eager"
              decoding="sync"
            />
          </AnimatePresence>

          {/* Vignette Gradient Overlay at Bottom */}
          <div className="arch-gallery-vignette" />

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="arch-gallery-arrow arch-gallery-arrow-left"
            aria-label="Previous photo"
          >
            <ChevronLeft size={18} strokeWidth={2.4} />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            className="arch-gallery-arrow arch-gallery-arrow-right"
            aria-label="Next photo"
          >
            <ChevronRight size={18} strokeWidth={2.4} />
          </button>

          {/* Bottom Pagination Dots */}
          <div className="arch-gallery-dots">
            {GALLERY_ITEMS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentPhotoIdx(idx);
                }}
                className={`arch-gallery-dot ${idx === currentPhotoIdx ? 'active' : ''}`}
                aria-label={`Photo ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Countdown Lockup ("we will say I Do in...") */}
      <div id="countdown-block" className="countdown-lockup-box">
        {/* Soft Watermark "love" in blush */}
        <div className="watermark-da">
          love
        </div>

        {/* Script header */}
        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <p style={{ fontFamily: 'var(--font-script)', fontSize: '30px', color: '#780C16', lineHeight: 1 }}>
            we will say
          </p>
        </div>

        {/* Live Countdown Numerals (e.g. 152 : 5 : 18 : 18) */}
        <div className="countdown-timer-grid">
          {/* Days */}
          <div className="countdown-digit-col">
            <span className="countdown-digit-val">
              {timeLeft.days}
            </span>
            <span className="countdown-digit-lbl">
              days
            </span>
          </div>

          <span className="countdown-colon-sep">:</span>

          {/* Hours */}
          <div className="countdown-digit-col">
            <span className="countdown-digit-val">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="countdown-digit-lbl">
              hours
            </span>
          </div>

          <span className="countdown-colon-sep">:</span>

          {/* Minutes */}
          <div className="countdown-digit-col">
            <span className="countdown-digit-val">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="countdown-digit-lbl">
              mins
            </span>
          </div>

          <span className="countdown-colon-sep">:</span>

          {/* Seconds */}
          <div className="countdown-digit-col">
            <span className="countdown-digit-val">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="countdown-digit-lbl">
              secs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
