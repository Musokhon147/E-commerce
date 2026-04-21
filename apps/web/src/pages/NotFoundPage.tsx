import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ParticleFieldVariant } from '@/components/ParticleFieldVariants';
import { Magnetic } from '@/components/Magnetic';
import { Reveal } from '@/components/Reveal';

export function NotFoundPage() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 22 });
  const sy = useSpring(my, { stiffness: 60, damping: 22 });
  // The giant "404" follows the cursor slightly
  const tx = useTransform(sx, [0, 1], [-30, 30]);
  const ty = useTransform(sy, [0, 1], [-20, 20]);
  // Counter-parallax on subtitle for depth
  const sxInv = useTransform(sx, [0, 1], [10, -10]);
  const syInv = useTransform(sy, [0, 1], [6, -6]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden min-h-[calc(100vh-8rem)] bg-ink text-white grain flex items-center justify-center"
    >
      {/* Star field bg */}
      <div className="absolute inset-0 opacity-80">
        <ParticleFieldVariant variant="stars" density={140} />
      </div>
      {/* Warm glow accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-40 opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(231,106,58,0.35), transparent 55%)',
        }}
      />

      <div className="relative z-10 container-page text-center py-20">
        <Reveal>
          <div className="editorial-label text-white/60 mb-10 flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-white/40" /> Off the map
          </div>
        </Reveal>

        {/* The 404 */}
        <motion.div
          style={{ x: tx, y: ty }}
          className="relative inline-block"
        >
          <motion.h1
            className="headline-display text-[clamp(8rem,28vw,22rem)] leading-[0.85] text-white"
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '-0.04em' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            4<motion.span
              className="inline-block italic text-brand-500"
              animate={{ rotate: [0, -4, 4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              0
            </motion.span>
            4
          </motion.h1>
          {/* Floating decorative stars */}
          <motion.span
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-4 -right-6 text-brand-500"
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0 C12 7 14 10 24 12 C14 14 12 17 12 24 C12 17 10 14 0 12 C10 10 12 7 12 0 Z" />
            </svg>
          </motion.span>
          <motion.span
            aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-6 -left-8 text-white/50"
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0 C12 7 14 10 24 12 C14 14 12 17 12 24 C12 17 10 14 0 12 C10 10 12 7 12 0 Z" />
            </svg>
          </motion.span>
        </motion.div>

        <Reveal delay={0.2}>
          <motion.p
            style={{ x: sxInv, y: syInv }}
            className="mt-10 max-w-xl mx-auto text-xl md:text-2xl text-white/80 font-display"
          >
            This page is <em className="italic text-brand-400">lost</em> in the archive.
            <br />
            <span className="text-white/50 text-base font-sans">
              Or maybe it was never made. Either way — let's get you back.
            </span>
          </motion.p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.25} radius={120}>
              <Link
                to="/"
                className="group relative inline-flex items-center gap-3 rounded-full bg-brand-500 hover:bg-brand-600 text-white pl-6 pr-2 py-2 overflow-hidden transition-colors"
              >
                <span className="text-sm tracking-wide">Back to home</span>
                <span className="h-11 w-11 rounded-full bg-ink flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </Magnetic>
            <Link
              to="/shop"
              className="editorial-label text-white/70 hover:text-white underline decoration-white/30 hover:decoration-white inline-flex items-center gap-2"
            >
              Browse the shop
            </Link>
          </div>
        </Reveal>

        {/* Mono meta */}
        <div className="mt-20 font-mono text-[10px] tracking-[0.3em] uppercase text-white/40">
          Error code · 404 · path not found
        </div>
      </div>
    </div>
  );
}
