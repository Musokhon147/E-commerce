import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowUpRight, Plus, Heart } from 'lucide-react';
import { useCategories, useFeaturedProducts } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { ParticleField } from '@/components/ParticleField';
import { FashionParticleField } from '@/components/FashionParticleField';
import { Marquee } from '@/components/Marquee';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { StatsRow } from '@/components/StatsRow';
import { BrandStrip } from '@/components/BrandStrip';
import { HorizontalLookbook } from '@/components/HorizontalLookbook';
import { useWishlist } from '@/store/wishlist';
import { useToast } from '@/components/Toast';
import { ParticleFieldVariant } from '@/components/ParticleFieldVariants';
import { ScrollMarquee } from '@/components/ScrollMarquee';
import { TextScramble } from '@/components/TextScramble';
import { useQuickView } from '@/components/QuickViewModal';
import { ThreeDStar } from '@/components/ThreeDStar';
import { RecentlyViewed } from '@/components/RecentlyViewed';
import { PageMeta } from '@/components/PageMeta';

export function HomePage() {
  const { data: featured = [] } = useFeaturedProducts();
  const { data: categories = [] } = useCategories();

  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title="Commerce — Quiet pieces for loud living"
        description="Considered essentials made from natural fibers. Designed to be worn together, season after season."
      />
      <HeroSection />
      <BrandStrip />
      <StatsRow />
      <CollectionsSection categories={categories} />
      <FeaturedSection products={featured} />
      <ScrollMarqueeSection />
      <HorizontalLookbook />
      <TickerStrip />
      <EditSection />
      <ManifestoSection />
      <RecentlyViewed />
    </div>
  );
}

/* ─────────────────────────  HERO  ───────────────────────── */

function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ink text-white isolate min-h-[640px] md:min-h-[720px] md:h-[100vh] md:max-h-[980px]"
    >
      {/* Full-bleed landscape video background */}
      <motion.video
        style={{ y: videoY, scale: 1.1 }}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=85"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      >
        {/* Pexels #8217177 — woman in trench coat, landscape HD, classic. */}
        <source
          src="https://videos.pexels.com/video-files/8217177/8217177-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </motion.video>

      {/* Dark gradient + warm orange radial wash for text legibility */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 70%, rgba(231,106,58,0.2) 0%, transparent 55%)',
        }}
      />

      {/* Fashion-themed particle field */}
      <div className="absolute inset-0 opacity-80">
        <FashionParticleField density={35} />
      </div>

      {/* Grain texture over everything */}
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* 3D WebGL brand star — signature accent */}
      <ThreeDStar className="absolute top-16 right-6 md:top-20 md:right-16 w-28 h-28 md:w-44 md:h-44 z-20 hidden md:block" />

      {/* Decorative spinning stars — scattered around the hero */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute top-28 right-14 text-white z-20 hidden lg:block"
        aria-hidden
      >
        <FourStar size={52} />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-36 right-32 text-white/90 z-20 hidden md:block"
        aria-hidden
      >
        <FourStar size={80} />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 right-1/4 text-brand-500 z-20 hidden md:block"
        aria-hidden
      >
        <FourStar size={34} />
      </motion.div>

      {/* Content container — full height, flexed column */}
      <div className="container-page relative z-10 flex flex-col justify-between gap-10 min-h-[640px] md:min-h-[720px] md:h-full py-10 md:py-14">
        {/* Top editorial bar */}
        <div className="flex items-center justify-between">
          <span className="editorial-label text-white/80">Ch. 01 — FW/25 · Atelier Nord</span>
          <span className="editorial-label text-white/60 hidden md:block">Est. MMXXV · Made on earth</span>
        </div>

        {/* Display type */}
        <div className="max-w-5xl">
          <Reveal delay={0.05}>
            <div className="editorial-label text-white/70 mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-white/60" />
              New season · 12 essentials
            </div>
          </Reveal>

          <h1 className="headline-display text-[clamp(2.75rem,10.5vw,11rem)] text-white text-balance">
            <AnimatedWord word="Quiet" delay={0.1} />
            <br />
            <AnimatedWord word="pieces" delay={0.25} italic />
            <br />
            <span className="inline-flex items-baseline gap-[0.18em] flex-wrap">
              <AnimatedWord word="for" delay={0.4} light />
              <AnimatedWord word="loud" delay={0.55} />
              <AnimatedWord word="living." delay={0.7} italic />
            </span>
          </h1>

          <Reveal delay={0.9}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Magnetic strength={0.25} radius={140}>
                <Link to="/shop" className="group relative inline-flex items-center gap-3 rounded-full bg-white text-ink pl-6 pr-2 py-2 overflow-hidden">
                  <span className="text-sm tracking-wide">Shop new arrivals</span>
                  <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100 -z-10" />
                </Link>
              </Magnetic>
              <Link
                to="/shop"
                className="editorial-label text-white/80 group inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                View the lookbook
                <span className="block h-px w-6 bg-current transition-all group-hover:w-10" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Bottom meta row */}
        <div className="flex items-end justify-between border-t border-white/15 pt-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10 editorial-label text-white/70">
            <div><span className="text-white/90">01 —</span> Natural fibres</div>
            <div><span className="text-white/90">02 —</span> Garment dyed</div>
            <div><span className="text-white/90">03 —</span> Small batch</div>
            <div><span className="text-white/90">04 —</span> Made to last</div>
          </div>
          <motion.div
            aria-hidden
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="editorial-label text-white/70 hidden md:inline-flex items-center gap-2"
          >
            Scroll
            <span className="inline-block h-6 w-px bg-white/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** 4-point concave star — decorative sparkle like the reference template. */
function FourStar({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
    >
      <path
        d="M12 0 C12 7 14 10 24 12 C14 14 12 17 12 24 C12 17 10 14 0 12 C10 10 12 7 12 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AnimatedWord({
  word,
  delay = 0,
  italic = false,
  light = false,
}: {
  word: string;
  delay?: number;
  italic?: boolean;
  light?: boolean;
}) {
  return (
    <span className="inline-block overflow-hidden align-baseline">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        className={`inline-block ${italic ? 'italic' : ''} ${light ? 'font-light text-ink/70' : ''}`}
      >
        {word}
      </motion.span>
    </span>
  );
}

/* ─────────────────────────  TICKER  ───────────────────────── */

function TickerStrip() {
  return (
    <div className="bg-ink text-surface border-y border-ink py-4">
      <Marquee
        items={[
          'New season FW/25',
          'Free shipping over $100',
          '30-day returns',
          'Responsibly sourced',
          'Made in small batches',
          'Est. MMXXV',
        ]}
        separator="✦"
      />
    </div>
  );
}

/* ─────────────────────────  COLLECTIONS  ───────────────────────── */

function CollectionsSection({ categories }: { categories: Array<{ id: string; slug: string; name: string; image?: string }> }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <section className="bg-[#f7f5f2] text-ink py-24 md:py-32 relative">
      <div className="container-page">
        <Reveal>
          <div className="flex items-baseline justify-between mb-12 border-b rule-hair pb-6">
            <span className="editorial-label">
              <TextScramble text="Ch. 02 — The Collections" speed={0.035} />
            </span>
            <span className="editorial-label hidden md:inline">04 chapters</span>
          </div>
        </Reveal>

        <ul className="divide-y rule-hair border-y rule-hair" onMouseLeave={() => setHoverIdx(null)}>
          {categories.map((c, i) => (
            <li key={c.id}>
              <Link
                to={`/shop?category=${c.slug}`}
                onMouseEnter={() => setHoverIdx(i)}
                className="group relative flex items-center gap-3 md:gap-8 py-6 md:py-8 overflow-hidden"
              >
                <span className="font-mono text-xs text-ink-muted w-7 md:w-10 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="headline-display text-[clamp(2.25rem,10vw,8rem)] leading-none flex-1 min-w-0 truncate transition-all duration-500 group-hover:italic group-hover:translate-x-4"
                >
                  {c.name}
                </span>
                <span className="editorial-label hidden md:flex items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity shrink-0">
                  Explore
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <ArrowUpRight size={18} className="md:hidden text-ink-muted shrink-0" />

                {/* Floating hover image */}
                <motion.div
                  aria-hidden
                  initial={false}
                  animate={{
                    opacity: hoverIdx === i ? 1 : 0,
                    scale: hoverIdx === i ? 1 : 0.9,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute right-32 top-1/2 -translate-y-1/2 h-48 w-36 md:h-60 md:w-44 rounded-sm overflow-hidden hidden lg:block shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]"
                >
                  <img src={c.image} alt="" className="h-full w-full object-cover" />
                </motion.div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────  FEATURED (asymmetric)  ───────────────────────── */

function FeaturedSection({ products }: { products: Array<any> }) {
  // Scroll-linked headline slide
  const { scrollYProgress } = useScroll();
  const headlineX = useTransform(scrollYProgress, [0.25, 0.6], [0, -160]);

  // Asymmetric layout pattern for 8 cards: sizes repeat in a rhythmic pattern
  const pattern = ['tall', 'wide', 'short', 'tall', 'short', 'wide', 'tall', 'short'] as const;

  return (
    <section className="bg-surface-alt py-24 md:py-32 relative overflow-hidden">
      <div className="container-page">
        <Reveal>
          <div className="flex items-baseline justify-between mb-10">
            <span className="editorial-label">Ch. 03 — The Featured Eight</span>
            <Link to="/shop" className="editorial-label hover:text-ink transition-colors inline-flex items-center gap-2">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
        </Reveal>

        <motion.h2
          style={{ x: headlineX }}
          className="headline-display whitespace-nowrap text-[clamp(2.5rem,12vw,11rem)] mb-12 md:mb-20 -ml-2"
        >
          The season in <em className="text-brand-600 not-italic font-display">eight</em> pieces.
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] md:auto-rows-[260px] gap-3 md:gap-5">
          {products.slice(0, 8).map((p, i) => {
            const size = pattern[i % pattern.length];
            const spanCls =
              size === 'tall'
                ? 'row-span-2'
                : size === 'wide'
                  ? 'md:col-span-2'
                  : '';
            return (
              <Reveal key={p.id} delay={(i % 4) * 0.08} y={36} className={spanCls}>
                <ProductTile product={p} index={i} emphasis={size === 'tall'} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductTile({ product, index, emphasis }: { product: any; index: number; emphasis?: boolean }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const secondary = product.images[1]?.url ?? product.images[0]?.url;
  const toggleWish = useWishlist((s) => s.toggle);
  const inWishlist = useWishlist((s) => s.has(product.id));
  const push = useToast((s) => s.push);
  const openQuickView = useQuickView((s) => s.open);

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Range: ±6 degrees
    ry.set((px - 0.5) * 10);
    rx.set(-(py - 0.5) * 10);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.a
      ref={cardRef}
      href={`/product/${product.slug}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 1000,
      }}
      data-cursor="view"
      className="group relative block h-full w-full overflow-hidden rounded-sm bg-[#eae6df]"
    >
      {/* Primary image */}
      <motion.img
        src={product.images[0]?.url}
        alt={product.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Secondary image — fades in on hover */}
      <img
        src={secondary}
        alt=""
        loading="lazy"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 scale-105"
      />
      {/* Hover gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Index tag */}
      <div className="absolute left-3 top-3 editorial-label text-white/80 mix-blend-difference">
        №{String(index + 1).padStart(2, '0')}
      </div>

      {/* Wishlist toggle */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleWish(product.id);
          push({
            kind: inWishlist ? 'info' : 'wishlist',
            message: inWishlist ? 'Removed' : 'Saved to wishlist',
          });
        }}
        aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
        className={`absolute right-3 top-3 h-9 w-9 rounded-full flex items-center justify-center transition-all ${
          inWishlist
            ? 'bg-brand-600 text-white'
            : 'bg-white/90 text-ink opacity-0 group-hover:opacity-100 hover:bg-ink hover:text-white'
        }`}
      >
        <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
      </button>

      {/* Bottom meta */}
      <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between text-white">
        <div className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="editorial-label text-white/70">{product.brand}</div>
          <div className={`font-display ${emphasis ? 'text-xl md:text-2xl' : 'text-base md:text-lg'} leading-tight text-balance`}>
            {product.title}
          </div>
          <div className="mt-1 font-mono text-xs">{formatPrice(product.price)}</div>
        </div>
        <button
          aria-label="Quick view"
          className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 h-10 w-10 rounded-full bg-white text-ink flex items-center justify-center hover:bg-brand-500 hover:text-white"
          onClick={(e) => {
            e.preventDefault();
            openQuickView(product.id);
          }}
        >
          <Plus size={16} />
        </button>
      </div>
    </motion.a>
  );
}

/* ─────────────────────────  SCROLL MARQUEE  ───────────────────────── */

function ScrollMarqueeSection() {
  return (
    <section className="bg-surface-alt py-12 md:py-16 border-y rule-hair relative">
      <div className="container-page mb-4">
        <span className="editorial-label">Ch. 03.B — On the move</span>
      </div>
      <ScrollMarquee text="considered · essentials · made on earth" speed={0.55} />
    </section>
  );
}

/* ─────────────────────────  THE EDIT (cinematic)  ───────────────────────── */

function EditSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section ref={ref} className="relative min-h-[560px] md:min-h-[640px] md:h-[100vh] overflow-hidden bg-ink text-white">
      {/* Pexels #15289231 — woman in beige coat walking on a European city
          street. Classic, long outerwear, fully clothed, landscape. */}
      <motion.video
        style={{ y: bgY, scale: 1.15 }}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1800&q=85"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      >
        <source
          src="https://videos.pexels.com/video-files/15289231/15289231-hd_1920_1080_50fps.mp4"
          type="video/mp4"
        />
      </motion.video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-ink/70" />
      {/* Cosmic star field for the editorial mood */}
      <div className="absolute inset-0 opacity-80">
        <ParticleFieldVariant variant="stars" density={120} />
      </div>

      <motion.div
        style={{ y: titleY }}
        className="relative z-10 container-page h-full flex flex-col justify-between gap-10 py-12 md:py-16"
      >
        <div className="flex items-baseline justify-between">
          <span className="editorial-label text-white/70">Ch. 04 — The Edit</span>
          <span className="editorial-label text-white/70 hidden md:inline">Vol. I · FW25</span>
        </div>

        <div className="max-w-3xl">
          <Reveal>
            <h2 className="headline-display text-[clamp(2rem,7vw,6rem)] text-white text-balance">
              A wardrobe of <em className="font-display italic text-brand-400">considered</em> essentials —
              designed to be worn together, season after season.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              to="/shop"
              className="mt-8 md:mt-10 inline-flex items-center gap-3 border border-white/30 hover:border-white rounded-full pl-6 pr-2 py-2 transition-colors group"
            >
              <span className="text-sm tracking-wide">View the full edit</span>
              <span className="h-9 w-9 rounded-full bg-white text-ink flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="flex items-end justify-between">
          <div className="editorial-label text-white/60 max-w-xs hidden md:block">
            Photographed on the Norwegian coast. Styled in raw linen, merino, and full-grain leather.
          </div>
          <div className="font-mono text-xs text-white/70">01 / 04</div>
        </div>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────  MANIFESTO  ───────────────────────── */

function ManifestoSection() {
  const words = ['Made', 'with', 'care.', 'Built', 'to', 'last.'];

  // Subtle particle accent
  return (
    <section className="relative overflow-hidden bg-surface text-ink py-28 md:py-40">
      {/* Background decoration */}
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 h-[120%] w-[60%] opacity-60 blur-3xl"
           style={{ background: 'radial-gradient(circle at center, rgba(240,138,91,0.35), transparent 60%)' }} />
      <div className="absolute inset-0 opacity-80">
        <ParticleFieldVariant variant="snow" density={55} />
      </div>

      <div className="container-page relative z-10">
        <div className="editorial-label mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-ink/50" /> Manifesto
        </div>
        <h2 className="headline-display text-[clamp(2.25rem,9.5vw,9rem)] leading-[0.9] max-w-[18ch]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className={`inline-block mr-[0.2em] ${
                i === 1 || i === 4 ? 'italic text-ink/70' : ''
              } ${i === 5 ? 'text-brand-600' : ''}`}
            >
              {w}
            </motion.span>
          ))}
        </h2>

        <div className="mt-16 grid md:grid-cols-3 gap-10 border-t rule-hair pt-10">
          {[
            { k: '01', t: 'Natural fibres only', d: 'Linen, merino, full-grain leather. Nothing synthetic near the skin.' },
            { k: '02', t: 'Small-batch production', d: 'Made in runs of a few hundred. When they’re gone, they’re gone.' },
            { k: '03', t: 'Lifetime repairs', d: 'Every seam backed for life. Send it back, we’ll stitch it up.' },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.12}>
              <div>
                <div className="font-mono text-xs text-brand-600 mb-4">— {m.k}</div>
                <h3 className="font-display text-2xl mb-3 leading-tight">{m.t}</h3>
                <p className="text-ink-soft text-sm leading-relaxed">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
