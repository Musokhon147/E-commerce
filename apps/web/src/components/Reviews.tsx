import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Reveal } from './Reveal';

interface Review {
  author: string;
  location?: string;
  rating: number; // 1-5
  title: string;
  body: string;
  verified?: boolean;
  size?: string;
}

const SAMPLE: Review[] = [
  {
    author: 'Elena K.',
    location: 'Stockholm, SE',
    rating: 5,
    title: 'Wear it into the ground.',
    body: 'I\'ve had this for four months. Still looks like the day it arrived. The fabric is heavier than I expected — in the best way.',
    verified: true,
    size: 'M',
  },
  {
    author: 'Marcus L.',
    location: 'Copenhagen, DK',
    rating: 5,
    title: 'Genuinely considered.',
    body: 'You can feel the attention in the finishing. Taped seams, real horn buttons. Rare these days.',
    verified: true,
    size: 'L',
  },
  {
    author: 'Aiko T.',
    location: 'Kyoto, JP',
    rating: 4,
    title: 'True to size, runs slightly narrow.',
    body: 'If between sizes, size up. Fabric softens beautifully after a couple of washes.',
    verified: true,
    size: 'S',
  },
];

export function Reviews({ rating = 4.6, count = 128 }: { rating?: number; count?: number }) {
  return (
    <section className="container-page py-16 md:py-24">
      <Reveal>
        <div className="flex items-baseline justify-between border-b rule-hair pb-5 mb-10">
          <span className="editorial-label">Ch. 08.E — What people say</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.round(rating) ? 'fill-brand-500 text-brand-500' : 'text-ink-muted'}
                />
              ))}
            </div>
            <span className="font-mono text-sm">{rating.toFixed(1)}</span>
            <span className="editorial-label text-ink-muted">{count} reviews</span>
          </div>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {SAMPLE.map((r, i) => (
          <Reveal key={r.author + i} delay={i * 0.08}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="bg-white dark:bg-ink rounded-sm border rule-hair p-6 h-full flex flex-col"
            >
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={12}
                    className={j < r.rating ? 'fill-brand-500 text-brand-500' : 'text-ink-muted'}
                  />
                ))}
              </div>
              <h3 className="font-display text-xl leading-tight mb-3">{r.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed flex-1">&ldquo;{r.body}&rdquo;</p>
              <div className="mt-5 pt-4 border-t rule-hair flex items-center justify-between text-xs">
                <div>
                  <div className="font-medium">{r.author}</div>
                  <div className="text-ink-muted">{r.location}</div>
                </div>
                <div className="text-right font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted">
                  {r.verified && <div className="text-brand-600">✓ Verified</div>}
                  {r.size && <div>Size {r.size}</div>}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
