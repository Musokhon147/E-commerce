import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal } from './Reveal';

// Only use Unsplash IDs we've verified load across the app
const SLIDES = [
  {
    id: '01',
    title: 'Linen · The base layer',
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85',
  },
  {
    id: '02',
    title: 'Merino · The traveler',
    img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=85',
  },
  {
    id: '03',
    title: 'Leather · The heirloom',
    img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=900&q=85',
  },
  {
    id: '04',
    title: 'Silk · The accent',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85',
  },
  {
    id: '05',
    title: 'Cotton · The everyday',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85',
  },
];

/**
 * Horizontal-scrolling lookbook pinned while the user scrolls vertically.
 * Classic "scrolly" editorial pattern.
 */
export function HorizontalLookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Translate horizontally based on vertical scroll progress
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-80%']);

  return (
    <section ref={ref} className="relative bg-surface-alt" style={{ height: '360vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div className="container-page pt-10 pb-6 border-b rule-hair">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <span className="editorial-label">Ch. 03.5 — The material study</span>
              <span className="editorial-label text-ink-muted hidden md:inline">
                Scroll ↓ — 05 materials
              </span>
            </div>
          </Reveal>
        </div>

        <div className="flex-1 flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-6 md:gap-10 pl-6 md:pl-12 pr-[20vw]">
            {SLIDES.map((s) => (
              <article
                key={s.id}
                className="relative shrink-0 w-[78vw] sm:w-[58vw] md:w-[42vw] lg:w-[32vw] aspect-[3/4] rounded-sm overflow-hidden bg-[#eae6df]"
                data-cursor="view"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent">
                  <div className="editorial-label text-white/70 mb-2">№{s.id}</div>
                  <div className="font-display text-2xl md:text-3xl text-white leading-tight text-balance">
                    {s.title}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
