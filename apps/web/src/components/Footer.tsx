import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import { Marquee } from './Marquee';
import { Magnetic } from './Magnetic';
import { Reveal } from './Reveal';
import { useToast } from './Toast';
import { ParticleFieldVariant } from './ParticleFieldVariants';

const COLS: Record<string, Array<{ label: string; to: string }>> = {
  Shop: [
    { label: 'Women', to: '/shop?category=women' },
    { label: 'Men', to: '/shop?category=men' },
    { label: 'Accessories', to: '/shop?category=accessories' },
    { label: 'Shoes', to: '/shop?category=shoes' },
    { label: 'Gift cards', to: '/gift-cards' },
  ],
  Atelier: [
    { label: 'Our story', to: '/about' },
    { label: 'Visit the atelier', to: '/atelier' },
    { label: 'Journal', to: '/journal' },
    { label: 'Lookbook', to: '/journal/fw25-lookbook' },
  ],
  Help: [
    { label: 'Contact', to: '/contact' },
    { label: 'Shipping & Returns', to: '/shipping' },
    { label: 'FAQ', to: '/faq' },
  ],
  Legal: [
    { label: 'Terms', to: '#' },
    { label: 'Privacy', to: '#' },
    { label: 'Cookies', to: '#' },
    { label: 'Accessibility', to: '#' },
  ],
};

export function Footer() {
  const push = useToast((s) => s.push);
  const [email, setEmail] = useState('');

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      push({ kind: 'error', message: 'Invalid email' });
      return;
    }
    push({ kind: 'success', message: 'Subscribed · welcome' });
    setEmail('');
  }

  return (
    <footer className="relative bg-ink text-white overflow-hidden">
      {/* Starfield background */}
      <div className="absolute inset-0 opacity-60">
        <ParticleFieldVariant variant="stars" density={80} />
      </div>

      {/* Brand marquee */}
      <div className="relative border-b border-white/10">
        <Marquee
          items={['Atelier Nord', 'Made on earth', 'Est. MMXXV', 'Quiet pieces for loud living']}
          separator="✦"
          className="py-5 text-white/70"
        />
      </div>

      {/* HERO ATELIER */}
      <div className="container-page relative z-10 py-20 md:py-28 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-start">
        <div>
          <Reveal>
            <div className="editorial-label text-white/70 flex items-center gap-3 mb-6">
              <span className="h-px w-6 bg-white/40" /> Ch. 10 — The atelier
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="headline-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] text-white">
              Visit the <em className="italic text-brand-400">atelier.</em>
              <br />
              Karlavägen 42,
              <br />
              Stockholm.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-white/70 max-w-sm">
              Open Tuesday — Saturday · 11–18
              <br />
              Walk-ins welcome. Leave the sneakers on.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Magnetic strength={0.2} radius={120} className="inline-block mt-8">
              <a
                href="https://maps.google.com/?q=Karlavägen+42+Stockholm"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-white/30 hover:border-white pl-6 pr-2 py-2 transition-colors"
              >
                <span className="text-sm tracking-wide">Get directions</span>
                <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        {/* Newsletter */}
        <div>
          <Reveal delay={0.15}>
            <div className="editorial-label text-white/70 flex items-center gap-3 mb-6">
              <Mail size={14} /> The dispatch
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <h3 className="font-display text-3xl md:text-4xl text-white leading-tight text-balance max-w-md">
              Occasional letters on new pieces, the archive, and mending tips.
            </h3>
          </Reveal>
          <Reveal delay={0.35}>
            <form
              onSubmit={handleSubscribe}
              className="mt-8 flex items-end gap-3 border-b border-white/20 pb-3 max-w-md"
            >
              <div className="flex-1">
                <label className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/50 block">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@atelier-nord.com"
                  className="w-full bg-transparent border-0 text-white placeholder-white/30 focus:outline-none pt-1.5"
                />
              </div>
              <Magnetic strength={0.25} radius={80}>
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="h-10 w-10 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center transition-all hover:rotate-45"
                >
                  <ArrowUpRight size={16} />
                </button>
              </Magnetic>
            </form>
          </Reveal>

          {/* Social */}
          <Reveal delay={0.45}>
            <div className="mt-10 flex items-center gap-3">
              {[
                { label: 'Instagram', Icon: Instagram },
                { label: 'Twitter', Icon: Twitter },
                { label: 'YouTube', Icon: Youtube },
              ].map(({ label, Icon }) => (
                <Magnetic key={label} strength={0.3} radius={60}>
                  <a
                    href="#"
                    aria-label={label}
                    className="h-11 w-11 rounded-full border border-white/20 hover:border-brand-500 hover:bg-brand-500 flex items-center justify-center transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-page relative z-10 border-t border-white/10 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
        {Object.entries(COLS).map(([title, links]) => (
          <Reveal key={title}>
            <div>
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/50 mb-4">
                {title}
              </div>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-white/80 hover:text-brand-400 inline-flex items-center gap-1 group transition-colors"
                    >
                      {l.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Giant footer type */}
      <div className="relative overflow-hidden border-t border-white/10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="flex gap-16 whitespace-nowrap py-10 md:py-14"
          aria-hidden
        >
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="headline-display text-[clamp(5rem,14vw,13rem)] text-white/5 leading-none shrink-0"
            >
              commerce <span className="text-brand-500/30">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom meta */}
      <div className="container-page relative z-10 border-t border-white/10">
        <div className="py-6 flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-8 text-[11px] font-mono tracking-[0.15em] uppercase text-white/50">
          <span>© {new Date().getFullYear()} Commerce</span>
          <span className="hidden md:inline">·</span>
          <span>All rights reserved</span>
          <span className="md:ml-auto">Built on earth · crafted with care</span>
        </div>
      </div>
    </footer>
  );
}
