import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, Clock } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { FashionParticleField } from '@/components/FashionParticleField';
import { Magnetic } from '@/components/Magnetic';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TextScramble } from '@/components/TextScramble';

const HOURS = [
  { day: 'Mon', time: 'Closed' },
  { day: 'Tue', time: '11 — 18' },
  { day: 'Wed', time: '11 — 18' },
  { day: 'Thu', time: '11 — 20' },
  { day: 'Fri', time: '11 — 18' },
  { day: 'Sat', time: '11 — 17' },
  { day: 'Sun', time: 'By appointment' },
];

const GALLERY = [
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=85',
  'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1400&q=85',
  'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1400&q=85',
  'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=1400&q=85',
];

export function StorePage() {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title="The atelier — Stockholm"
        description="Visit the atelier. Karlavägen 42, Stockholm. Open Tuesday through Saturday."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white min-h-[70vh] grain">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/10 to-ink/80" />
        <div className="absolute inset-0 opacity-70">
          <FashionParticleField density={20} shapes={['star', 'sparkle']} colors={['#f08a5b', '#e76a3a', '#ffffff']} />
        </div>
        <div className="container-page relative z-10 py-16 md:py-24 min-h-[70vh] flex flex-col justify-between">
          <div>
            <Reveal>
              <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Atelier' }]} />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-6 editorial-label text-white/80 flex items-center gap-3">
                <span className="h-px w-6 bg-white/50" />
                <TextScramble text="Ch. 12 — The atelier" speed={0.03} />
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.15}>
              <h1 className="headline-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-white max-w-4xl">
                Visit the <em className="italic text-brand-400">atelier.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-6 max-w-xl text-white/75 text-lg">
                Karlavägen 42, Stockholm · SE-114 49. Open Tuesday through Saturday, with late
                hours on Thursdays.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Info grid */}
      <section className="container-page py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16">
        {/* Address / hours */}
        <Reveal>
          <div>
            <div className="editorial-label text-brand-600 mb-3 inline-flex items-center gap-2">
              <MapPin size={12} /> Find us
            </div>
            <h2 className="headline-display text-4xl mb-2">Karlavägen 42</h2>
            <p className="text-ink-soft">SE-114 49 Stockholm, Sweden</p>

            <Magnetic strength={0.2} radius={120} className="inline-block mt-6">
              <a
                href="https://maps.google.com/?q=Karlavägen+42+Stockholm"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2"
              >
                <span className="text-sm">Get directions</span>
                <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </Magnetic>

            <div className="mt-10 editorial-label text-brand-600 mb-3 inline-flex items-center gap-2">
              <Phone size={12} /> Contact
            </div>
            <div className="text-sm text-ink-soft space-y-1">
              <div>+46 8 123 456 78</div>
              <div>
                <a href="mailto:hello@atelier-nord.com" className="underline decoration-ink/30 hover:decoration-ink">
                  hello@atelier-nord.com
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Hours */}
        <Reveal delay={0.1}>
          <div>
            <div className="editorial-label text-brand-600 mb-3 inline-flex items-center gap-2">
              <Clock size={12} /> Hours
            </div>
            <ul className="divide-y rule-hair border-y rule-hair">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between py-3.5">
                  <span className="font-display text-lg">{h.day}</span>
                  <span className="font-mono text-sm text-ink-soft">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-ink-muted">
              Appointments on Sunday and out-of-hours available by email — we're happy to open
              for travellers or private fittings.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="editorial-label mb-6">— 02 Inside the atelier</div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 auto-rows-[220px] md:auto-rows-[260px]">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={(i % 4) * 0.08} className={i === 0 ? 'row-span-2 col-span-2 md:row-span-2' : ''}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-sm bg-[#eae6df] h-full"
                data-cursor="view"
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute left-3 top-3 editorial-label text-white mix-blend-difference">
                  №{String(i + 1).padStart(2, '0')}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
