import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Initializes Lenis once at the app root for buttery inertial scrolling.
 * Also sets the `lenis` class on <html> (required by Lenis styles) and
 * listens for scroll to keep framer-motion's useScroll in sync.
 * Disabled when prefers-reduced-motion is set.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      // Disable on touch — native scroll is usually smoother on mobile
      syncTouch: false,
    });

    // Lenis needs the html to have the lenis class for its CSS to work.
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // framer-motion's useScroll listens to native scroll events; Lenis fires
    // its own "scroll" callback — dispatch a real scroll event so
    // useScroll-based parallax effects stay in sync.
    const onLenisScroll = () => {
      window.dispatchEvent(new Event('scroll'));
    };
    lenis.on('scroll', onLenisScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  return null;
}
