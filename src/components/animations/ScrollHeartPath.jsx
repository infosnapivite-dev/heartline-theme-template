import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createSprinkleEmitter } from '../../utils/sprinkles';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollHeartPath({ scrollerSelector = '#mockup-scroll-container' }) {
  const containerRef = useRef(null);
  const heartRef = useRef(null);
  const pathRef = useRef(null);
  const glowPathRef = useRef(null);
  const sprinkleCanvasRef = useRef(null);
  const sprinkleEmitterRef = useRef(null);
  const lastSprinklePtRef = useRef({ x: 0, y: 0 });
  const [pathD, setPathD] = useState('');
  const [svgWidth, setSvgWidth] = useState(393);
  const [totalH, setTotalH] = useState(2400);
  const d8BottomRef = useRef(580);

  // Robust element layout measurement relative to #main-scroll-content
  const getLayout = (el, container) => {
    if (!el || !container) return null;

    let top = 0;
    let left = 0;
    let curr = el;
    let reachedContainer = false;

    while (curr && curr !== document.body) {
      if (curr === container) {
        reachedContainer = true;
        break;
      }
      top += curr.offsetTop || 0;
      left += curr.offsetLeft || 0;
      curr = curr.offsetParent;
    }

    if (!reachedContainer) {
      const elR = el.getBoundingClientRect();
      const cR = container.getBoundingClientRect();
      left = elR.left - cR.left;
      top = elR.top - cR.top;
    }

    const width = el.offsetWidth || (el.getBoundingClientRect && el.getBoundingClientRect().width) || 0;
    const height = el.offsetHeight || (el.getBoundingClientRect && el.getBoundingClientRect().height) || 0;

    return {
      left,
      top,
      width,
      height,
      centerX: left + width / 2,
      centerY: top + height / 2,
      bottom: top + height,
      right: left + width,
    };
  };

  // Measure DOM elements and construct the continuous heartline ribbon
  const measureAndBuild = useCallback(() => {
    const mainContent = document.getElementById('main-scroll-content');
    if (!mainContent) return;

    const W = mainContent.clientWidth || 393;
    setSvgWidth(W);

    // 1. Origin: Day 8 Number Box in AugustDateStrip
    const date8El = document.getElementById('august-date-8');
    const d8Layout = getLayout(date8El, mainContent);

    let startX = Math.round(W * 0.28); // Fallback: left card center
    let startY = 510;
    let stemY = 560;

    if (d8Layout) {
      startX = Math.round(d8Layout.centerX);
      // Start higher inside the Date 8 box so the heart is completely tucked behind it
      startY = Math.round(d8Layout.centerY);
      stemY = Math.round(d8Layout.bottom + 18);
      d8BottomRef.current = Math.round(d8Layout.bottom);
    }

    // 2. Timeline items:
    // Event 1 (11:00 AM Haldi & Mehendi) -> Left aligned
    // Event 2 (04:30 PM Baraat & Varmala) -> Right aligned
    // Event 3 (07:00 PM Saat Phere & Dinner) -> Left aligned
    const item1El = document.getElementById('timeline-item-1430');
    const item2El = document.getElementById('timeline-item-1500');
    const item3El = document.getElementById('timeline-item-1700');

    const l1 = getLayout(item1El, mainContent) || {
      top: stemY + 50,
      centerY: stemY + 115,
      bottom: stemY + 180,
    };
    const l2 = getLayout(item2El, mainContent) || {
      top: l1.bottom + 56,
      centerY: l1.bottom + 120,
      bottom: l1.bottom + 184,
    };
    const l3 = getLayout(item3El, mainContent) || {
      top: l2.bottom + 64,
      centerY: l2.bottom + 128,
      bottom: l2.bottom + 192,
    };

    // Rails in open margin spaces so the ribbon never intersects or obscures event text
    const rightRailX = Math.round(Math.min(W - 36, W * 0.88)); // Open space right of Event 1 & Event 3
    const leftRailX = Math.round(Math.max(28, W * 0.08));     // Open space left of Event 2

    // Vertical gap midpoints for clean diagonal crossings between events
    const gap12Y = Math.round((l1.bottom + l2.top) / 2);
    const gap23Y = Math.round((l2.bottom + l3.top) / 2);

    // 3. Venue & Arch Photo Gallery bounds
    const venueEl = document.getElementById('venue-card-block');
    const photoEl = document.getElementById('arch-photo-frame');
    const lVenue = getLayout(venueEl, mainContent);
    const lPhoto = getLayout(photoEl, mainContent);

    const venueCenterY = lVenue ? Math.round(lVenue.centerY) : l3.bottom + 160;
    const photoTop = lPhoto ? Math.round(lPhoto.top) : venueCenterY + 260;
    const photoBottom = lPhoto ? Math.round(lPhoto.bottom) : photoTop + 335;

    // Straight left rail along the photo gallery (shifted a bit more left so heart clears photo frame)
    const photoLeft = lPhoto ? lPhoto.left : 40;
    const straightX = Math.max(12, Math.min(18, Math.round(photoLeft - 22)));
    const straightTop = Math.min(venueCenterY + 45, photoTop - 35);

    // 4. Countdown block bottom & Horizontal bridge gap
    const countdownEl = document.getElementById('countdown-block');
    const lCountdown = getLayout(countdownEl, mainContent);
    const countdownBottom = lCountdown ? Math.round(lCountdown.bottom) : photoBottom + 130;

    const crimsonCardEl = document.getElementById('finale-section-card');
    const lCrimson = getLayout(crimsonCardEl, mainContent);
    const yCrimsonTop = lCrimson ? Math.round(lCrimson.top) : countdownBottom + 56;

    const yHorizontal = Math.round(countdownBottom + Math.max(16, (yCrimsonTop - countdownBottom) * 0.45));
    const rightSquareX = Math.round(W - Math.max(18, straightX)); // Symmetric right rail

    // 5. Thank You bounds & Bottom Right endpoint
    const tySectionEl = document.getElementById('thankyou-section');
    const tyMetaEl = document.getElementById('thankyou-meta');

    const lTyMeta = getLayout(tyMetaEl, mainContent);
    const lTySection = getLayout(tySectionEl, mainContent);

    const endY = lTyMeta
      ? Math.round(lTyMeta.bottom + 32)
      : (lTySection ? Math.round(lTySection.bottom - 24) : (mainContent.scrollHeight || 2300) - 30);

    const totalHeight = Math.max(2200, mainContent.scrollHeight || 2200, endY + 40);
    setTotalH(totalHeight);

    // Continuous Harmonic Path Construction:
    // 1. Starts directly at the Number 8 box (.date-box-dot anchor)
    // 2. Exits straight down from the card
    // 3. Weaves smoothly to the Right Rail flanking Event 1 (Haldi & Mehendi)
    // 4. Crosses in the clean gap between Event 1 and Event 2 to Left Rail flanking Event 2 (Baraat & Varmala)
    // 5. Crosses in the clean gap between Event 2 and Event 3 to Right Rail flanking Event 3 (Saat Phere & Dinner)
    // 6. Sweeps gracefully across to Straight Left Rail alongside the Couple Photo Arch Gallery
    // 7. Curves smoothly into a clean Horizontal Bridge in the gap below Countdown
    // 8. Curves smoothly onto the Straight Right Rail down through the finale and Thank You section
    const cp1y = stemY + (l1.centerY - stemY) * 0.45;
    const cornerR = Math.max(
      12,
      Math.min(
        24,
        Math.round((rightSquareX - straightX) * 0.12),
        Math.round(Math.abs(yHorizontal - straightTop) * 0.4),
        Math.round(Math.abs(endY - yHorizontal) * 0.4)
      )
    );

    const d = `
      M ${startX} ${startY}
      L ${startX} ${stemY}
      C ${startX} ${cp1y}, ${rightRailX} ${l1.top - 20}, ${rightRailX} ${l1.centerY}
      C ${rightRailX} ${gap12Y - 15}, ${leftRailX} ${gap12Y + 15}, ${leftRailX} ${l2.centerY}
      C ${leftRailX} ${gap23Y - 15}, ${rightRailX} ${gap23Y + 15}, ${rightRailX} ${l3.centerY}
      C ${rightRailX} ${l3.bottom + 35}, ${straightX} ${straightTop - 50}, ${straightX} ${straightTop}
      L ${straightX} ${yHorizontal - cornerR}
      Q ${straightX} ${yHorizontal}, ${straightX + cornerR} ${yHorizontal}
      L ${rightSquareX - cornerR} ${yHorizontal}
      Q ${rightSquareX} ${yHorizontal}, ${rightSquareX} ${yHorizontal + cornerR}
      L ${rightSquareX} ${endY}
    `.trim().replace(/\s+/g, ' ');

    setPathD(d);
  }, []);

  // Update curve when DOM nodes or window change
  useEffect(() => {
    const mainContent = document.getElementById('main-scroll-content');

    const raf = requestAnimationFrame(measureAndBuild);
    const t1 = setTimeout(measureAndBuild, 80);
    const t2 = setTimeout(measureAndBuild, 300);
    const t3 = setTimeout(measureAndBuild, 700);
    const t4 = setTimeout(measureAndBuild, 1400);

    window.addEventListener('resize', measureAndBuild);
    window.addEventListener('load', measureAndBuild);
    window.addEventListener('refresh-heart-path', measureAndBuild);

    if (document.fonts) {
      document.fonts.ready.then(measureAndBuild);
    }

    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && mainContent) {
      ro = new ResizeObserver(() => {
        measureAndBuild();
        ScrollTrigger.refresh();
      });
      ro.observe(mainContent);
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener('resize', measureAndBuild);
      window.removeEventListener('load', measureAndBuild);
      window.removeEventListener('refresh-heart-path', measureAndBuild);
      if (ro) ro.disconnect();
    };
  }, [measureAndBuild]);

  // Position update and scroll binding
  useEffect(() => {
    if (!pathD) return;
    const scrollerEl = document.querySelector(scrollerSelector) || window;
    const pathEl = pathRef.current;
    const glowEl = glowPathRef.current;
    const heartEl = heartRef.current;
    if (!pathEl || !heartEl) return;

    let totalLength = 0;
    try {
      totalLength = pathEl.getTotalLength();
    } catch {
      return;
    }

    // Initialize stroke dash so path is 100% invisible before heart moves
    if (totalLength > 0) {
      pathEl.style.strokeDasharray = `${totalLength} ${totalLength * 1.5}`;
      pathEl.style.strokeDashoffset = `${totalLength}`;
      if (glowEl) {
        glowEl.style.strokeDasharray = `${totalLength} ${totalLength * 1.5}`;
        glowEl.style.strokeDashoffset = `${totalLength}`;
      }
    }

    const updatePosition = (progress) => {
      if (!pathEl || !heartEl || totalLength <= 0) return;
      const p = Math.max(0, Math.min(1, progress));
      const pt = pathEl.getPointAtLength(p * totalLength);
      heartEl.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`;
      heartEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

      // Dynamically create and reveal the line path directly behind the moving heart in real-time
      const dashOffset = Math.max(0, totalLength * (1 - p));
      pathEl.style.strokeDashoffset = `${dashOffset}`;
      if (glowEl) {
        glowEl.style.strokeDashoffset = `${dashOffset}`;
      }

      // Keep heart completely hidden while tucked behind the Date 8 box
      const d8Bottom = d8BottomRef.current || 580;
      if (pt.y <= d8Bottom) {
        heartEl.style.opacity = '0';
        heartEl.style.visibility = 'hidden';
      } else {
        heartEl.style.visibility = 'visible';
        const fade = Math.min(1, Math.max(0, (pt.y - d8Bottom) / 12));
        heartEl.style.opacity = `${fade}`;

        // Emit minimal stardust sparkles when heart moves down the path
        const dist = Math.hypot(pt.x - lastSprinklePtRef.current.x, pt.y - lastSprinklePtRef.current.y);
        if (dist > 16) {
          lastSprinklePtRef.current = { x: pt.x, y: pt.y };
          sprinkleEmitterRef.current?.emit(pt.x, pt.y, 1);
        }
      }
    };

    // Initialize sprinkle emitter on canvas
    if (sprinkleCanvasRef.current) {
      sprinkleEmitterRef.current = createSprinkleEmitter(sprinkleCanvasRef.current);
    }

    // Position initially at start (Number 8 box)
    updatePosition(0);

    const date8El = document.getElementById('august-date-8');

    // 1. GSAP ScrollTrigger - starts when Date 8 is in view and completes at Thank You section
    const trigger = ScrollTrigger.create({
      trigger: date8El || '#main-scroll-content',
      scroller: scrollerEl,
      start: date8El ? 'center 60%' : 'top top',
      endTrigger: '#thankyou-section',
      end: 'bottom 90%',
      scrub: 0.35,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        updatePosition(self.progress);
      },
    });

    // 2. Capture-phase DOM scroll handler fallback
    let rafId = null;
    const computeScroll = (target) => {
      const scroller = target || document.getElementById('mockup-scroll-container') || window;
      const d8 = document.getElementById('august-date-8');
      const ty = document.getElementById('thankyou-section');

      let progress = 0;
      if (scroller && d8 && ty) {
        const scrollerR = (scroller === window || !scroller.getBoundingClientRect)
          ? { top: 0, height: window.innerHeight }
          : scroller.getBoundingClientRect();
        const d8R = d8.getBoundingClientRect();
        const tyR = ty.getBoundingClientRect();

        const startY = scrollerR.top + scrollerR.height * 0.6;
        const endY = scrollerR.top + scrollerR.height * 0.9;

        const totalDist = (tyR.bottom - endY) - (d8R.top - startY);
        const currentMoved = startY - d8R.top;
        if (totalDist > 0) {
          progress = Math.max(0, Math.min(1, currentMoved / totalDist));
        }
      } else {
        const maxScroll = scroller === window
          ? document.documentElement.scrollHeight - window.innerHeight
          : scroller.scrollHeight - scroller.clientHeight;
        progress = maxScroll > 0 ? (scroller.scrollTop || window.scrollY || 0) / maxScroll : 0;
      }
      updatePosition(progress);
    };

    const handleScroll = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => computeScroll(e?.target));
    };

    // 3. Lenis custom event
    const handleLenisScroll = (e) => {
      if (e?.detail?.progress !== undefined) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => computeScroll());
      }
    };

    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    window.addEventListener('lenis-scroll', handleLenisScroll);

    const checkTimer = setTimeout(() => {
      computeScroll();
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(checkTimer);
      if (rafId) cancelAnimationFrame(rafId);
      trigger.kill();
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('lenis-scroll', handleLenisScroll);
    };
  }, [pathD, scrollerSelector]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${totalH}px`,
        pointerEvents: 'none',
        zIndex: 32,
        overflow: 'visible',
      }}
    >
      <svg
        style={{ width: '100%', height: `${totalH}px`, overflow: 'visible' }}
        viewBox={`0 0 ${svgWidth} ${totalH}`}
        fill="none"
      >
        <defs>
          <filter id="scrolling-heart-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" floodColor="#780C16" floodOpacity="0.45" />
          </filter>
        </defs>

        {pathD && (
          <>
            {/* Subtle romantic glow underneath the path — dynamically created with heart */}
            <path
              ref={glowPathRef}
              d={pathD}
              stroke="#780C16"
              strokeWidth="3.5"
              strokeOpacity="0.16"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: '99999 99999',
                strokeDashoffset: '99999',
                transition: 'none',
              }}
            />

            {/* Master Continuous Ribbon: S-waves + straight left + straight right square finale */}
            <path
              ref={pathRef}
              id="wedding-thread"
              d={pathD}
              stroke="#780C16"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: '99999 99999',
                strokeDashoffset: '99999',
                transition: 'none',
              }}
            />
          </>
        )}

        {/* Elegant calligraphic solid burgundy heart */}
        <g
          id="scrolling-heart"
          ref={heartRef}
          style={{
            pointerEvents: 'none',
            willChange: 'transform, opacity',
            transformOrigin: '0 0',
            opacity: 0,
            visibility: 'hidden',
          }}
        >
          <path
            d="
              M 0 -8
              C -4 -16, -14 -15, -14 -5
              C -14 4, -5 10, 0 16
              C 5 10, 14 4, 14 -5
              C 14 -15, 4 -16, 0 -8 Z
            "
            fill="#780C16"
            stroke="#FFFFFF"
            strokeWidth="0.8"
            filter="url(#scrolling-heart-glow)"
          />
        </g>
      </svg>

      {/* Minimal Luxury Stardust Sprinkle Canvas for Vertical Scroll */}
      <canvas
        ref={sprinkleCanvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: `${totalH}px`,
          pointerEvents: 'none',
          zIndex: 33,
        }}
      />
    </div>
  );
}
