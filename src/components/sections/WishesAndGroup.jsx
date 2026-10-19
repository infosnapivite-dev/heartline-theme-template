import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../../utils/audioSynth';

import w1 from '../../assets/w1.png';
import w2 from '../../assets/w2.png';
import w3 from '../../assets/w3.png';
import w4 from '../../assets/w4.png';

const WARDROBE_ITEMS = [
  {
    id: 1,
    src: w1,
    title: 'Mehendi & Welcome',
    subtitle: 'Powder Blue & Shimmer Pastels',
    colors: ['#8EB8DC', '#D8E7F3', '#6696C2'],
  },
  {
    id: 2,
    src: w2,
    title: 'Sangeet & Glitz',
    subtitle: 'Royal Wine Plum & Velvet Gold',
    colors: ['#4E142B', '#D4AF37', '#1E1B1E'],
  },
  {
    id: 3,
    src: w3,
    title: 'Cocktail Soirée',
    subtitle: 'Midnight Sapphire & Black Tie',
    colors: ['#1C377B', '#0E1F4D', '#9EB6E8'],
  },
  {
    id: 4,
    src: w4,
    title: 'The Royal Wedding',
    subtitle: 'Imperial Rani & Royal Brocade',
    colors: ['#9E1B4E', '#D4AF37', '#1F3A70'],
  },
];

export default function WishesAndGroup() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === WARDROBE_ITEMS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? WARDROBE_ITEMS.length - 1 : prev - 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) handleNext();
    else if (diff < -40) handlePrev();
  };

  const handleJoinTelegram = () => {
    romanticAudio.playChime();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#780C16', '#C5A059', '#FAF7F5'],
    });
    window.open('https://t.me/', '_blank');
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.94,
      transition: { duration: 0.22, ease: 'easeIn' },
    }),
  };

  const currentItem = WARDROBE_ITEMS[currentIndex];

  return (
    <section className="finale-section-wrapper select-none">
      {/* Main Crimson Textured Section */}
      <div id="finale-section-card" className="finale-content-card" style={{ paddingBottom: '48px' }}>
        {/* Paper Texture Overlay */}
        <div className="finale-paper-overlay" />

        <div id="wishes-block" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Header Lockup */}
          <div style={{ textAlign: 'center', marginBottom: '14px' }}>
            <h3 className="finale-header-title" style={{ fontSize: '26px', letterSpacing: '0.18em', margin: '0 auto 4px', lineHeight: 1.1 }}>
              Wardrobe
            </h3>
            <p style={{
              fontFamily: "var(--font-luxury-sans, 'Tenor Sans', sans-serif)",
              fontSize: '9.5px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(250, 247, 245, 0.78)',
              fontWeight: 500,
            }}>
              Celebration Attire Guide
            </p>
          </div>

          {/* Carousel Stage Card */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '310px',
              height: '310px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              overflow: 'hidden',
              borderRadius: '16px',
              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.2) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18), 0 8px 24px rgba(0,0,0,0.25)',
              padding: '12px 10px 14px',
            }}
          >
            {/* Left Nav Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous outfit"
              style={{
                position: 'absolute',
                left: '8px',
                top: '42%',
                transform: 'translateY(-50%)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(250, 247, 245, 0.22)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                color: '#FAF7F5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
                transition: 'all 0.2s ease',
              }}
            >
              <ChevronLeft size={18} strokeWidth={2.4} />
            </button>

            {/* Right Nav Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next outfit"
              style={{
                position: 'absolute',
                right: '8px',
                top: '42%',
                transform: 'translateY(-50%)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(250, 247, 245, 0.22)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                color: '#FAF7F5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
                transition: 'all 0.2s ease',
              }}
            >
              <ChevronRight size={18} strokeWidth={2.4} />
            </button>

            {/* Slide Illustration Content */}
            <div style={{ position: 'relative', width: '100%', height: '215px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentItem.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <img
                    src={currentItem.src}
                    alt={currentItem.title}
                    loading="eager"
                    decoding="sync"
                    style={{
                      maxHeight: '210px',
                      maxWidth: '175px',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 12px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35))',
                      userSelect: 'none',
                      WebkitUserDrag: 'none',
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Event Name & Palette Info */}
            <div style={{
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: "var(--font-calligraphy, 'Pinyon Script', cursive)",
                fontSize: '23px',
                color: '#FAF7F5',
                letterSpacing: '0.02em',
                marginBottom: '1px',
                lineHeight: 1.15,
              }}>
                {currentItem.title}
              </p>
              <p style={{
                fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
                fontSize: '13px',
                fontStyle: 'italic',
                color: 'rgba(250, 247, 245, 0.85)',
                letterSpacing: '0.02em',
                marginBottom: '6px',
              }}>
                {currentItem.subtitle}
              </p>

              {/* Palette Color Swatches */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {currentItem.colors.map((c, i) => (
                  <span
                    key={i}
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: c,
                      border: '1px solid rgba(255, 255, 255, 0.45)',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                    }}
                    title={c}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px' }}>
            {WARDROBE_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to ${item.title}`}
                style={{
                  width: idx === currentIndex ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  backgroundColor: idx === currentIndex ? '#FAF7F5' : 'rgba(250, 247, 245, 0.35)',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Overlapping Bottom White Button: "RSVP" */}
        <button
          id="invitation-finale-anchor"
          type="button"
          onClick={handleJoinTelegram}
          className="finale-join-btn"
        >
          <span>RSVP</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
    </section>
  );
}
