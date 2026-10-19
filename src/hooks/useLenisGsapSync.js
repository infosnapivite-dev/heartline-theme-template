import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsapSync(scrollContainerRef, isOpened = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    // Initialize Lenis for smooth desktop wheel scrolling
    const lenis = new Lenis({
      wrapper: container,
      content: container.querySelector('#main-scroll-content') || container,
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.2,
      syncTouch: false,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const p = e.progress !== undefined ? e.progress : 0;
      window.dispatchEvent(new CustomEvent('lenis-scroll', { detail: { progress: p, scroll: e.scroll } }));
    });

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollContainerRef]);

  // React to isOpened changes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isOpened) {
      lenis.start();
      ScrollTrigger.refresh();
    } else {
      lenis.stop();
    }
  }, [isOpened]);

  return lenisRef;
}
