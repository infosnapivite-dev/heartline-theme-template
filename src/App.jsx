import React, { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { CustomEase } from 'gsap/CustomEase';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';

import IPhoneFrame from './components/Chassis/IPhoneFrame';
import OpeningSplash from './components/animations/OpeningSplash';
import ScrollHeartPath from './components/animations/ScrollHeartPath';
import HeroSection from './components/sections/HeroSection';
import AugustDateStrip from './components/sections/AugustDateStrip';
import TimelineSection from './components/sections/TimelineSection';
import VenueCardSection from './components/sections/VenueCardSection';
import CountdownSection from './components/sections/CountdownSection';
import WishesAndGroup from './components/sections/WishesAndGroup';
import ThankYouSection from './components/sections/ThankYouSection';
import { useLenisGsapSync } from './hooks/useLenisGsapSync';
import { romanticAudio } from './utils/audioSynth';
import { createSprinkleEmitter } from './utils/sprinkles';

import './styles/iphone-mockup.css';
import './App.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, CustomEase);

// CustomEase curve that significantly slows down during progress 0.33 to 0.67 (the heart loop shape)
// Part 1: (0,0) -> (0.22, 0.333) normal glide to the start of the heart flourish
// Part 2: (0.22, 0.333) -> (0.76, 0.672) slow, graceful trace through the heart lobes (~2.4x slower)
// Part 3: (0.76, 0.672) -> (1, 1) smooth exit across seam into Date 8 box
CustomEase.create(
  'heartShapeSlowEase',
  'M0,0 C0.08,0.12 0.14,0.26 0.22,0.333 C0.38,0.43 0.58,0.56 0.76,0.672 C0.84,0.76 0.92,0.92 1,1'
);

// Helper function to build the continuous single-line heart flourish matching user's exact SVG path
function generateReferenceHeartPath(W, targetX, targetY) {
  // User's exact vector path bounds: X in [52, 912] (dx=860), Y in [46, 278] (dy=232)
  const x_start = 22.0;
  const scale = (W - x_start) / 860.0;
  const y_top = 405.0; // Comfortably centered between date/venue (y ~ 370) and CTA button (y ~ 535)

  const tx = (x) => Math.round((x_start + (x - 52.0) * scale) * 10) / 10;
  const ty = (y) => Math.round((y_top + (y - 46.0) * scale) * 10) / 10;

  const startX = tx(52);
  const startY = ty(278);

  // User's exact 9 Bezier Segments:
  const seg1 = `M ${startX} ${startY} C ${tx(50)} ${ty(252)}, ${tx(70)} ${ty(216)}, ${tx(128)} ${ty(198)}`;
  const seg2 = `C ${tx(220)} ${ty(170)}, ${tx(420)} ${ty(188)}, ${tx(620)} ${ty(228)}`;
  const seg3 = `C ${tx(572)} ${ty(176)}, ${tx(546)} ${ty(126)}, ${tx(558)} ${ty(84)}`;
  const seg4 = `C ${tx(568)} ${ty(48)}, ${tx(608)} ${ty(46)}, ${tx(632)} ${ty(86)}`;
  const seg5 = `C ${tx(638)} ${ty(96)}, ${tx(642)} ${ty(108)}, ${tx(644)} ${ty(122)}`;
  const seg6 = `C ${tx(647)} ${ty(106)}, ${tx(656)} ${ty(88)}, ${tx(674)} ${ty(72)}`;
  const seg7 = `C ${tx(700)} ${ty(48)}, ${tx(734)} ${ty(58)}, ${tx(730)} ${ty(98)}`;
  const seg8 = `C ${tx(724)} ${ty(140)}, ${tx(670)} ${ty(192)}, ${tx(616)} ${ty(230)}`;
  const seg9 = `C ${tx(704)} ${ty(274)}, ${tx(826)} ${ty(270)}, ${tx(912)} ${ty(212)}`;

  // Continuous extension into Panel 2's Number 8 box at (targetX, targetY):
  const seamY = ty(212);
  const segConnect = `C ${Math.round(W + 35)} ${Math.round(seamY - 6)}, ${Math.round(W + (targetX - W) * 0.45)} ${Math.round(targetY - 26)}, ${targetX} ${targetY}`;

  const d = `${seg1} ${seg2} ${seg3} ${seg4} ${seg5} ${seg6} ${seg7} ${seg8} ${seg9} ${segConnect}`;

  return {
    startX,
    startY,
    d,
  };
}

// Default initial measurements for instant frame-1 rendering (393px standard)
const INIT_W = 393;
const INIT_TARGET_X = INIT_W + 110;
const INIT_TARGET_Y = 535;
const initResult = generateReferenceHeartPath(INIT_W, INIT_TARGET_X, INIT_TARGET_Y);

export default function App() {
  const scrollContainerRef = useRef(null);
  const contentRef = useRef(null);
  const panoramicTrackRef = useRef(null);
  const openingPanelRef = useRef(null);
  const connectingHeartRef = useRef(null);
  const connectingPathRef = useRef(null);
  const sprinkleCanvasRef = useRef(null);
  const sprinkleEmitterRef = useRef(null);

  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const isOpeningOrOpenedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [connectingPathD, setConnectingPathD] = useState(initResult.d);
  const [connectingPathLength, setConnectingPathLength] = useState(1200);
  const [startCoords, setStartCoords] = useState({ x: initResult.startX, y: initResult.startY });

  useEffect(() => {
    isOpeningOrOpenedRef.current = isOpening || isOpened;
  }, [isOpening, isOpened]);

  // Sync Lenis smooth scrolling with GSAP ScrollTrigger (paused until invitation opened)
  useLenisGsapSync(scrollContainerRef, isOpened);

  // Measure and construct the continuous SVG thread bridging Opening Page to Date 8 box
  const measureConnectingPath = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const W = container.clientWidth || 393;
    const date8El = document.getElementById('august-date-8');
    const mainContent = document.getElementById('main-scroll-content');

    let d8CenterX = Math.round(W * 0.28);
    let d8CenterY = 535;

    if (date8El && mainContent) {
      let top = 0;
      let left = 0;
      let curr = date8El;
      while (curr && curr !== mainContent && curr !== document.body) {
        top += curr.offsetTop || 0;
        left += curr.offsetLeft || 0;
        curr = curr.offsetParent;
      }
      d8CenterX = Math.round(left + (date8El.offsetWidth || 74) / 2);
      d8CenterY = Math.round(top + (date8El.offsetHeight || 68) / 2);
    }

    const targetX = W + d8CenterX;
    const targetY = d8CenterY;

    const result = generateReferenceHeartPath(W, targetX, targetY);
    setStartCoords({ x: result.startX, y: result.startY });
    setConnectingPathD(result.d);

    // Measure exact length and keep path 100% hidden until the heart moves
    requestAnimationFrame(() => {
      const pathEl = document.getElementById('panoramic-connecting-path');
      if (pathEl) {
        const len = pathEl.getTotalLength() || 800;
        setConnectingPathLength(len);
        if (!isOpeningOrOpenedRef.current) {
          pathEl.style.strokeDasharray = `${len} ${len * 2}`;
          pathEl.style.strokeDashoffset = `${len}`;
          pathEl.style.opacity = '0';
          pathEl.style.visibility = 'hidden';
        }
      }
    });
  }, []);

  // Initialize and mount luxury sprinkle particle emitter
  useEffect(() => {
    if (sprinkleCanvasRef.current) {
      sprinkleEmitterRef.current = createSprinkleEmitter(sprinkleCanvasRef.current);
    }
    return () => {
      sprinkleEmitterRef.current?.destroy();
    };
  }, [connectingPathD, isOpened]);

  useEffect(() => {
    measureConnectingPath();
    const timer = setTimeout(() => {
      measureConnectingPath();
      sprinkleEmitterRef.current?.resize();
    }, 120);

    const handleResize = () => {
      measureConnectingPath();
      sprinkleEmitterRef.current?.resize();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [measureConnectingPath]);

  const handleOpened = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setIsOpened(true);
    setIsOpening(false);
    setTimeout(() => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new CustomEvent('refresh-heart-path'));
    }, 150);
  }, []);

  // Synchronized Panoramic Slide: Opening Page slides left, Home Page slides in from right,
  // while the line path is dynamically drawn in real-time directly behind the gliding heart!
  const handleTriggerOpen = useCallback(() => {
    if (isOpening || isOpened) return;
    setIsOpening(true);

    // Audio effects
    romanticAudio.playHeartBeat();
    setTimeout(() => {
      romanticAudio.playChime();
    }, 400);

    // Celebration confetti
    confetti({
      particleCount: 38,
      spread: 65,
      origin: { y: 0.62 },
      colors: ['#780C16', '#C5A059', '#FAF7F5', '#E6DCD8']
    });

    let lastEmitTime = 0;
    sprinkleEmitterRef.current?.start();

    const pathEl = document.getElementById('panoramic-connecting-path') || connectingPathRef.current;
    const totalLen = pathEl ? pathEl.getTotalLength() : connectingPathLength;

    if (pathEl) {
      pathEl.style.opacity = '1';
      pathEl.style.visibility = 'visible';
      pathEl.style.strokeDasharray = `${totalLen} ${totalLen * 2}`;
      pathEl.style.strokeDashoffset = `${totalLen}`;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (pathEl) {
          pathEl.style.strokeDashoffset = '0';
        }
        sprinkleEmitterRef.current?.stop();
        handleOpened();
      }
    });

    // 2. Burgundy heart glides along continuous connecting path across the seam into Date 8 box
    // Total duration: 3.5s with 'heartShapeSlowEase' so the heart gracefully slows down ~2.5x while tracing the heart shape loop!
    // Both heart position, path strokeDashoffset, and stardust sprinkles are driven by the exact same eased progress.
    if (connectingHeartRef.current && connectingPathD && pathEl && totalLen > 0) {
      const heartEl = connectingHeartRef.current;
      const progressProxy = { p: 0 };

      tl.to(progressProxy, {
        p: 1,
        duration: 3.5,
        ease: 'heartShapeSlowEase',
        onUpdate: () => {
          const p = Math.max(0, Math.min(1, progressProxy.p));
          const dist = p * totalLen;
          const pt = pathEl.getPointAtLength(dist);

          // Lock heart position to the exact tip of the drawn path
          heartEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

          // Strictly sync path stroke creation with heart's exact position
          pathEl.style.strokeDashoffset = `${Math.max(0, totalLen - dist)}`;

          const now = Date.now();
          if (now - lastEmitTime >= 30) {
            lastEmitTime = now;
            sprinkleEmitterRef.current?.emit(pt.x, pt.y, 2);
          }
        },
      }, 0);
    }

    // 3. Panoramic track slide:
    // Held steady on Opening Page while the guest watches the heart create the heart loop,
    // then smoothly slides left as the heart heads toward the seam and into Date 8 box!
    if (panoramicTrackRef.current) {
      tl.to(panoramicTrackRef.current, {
        xPercent: -50,
        duration: 1.5,
        ease: 'power2.inOut',
      }, 2.0);
    }
  }, [isOpening, isOpened, connectingPathD, connectingPathLength, handleOpened]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    romanticAudio.isMuted = nextMuted;
    if (!nextMuted) {
      romanticAudio.playChime();
    }
  };

  return (
    <div className="desktop-viewport-container">
      <IPhoneFrame>
        <main
          id="mockup-scroll-container"
          ref={scrollContainerRef}
          className={`inner-app-scroll relative bg-[#FAF7F5] ${isOpened ? 'overflow-y-auto' : 'overflow-hidden'}`}
          style={{
            overflowY: isOpened ? 'auto' : 'hidden',
            overflowX: 'hidden',
          }}
        >
          {/* Subtle Ambient Audio Toggle Button */}
          <button
            type="button"
            onClick={toggleSound}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-[#FAF7F5]/85 backdrop-blur-sm border border-[#780C16]/20 flex items-center justify-center text-[#780C16] shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Unified Panoramic Double-Page Track (Single wide page layout) */}
          <div
            ref={panoramicTrackRef}
            className="panoramic-slider-track"
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: isOpened ? '100%' : '200%',
              height: isOpened ? 'auto' : '100%',
              position: 'relative',
              transform: isOpened ? 'none' : 'translateX(0%)',
              willChange: 'transform',
              backgroundColor: '#FAF7F5',
            }}
          >
            {/* Master Continuous Connecting SVG Ribbon (Bridging Opening Page to Date 8 box) */}
            {!isOpened && connectingPathD && (
              <svg
                className="panoramic-connecting-svg"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  zIndex: 35,
                  overflow: 'visible',
                }}
              >
                <defs>
                  <filter id="panoramicHeartGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#780C16" floodOpacity="0.4" />
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#C5A059" floodOpacity="0.25" />
                  </filter>
                </defs>

                {/* The Continuous Crimson Ribbon Path — Dynamically drawn together with the heart */}
                <path
                  ref={connectingPathRef}
                  id="panoramic-connecting-path"
                  d={connectingPathD}
                  fill="none"
                  stroke="#780C16"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: connectingPathLength ? `${connectingPathLength} ${connectingPathLength * 2}` : '9999 9999',
                    strokeDashoffset: isOpened ? 0 : (isOpening ? undefined : (connectingPathLength || 9999)),
                    opacity: isOpening || isOpened ? 1 : 0,
                    visibility: isOpening || isOpened ? 'visible' : 'hidden',
                    pointerEvents: 'none',
                    transition: 'opacity 0.2s ease',
                  }}
                />

                {/* Origin accent dot on Opening Page */}
                {startCoords && (
                  <circle
                    cx={startCoords.x}
                    cy={startCoords.y}
                    r="3"
                    fill="#780C16"
                    opacity={isOpening || isOpened ? 0.75 : 0}
                    style={{ transition: 'opacity 0.3s ease', pointerEvents: 'none' }}
                  />
                )}

                {/* Gliding Heart Icon — ALWAYS VISIBLE IN IDLE & MOTION */}
                <g
                  ref={connectingHeartRef}
                  id="panoramic-gliding-heart"
                  filter="url(#panoramicHeartGlow)"
                  transform={
                    startCoords
                      ? `translate(${startCoords.x}, ${startCoords.y})`
                      : 'translate(0, 0)'
                  }
                  style={{
                    pointerEvents: 'none',
                    opacity: 1,
                  }}
                >
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill="#780C16"
                    transform="translate(-12, -11) scale(1.18)"
                  />
                </g>
              </svg>
            )}

            {/* Minimal Luxury Stardust Sprinkle Canvas for Gliding Heart */}
            {!isOpened && (
              <canvas
                ref={sprinkleCanvasRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  zIndex: 36,
                }}
              />
            )}

            {/* Panel 1: Redesigned Full-Bleed Opening Page (No Card Container) */}
            {!isOpened && (
              <div
                ref={openingPanelRef}
                className="panoramic-panel opening-panel"
                style={{
                  width: '50%',
                  minWidth: '50%',
                  height: '100%',
                  flexShrink: 0,
                  position: 'relative',
                  backgroundColor: '#FAF7F5',
                }}
              >
                <OpeningSplash
                  onTriggerOpen={handleTriggerOpen}
                  isOpening={isOpening}
                />
              </div>
            )}

            {/* Panel 2: Main Scrollable Invitation Content (Home Page) */}
            <div
              id="main-scroll-content"
              ref={contentRef}
              className="panoramic-panel home-panel relative w-full max-w-[393px] mx-auto min-h-full flex flex-col bg-[#FAF7F5] pb-12 overflow-visible select-none"
              style={{
                width: isOpened ? '100%' : '50%',
                minWidth: isOpened ? '100%' : '50%',
                flexShrink: 0,
              }}
            >
              {/* Master Continuous Winding Thread & Gliding Heart for Vertical Scroll */}
              <ScrollHeartPath scrollerSelector="#mockup-scroll-container" />

              {/* Section 1: Hero & Couple Introduction */}
              <HeroSection />

              {/* Section 2: Save the Date Strip ("our august") */}
              <AugustDateStrip />

              {/* Section 3: Royal Event Timeline */}
              <TimelineSection />

              {/* Section 4: Venue Card ("The Leela Palace, Udaipur") */}
              <VenueCardSection />

              {/* Section 5: Arched Gallery & Countdown */}
              <CountdownSection />

              {/* Section 6: Blessings & Wedding Guest Group */}
              <WishesAndGroup />

              {/* Section 7: Minimal Thank You Closure */}
              <ThankYouSection />
            </div>
          </div>
        </main>
      </IPhoneFrame>
    </div>
  );
}
