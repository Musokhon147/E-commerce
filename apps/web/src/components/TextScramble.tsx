import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%&';

interface TextScrambleProps {
  text: string;
  /** Seconds per character to settle. Lower = faster. */
  speed?: number;
  delay?: number;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'div';
  /** Only scramble when scrolled into view */
  triggerOnView?: boolean;
}

/**
 * Animated text scramble — letters cycle through random chars then lock in.
 * Signature editorial / luxury fashion effect.
 */
export function TextScramble({
  text,
  speed = 0.04,
  delay = 0,
  className,
  as: Comp = 'span',
  triggerOnView = true,
}: TextScrambleProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (triggerOnView && !inView) return;
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplay(text);
      return;
    }

    let rafId = 0;
    const start = performance.now() + delay * 1000;
    const perChar = speed * 1000;

    function tick(now: number) {
      const elapsed = Math.max(0, now - start);
      const out = text
        .split('')
        .map((ch, i) => {
          const t = elapsed - i * (perChar * 0.5);
          if (t < 0) return ch === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
          if (t < perChar) {
            // Still scrambling this letter
            if (ch === ' ') return ' ';
            return Math.random() < 0.3
              ? ch
              : CHARS[Math.floor(Math.random() * CHARS.length)];
          }
          return ch;
        })
        .join('');
      setDisplay(out);

      const totalDuration = delay * 1000 + text.length * perChar * 0.5 + perChar;
      if (now - start < totalDuration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, text, speed, delay, triggerOnView]);

  return (
    <Comp ref={ref as any} className={className}>
      {display}
    </Comp>
  );
}
