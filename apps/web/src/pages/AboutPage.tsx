import { motion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';
import { FashionParticleField } from '@/components/FashionParticleField';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TextScramble } from '@/components/TextScramble';

export function AboutPage() {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title="About · The atelier"
        description="Who we are, why we make the way we do, and the pieces we can't stop wearing."
      />

      <section className="relative overflow-hidden bg-[#f3efe8] grain">
        <div className="absolute inset-0 opacity-70">
          <FashionParticleField density={25} shapes={['shirt', 'hanger', 'star']} />
        </div>
        <div className="container-page relative z-10 py-16 md:py-24">
          <Reveal>
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" />
              <TextScramble text="Ch. 13 — About" speed={0.03} />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-6 headline-display text-[clamp(2.5rem,9vw,8rem)] leading-[0.9]">
              We make <em className="italic text-brand-600">fewer</em>,
              <br />
              better things.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 md:py-24 max-w-4xl">
        <div className="prose-editorial space-y-10">
          <Reveal>
            <p className="font-display text-2xl md:text-3xl leading-[1.4] text-ink text-balance">
              Atelier Nord is a small studio in Stockholm. We design pieces meant to be worn
              together for years, not trends that last a season.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 border-y rule-hair py-10">
            {[
              { num: '01', title: 'Natural fibres', body: 'Linen, merino, cotton, full-grain leather. Nothing synthetic near the skin.' },
              { num: '02', title: 'Small batches', body: 'Runs of a few hundred at most. Made when needed, not on speculation.' },
              { num: '03', title: 'Repair for life', body: 'Every seam backed forever. Send it back, we\'ll stitch it up — free.' },
            ].map((m, i) => (
              <Reveal key={m.num} delay={i * 0.1}>
                <div>
                  <div className="font-mono text-xs text-brand-600 mb-3">— {m.num}</div>
                  <h3 className="font-display text-xl mb-2 leading-tight">{m.title}</h3>
                  <p className="text-ink-soft text-sm leading-relaxed">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <h2 className="headline-display text-4xl md:text-5xl mt-14 leading-[0.95]">
              How we got here.
            </h2>
          </Reveal>
          <div className="space-y-6 text-lg leading-[1.55] text-ink-soft">
            <Reveal delay={0.15}>
              <p>
                We started in 2023 with one overshirt. It was specced heavier than it needed to
                be, lined with raw silk instead of cupro, and took three pattern revisions to
                sit right on three different body types.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                It sold out in nine days. We made more — not more styles, more of the same piece
                in natural dye variations. That was the whole first year.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p>
                Today we have twelve essentials. We add maybe three new things a year. We remove
                about the same number. The idea is to build a closet, not fill a warehouse.
              </p>
            </Reveal>
          </div>

          {/* Manifesto image */}
          <Reveal delay={0.3}>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.6 }}
              className="mt-10 aspect-[16/10] rounded-sm overflow-hidden bg-[#eae6df]"
            >
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1800&q=85"
                alt="Atelier team"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="grid md:grid-cols-[1fr_2fr] gap-8 mt-14 border-t rule-hair pt-10">
              <div className="editorial-label text-brand-600">— The team</div>
              <div className="space-y-4 text-sm text-ink-soft leading-relaxed">
                <p>
                  Six people in a studio on Karlavägen. Two designers, two pattern makers, a seamstress
                  who has forty years on us, and a logistics person who thinks we ship too slowly.
                </p>
                <p>
                  We make everything with a network of mills across the Baltics, northern Portugal,
                  and one wool spinner in the Shetland Islands.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
