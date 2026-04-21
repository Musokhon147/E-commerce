import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Magnetic } from './Magnetic';

interface VideoShowcaseProps {
  src?: string;
  poster?: string;
  /** Editorial label — e.g. "Ch. 02.5 — In motion" */
  chapter?: string;
  /** Big display title */
  title?: string;
  /** Italicized accent word inside the title */
  accent?: string;
  /** Tagline under the title */
  tagline?: string;
  cta?: { label: string; to: string };
}

export function VideoShowcase({
  // Editorial walk in corridor, 1950s-inspired fully-clothed formal fashion
  src = 'https://videos.pexels.com/video-files/32572575/13889301_1920_1080_25fps.mp4',
  poster = 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1800&q=85',
  chapter = 'Ch. 01.5 — In motion',
  title = 'Pieces that',
  accent = 'move',
  tagline =
    'Shot on location — atelier studios, Stockholm. The way fabric moves is the point.',
  cta = { label: 'Watch the film', to: '/shop' },
}: VideoShowcaseProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const overlayY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <section
      ref={ref}
      className="relative bg-ink text-white overflow-hidden min-h-[70vh] md:h-[90vh] md:max-h-[900px]"
    >
      {/* Looped video background */}
      <motion.video
        style={{ y: videoY, scale: 1.1 }}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={poster}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      >
        <source src={src} type="video/mp4" />
      </motion.video>

      {/* Warm gradient wash + vignette */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/40"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 80%, rgba(231,106,58,0.15) 0%, transparent 55%)',
        }}
      />

      {/* Editorial overlay */}
      <motion.div
        style={{ y: overlayY }}
        className="relative z-10 container-page h-full min-h-[70vh] md:min-h-[90vh] flex flex-col justify-between py-10 md:py-14"
      >
        {/* Top row */}
        <div className="flex items-center justify-between">
          <Reveal>
            <span className="editorial-label text-white/75">{chapter}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="editorial-label text-white/55 hidden md:inline">
              Vol. II · The film
            </span>
          </Reveal>
        </div>

        {/* Middle — giant headline */}
        <div className="max-w-4xl">
          <Reveal>
            <h2 className="headline-display text-[clamp(3rem,10vw,9rem)] leading-[0.9] text-white text-balance">
              <AnimatedWord word={title} delay={0} />{' '}
              <AnimatedWord word={accent} delay={0.15} italic accent />
            </h2>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-xl text-white/75 text-base md:text-lg">{tagline}</p>
          </Reveal>
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between gap-4">
          <Reveal delay={0.35}>
            <Magnetic strength={0.22} radius={120}>
              <Link
                to={cta.to}
                className="group relative inline-flex items-center gap-3 rounded-full border border-white/30 hover:border-white pl-6 pr-2 py-2 transition-colors backdrop-blur"
              >
                <span className="text-sm tracking-wide">{cta.label}</span>
                <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </Magnetic>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="editorial-label text-white/55 hidden md:flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-500" />
                </span>
                Live loop
              </span>
              <span className="h-3 w-px bg-white/30" />
              <span>FW/25 film</span>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

function AnimatedWord({
  word,
  delay,
  italic,
  accent,
}: {
  word: string;
  delay: number;
  italic?: boolean;
  accent?: boolean;
}) {
  return (
    <span className="inline-block overflow-hidden align-baseline">
      <motion.span
        initial={{ y: '110%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        className={`inline-block ${italic ? 'italic' : ''} ${accent ? 'text-brand-400' : ''}`}
      >
        {word}
      </motion.span>
    </span>
  );
}
