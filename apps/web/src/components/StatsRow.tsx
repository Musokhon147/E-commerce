import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Reveal } from './Reveal';

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 200, suffix: '+', label: 'International brands' },
  { value: 2000, suffix: '+', label: 'High-quality products' },
  { value: 30000, suffix: '+', label: 'Happy customers' },
];

export function StatsRow() {
  return (
    <section className="border-y rule-hair bg-surface-alt">
      <div className="container-page py-12 md:py-16">
        <Reveal>
          <div className="editorial-label mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-ink/50" /> Ch. 01.B — By the numbers
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-14 items-start">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <StatItem {...s} />
              {i < STATS.length - 1 && (
                <span
                  aria-hidden
                  className="hidden sm:block absolute top-4 -right-7 h-16 w-px bg-ink/10"
                />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix = '', label }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [inView, value]);

  return (
    <div ref={ref} className="relative">
      <div className="headline-display text-[clamp(3rem,7vw,5.5rem)] leading-none">
        {display.toLocaleString()}
        <span className="text-brand-600">{suffix}</span>
      </div>
      <div className="editorial-label mt-3 text-ink-soft">{label}</div>
    </div>
  );
}
