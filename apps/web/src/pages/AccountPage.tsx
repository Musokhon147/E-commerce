import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Heart, Package, Settings, LogOut, Sparkles } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';
import { Reveal } from '@/components/Reveal';

// Mock user (replace when backend is wired)
const user = {
  name: 'Sara Lindqvist',
  firstName: 'Sara',
  email: 'sara@example.com',
  since: 'MMXXV',
  tier: 'Founder',
  points: 2340,
  orderCount: 7,
  savedCount: 12,
};

const orders = [
  { number: 'N-10042', date: 'Apr 14, 2026', status: 'Shipped', amount: 218, items: 3 },
  { number: 'N-10029', date: 'Mar 03, 2026', status: 'Delivered', amount: 89, items: 1 },
  { number: 'N-10017', date: 'Feb 11, 2026', status: 'Delivered', amount: 345, items: 4 },
];

const savedAddresses = [
  { label: 'Home', line1: 'Karlavägen 42', line2: '114 49 Stockholm · SE' },
  { label: 'Studio', line1: 'Götgatan 12', line2: '118 46 Stockholm · SE' },
];

export function AccountPage() {
  return (
    <div className="relative bg-surface-alt text-ink">
      {/* ─────────── HERO GREETING ─────────── */}
      <section className="relative overflow-hidden grain bg-[#f3efe8]">
        <div className="absolute inset-0 opacity-70">
          <ParticleField density={55} />
        </div>

        <div className="container-page relative z-10 py-16 md:py-24">
          <Reveal>
            <div className="editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" /> Ch. 06 — Your copy
            </div>
          </Reveal>

          <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-10 items-end">
            <h1 className="headline-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9]">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block overflow-hidden"
              >
                <span className="inline-block">Welcome back,</span>
              </motion.span>
              <br />
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="inline-block italic text-brand-600"
              >
                {user.firstName}.
              </motion.span>
            </h1>

            <Reveal delay={0.4}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-6">
                <Stat label="Orders" value={user.orderCount} />
                <span className="h-10 w-px bg-ink/15 hidden sm:block" />
                <Stat label="Saved" value={user.savedCount} />
                <span className="h-10 w-px bg-ink/15 hidden sm:block" />
                <Stat label="Points" value={user.points} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────── ASYMMETRIC CARD GRID ─────────── */}
      <section className="container-page py-16 md:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-b rule-hair pb-5">
            <span className="editorial-label">Your atelier</span>
            <span className="editorial-label">Member since {user.since}</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5">
          {/* Recent orders — WIDE (md+) / stacked full-width on mobile */}
          <Reveal className="md:col-span-4">
            <Card>
              <CardHeader number="01" title="Recent orders" icon={<Package size={14} />} linkTo="/account/orders" linkLabel="View all orders" />
              <ul className="mt-6 divide-y rule-hair">
                {orders.map((o) => (
                  <li key={o.number} className="group flex items-center justify-between gap-3 py-4 cursor-pointer">
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[11px] tracking-[0.2em] text-ink-muted">{o.number}</div>
                      <div className="mt-1 font-display text-base sm:text-lg md:text-xl leading-tight truncate">
                        {o.items} {o.items === 1 ? 'piece' : 'pieces'}{' '}
                        <span className="italic text-ink-soft">— {o.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                      <span
                        className={`editorial-label hidden sm:inline ${
                          o.status === 'Shipped' ? 'text-brand-600' : 'text-ink-muted'
                        }`}
                      >
                        {o.status}
                      </span>
                      <span className="font-mono text-sm">${o.amount}</span>
                      <ArrowUpRight size={16} className="text-ink-muted transition-all group-hover:text-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Membership — matches Orders height via h-full on Card */}
          <Reveal delay={0.1} className="md:col-span-2">
            <Card tone="dark">
              <div className="relative flex flex-col min-h-[320px] h-full">
                <CardHeader number="02" title="Membership" icon={<Sparkles size={14} />} tone="dark" />
                <div className="flex-1 flex items-center justify-center py-6">
                  <div className="text-center">
                    <div className="editorial-label text-white/50">Tier</div>
                    <div className="mt-3 headline-display text-5xl md:text-6xl text-white leading-none">
                      {user.tier}
                    </div>
                    <div className="mt-4 font-mono text-xs text-white/60 tracking-[0.2em]">
                      {user.points.toLocaleString()} PTS
                    </div>
                  </div>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <div className="flex items-end justify-between text-xs">
                    <span className="text-white/60">Next: Atelier · 5,000 pts</span>
                    <span className="text-brand-400 font-mono">47%</span>
                  </div>
                  <div className="mt-2 h-0.5 w-full bg-white/10">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0.47 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                      className="h-full origin-left bg-brand-500"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Addresses */}
          <Reveal delay={0.15} className="md:col-span-3">
            <Card>
              <CardHeader number="03" title="Addresses" icon={<MapPin size={14} />} linkTo="/account/addresses" linkLabel="Manage" />
              <ul className="mt-5 space-y-4">
                {savedAddresses.map((a) => (
                  <li key={a.label} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="editorial-label text-brand-600">{a.label}</div>
                      <div className="mt-1 text-sm">{a.line1}</div>
                      <div className="text-xs text-ink-muted">{a.line2}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Wishlist */}
          <Reveal delay={0.2} className="md:col-span-3">
            <Card>
              <CardHeader number="04" title="Wishlist" icon={<Heart size={14} />} linkTo="/wishlist" linkLabel="Open" />
              <div className="mt-6 flex items-end justify-between">
                <div className="headline-display text-7xl leading-none">
                  {user.savedCount}
                </div>
                <div className="max-w-[50%] text-right">
                  <div className="editorial-label text-ink-muted">Pieces saved</div>
                  <p className="mt-2 text-xs text-ink-soft leading-relaxed">
                    We’ll ping you if anything drops in price or re-stocks.
                  </p>
                </div>
              </div>
              {/* Saved pieces image strip */}
              <div className="mt-5 flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200',
                  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200',
                  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200',
                  'https://images.unsplash.com/photo-1583496661160-fb5886a13d44?w=200',
                ].map((src, i) => (
                  <div
                    key={i}
                    className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-white bg-surface-alt"
                    style={{ transform: `translateY(${i % 2 === 0 ? 0 : -2}px)` }}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Settings list */}
        <Reveal delay={0.1}>
          <div className="mt-12 border-t rule-hair pt-8">
            <div className="editorial-label mb-6">Ch. 06.B — Preferences</div>
            <ul className="grid md:grid-cols-2 gap-x-12">
              {[
                { label: 'Profile & password', to: '/account/profile' },
                { label: 'Notifications', to: '/account/notifications' },
                { label: 'Payment methods', to: '/account/payment' },
                { label: 'Help & support', to: '/help' },
              ].map((s, i) => (
                <li key={s.label} className="border-b rule-hair">
                  <Link
                    to={s.to}
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-[10px] tracking-[0.25em] text-ink-muted w-6">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl">{s.label}</span>
                    </span>
                    <ArrowUpRight size={16} className="text-ink-muted transition-all group-hover:text-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-6">
              <button className="group inline-flex items-center gap-2 editorial-label hover:text-ink">
                <LogOut size={14} /> Sign out
              </button>
              <span className="editorial-label text-ink-muted">
                Signed in as {user.email}
              </span>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Card({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <div
      className={`relative h-full rounded-sm border p-6 md:p-7 overflow-hidden ${
        tone === 'dark' ? 'bg-ink text-white border-ink' : 'bg-white border-ink/10'
      }`}
    >
      {children}
    </div>
  );
}

function CardHeader({
  number,
  title,
  icon,
  linkTo,
  linkLabel,
  tone = 'light',
}: {
  number: string;
  title: string;
  icon: React.ReactNode;
  linkTo?: string;
  linkLabel?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <span className={`font-mono text-[10px] tracking-[0.25em] ${tone === 'dark' ? 'text-white/60' : 'text-ink-muted'}`}>
          — {number}
        </span>
        <span className={`editorial-label ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>{title}</span>
        <span className={`${tone === 'dark' ? 'text-brand-400' : 'text-brand-600'}`}>{icon}</span>
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className={`group inline-flex items-center gap-1 editorial-label ${
            tone === 'dark' ? 'text-white/70 hover:text-white' : 'text-ink-muted hover:text-ink'
          }`}
        >
          {linkLabel}
          <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="editorial-label text-ink-muted">{label}</div>
      <div className="mt-1 headline-display text-3xl md:text-4xl leading-none">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
    </div>
  );
}

// Small helper for the icon in settings (unused but keeps tree-shaking happy across imports)
export const _unused = Settings;
