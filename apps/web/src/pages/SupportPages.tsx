import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Magnetic } from '@/components/Magnetic';
import { FieldUnderline } from '@/components/FieldUnderline';
import { useToast } from '@/components/Toast';
import { FashionParticleField } from '@/components/FashionParticleField';
import { TextScramble } from '@/components/TextScramble';

/* ─────────────────────── FAQ ─────────────────────── */

const FAQS = [
  {
    category: 'Orders',
    items: [
      { q: 'How long does shipping take?', a: 'Standard shipping is 3–5 business days within Europe, 5–8 worldwide. Free over $100.' },
      { q: 'Can I change or cancel my order?', a: 'Yes, within 2 hours of placing it. Email orders@atelier-nord.com with your order number.' },
      { q: 'Do you ship worldwide?', a: 'Yes, to every country with a reliable postal service. Customs duties may apply outside the EU.' },
    ],
  },
  {
    category: 'Returns',
    items: [
      { q: 'What is your return policy?', a: '30 days from delivery. Unworn, tags attached. We\'ll send a pre-paid return label.' },
      { q: 'Do you refund the original shipping?', a: 'Yes — shipping both ways is on us. No questions asked.' },
      { q: 'Can I exchange for a different size?', a: 'Absolutely. Email us the new size and we\'ll hold stock for you while the return is in transit.' },
    ],
  },
  {
    category: 'Fit & care',
    items: [
      { q: 'Do your pieces run true to size?', a: 'Generally yes. Between sizes? Size up for structured pieces, down for knitwear.' },
      { q: 'How do I care for linen?', a: 'Cold wash, line dry, iron while damp. Our pieces only get better with age — wrinkles are part of it.' },
      { q: 'Can you repair a piece I bought from you?', a: 'Yes. For life. Seams, buttons, small tears — send it in and we\'ll fix it. Free, both ways.' },
    ],
  },
];

export function FAQPage() {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta title="FAQ" description="Answers to the most common questions about orders, returns, and care." />
      <SupportHero chapter="Ch. 14 — FAQ" title="Answers." accent="." tagline="Everything commonly asked, in one place." />
      <section className="container-page py-12 md:py-16 max-w-3xl">
        {FAQS.map((group) => (
          <Reveal key={group.category}>
            <div className="mb-10">
              <h2 className="editorial-label text-brand-600 mb-4">— {group.category}</h2>
              <ul className="divide-y rule-hair border-t rule-hair">
                {group.items.map((f) => (
                  <FAQItem key={f.q} q={f.q} a={f.a} />
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-start justify-between gap-6 py-5 text-left group"
      >
        <span className="font-display text-lg md:text-xl leading-tight">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-ink-muted group-hover:text-ink shrink-0 pt-1.5"
          aria-hidden
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-ink-soft leading-relaxed max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ─────────────────────── Shipping & Returns ─────────────────────── */

export function ShippingPage() {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title="Shipping & Returns"
        description="Free shipping over $100. 30-day returns. Lifetime repairs. Everything you need to know."
      />
      <SupportHero chapter="Ch. 15 — Shipping & Returns" title="No fine print." accent="" tagline="30-day returns. Lifetime repairs. Shipping both ways on us." />
      <section className="container-page py-12 md:py-16 max-w-3xl">
        {[
          {
            num: '01',
            title: 'Shipping',
            body: [
              'Standard delivery: 3–5 business days within Europe, 5–8 worldwide.',
              'Free shipping on orders over $100 · carbon-offset on every parcel.',
              'Express and next-day options at checkout for supported regions.',
            ],
          },
          {
            num: '02',
            title: 'Returns',
            body: [
              '30 days from delivery. Unworn, tags attached.',
              'Free return shipping both ways — we\'ll email a pre-paid label.',
              'Refunds process within 5 business days of receipt at our warehouse.',
            ],
          },
          {
            num: '03',
            title: 'Repairs',
            body: [
              'Every piece is backed for life. Seams, buttons, small tears.',
              'Email repairs@atelier-nord.com with a photo of the issue.',
              'We\'ll send a pre-paid label within 48 hours.',
            ],
          },
        ].map((s, i) => (
          <Reveal key={s.num} delay={i * 0.08}>
            <div className="py-10 border-b rule-hair">
              <div className="editorial-label text-brand-600 mb-3">— {s.num}</div>
              <h2 className="font-display text-3xl md:text-4xl mb-4 leading-tight">{s.title}</h2>
              <ul className="space-y-2 text-ink-soft">
                {s.body.map((line) => (
                  <li key={line} className="pl-4 border-l-2 border-brand-500/30 text-sm leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}

/* ─────────────────────── Contact ─────────────────────── */

export function ContactPage() {
  const push = useToast((s) => s.push);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 700));
    setSending(false);
    push({ kind: 'success', message: "Sent · we'll reply within 24h" });
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta title="Contact" description="Get in touch with the atelier." />
      <SupportHero chapter="Ch. 16 — Contact" title="Get in" accent=" touch." tagline="We read every email. Usually reply within 24 hours." />
      <section className="container-page py-12 md:py-16 grid md:grid-cols-[1fr_1fr] gap-12 lg:gap-20 max-w-5xl">
        {/* Left — channels */}
        <Reveal>
          <div className="space-y-8">
            {[
              { Icon: Mail, label: 'Email', value: 'hello@atelier-nord.com', href: 'mailto:hello@atelier-nord.com' },
              { Icon: Phone, label: 'Phone', value: '+46 8 123 456 78', href: 'tel:+4681234567' },
              { Icon: MessageCircle, label: 'Chat', value: 'Live during open hours', href: '#' },
            ].map(({ Icon, label, value, href }) => (
              <a key={label} href={href} className="group flex items-start gap-4">
                <span className="h-10 w-10 rounded-full bg-ink text-white flex items-center justify-center shrink-0 group-hover:bg-brand-600 transition-colors">
                  <Icon size={16} />
                </span>
                <div>
                  <div className="editorial-label text-ink-muted">{label}</div>
                  <div className="font-display text-lg group-hover:text-brand-600 transition-colors">
                    {value}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="space-y-4">
            <FieldUnderline label="Your name" name="name" required />
            <FieldUnderline label="Email" type="email" name="email" required />
            <FieldUnderline label="Subject" name="subject" />
            <div className="relative pt-6 pb-2">
              <label className="absolute left-0 top-2 font-mono uppercase text-[10px] tracking-[0.25em] text-brand-600">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="block w-full border-0 border-b border-ink/20 focus:border-ink bg-transparent pb-2 pt-2 text-base focus:outline-none resize-none"
              />
            </div>
            <div className="pt-6">
              <Magnetic strength={0.2} radius={100}>
                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2 disabled:opacity-60"
                >
                  <span className="text-sm">{sending ? 'Sending…' : 'Send message'}</span>
                  <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </section>
    </div>
  );
}

/* ─────────────────────── Gift Cards ─────────────────────── */

export function GiftCardsPage() {
  const [amount, setAmount] = useState(100);
  const push = useToast((s) => s.push);

  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta title="Gift cards" description="Give someone the gift of choice. Digital, instant, and never expires." />
      <SupportHero chapter="Ch. 17 — Gift cards" title="For someone" accent=" particular." tagline="Digital. Instant. Never expires." />
      <section className="container-page py-12 md:py-16 grid md:grid-cols-[1.1fr_1fr] gap-10 items-start max-w-5xl">
        {/* Card preview */}
        <Reveal>
          <motion.div
            whileHover={{ rotate: -1, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="aspect-[16/10] rounded-lg bg-gradient-to-br from-ink via-ink to-brand-700 text-white p-8 md:p-10 flex flex-col justify-between shadow-[0_30px_80px_-30px_rgba(0,0,0,0.4)] relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="editorial-label text-white/60">Atelier Nord · Gift card</div>
              <div className="mt-2 headline-display text-4xl md:text-5xl">
                ${amount}
              </div>
            </div>
            <div className="relative z-10 font-mono text-[10px] tracking-[0.25em] uppercase text-white/50">
              **** **** **** 2025
            </div>
            {/* Decorative star */}
            <span className="absolute -top-6 -right-6 text-brand-500 text-6xl rotate-12" aria-hidden>
              ✦
            </span>
          </motion.div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              push({ kind: 'success', message: 'Added to bag' });
            }}
            className="space-y-6"
          >
            <div>
              <div className="editorial-label text-brand-600 mb-3">— Amount</div>
              <div className="flex flex-wrap gap-2">
                {[50, 100, 150, 250, 500].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAmount(v)}
                    className={`h-10 px-4 rounded-sm border text-sm font-mono transition-all ${
                      amount === v
                        ? 'border-ink bg-ink text-white'
                        : 'border-surface-border hover:border-ink'
                    }`}
                  >
                    ${v}
                  </button>
                ))}
              </div>
            </div>
            <FieldUnderline label="Recipient name" name="recipient" required />
            <FieldUnderline label="Recipient email" type="email" name="recipientEmail" required />
            <FieldUnderline label="Your name" name="sender" required />
            <div className="relative pt-6 pb-2">
              <label className="absolute left-0 top-2 font-mono uppercase text-[10px] tracking-[0.25em] text-brand-600">
                Note (optional)
              </label>
              <textarea
                name="note"
                rows={3}
                className="block w-full border-0 border-b border-ink/20 focus:border-ink bg-transparent pb-2 pt-2 text-base focus:outline-none resize-none"
              />
            </div>
            <Magnetic strength={0.2} radius={100}>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2"
              >
                <span className="text-sm">Add ${amount} gift card</span>
                <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            </Magnetic>
          </form>
        </Reveal>
      </section>
    </div>
  );
}

/* ─────────────────────── Shared support hero ─────────────────────── */

function SupportHero({
  chapter,
  title,
  accent,
  tagline,
}: {
  chapter: string;
  title: string;
  accent: string;
  tagline: string;
}) {
  const chapterLabel = chapter.split(' — ')[1] ?? chapter;
  return (
    <section className="relative overflow-hidden bg-[#f3efe8] grain">
      <div className="absolute inset-0 opacity-60">
        <FashionParticleField density={25} />
      </div>
      <div className="container-page relative z-10 py-16 md:py-20">
        <Reveal>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: chapterLabel }]} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 editorial-label flex items-center gap-3">
            <span className="h-px w-6 bg-ink/50" />
            <TextScramble text={chapter} speed={0.03} />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 className="mt-6 headline-display text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95]">
            {title}
            <em className="italic text-brand-600">{accent}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-5 max-w-xl text-ink-soft">{tagline}</p>
        </Reveal>
      </div>
    </section>
  );
}
