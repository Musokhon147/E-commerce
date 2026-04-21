import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { FashionParticleField } from '@/components/FashionParticleField';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { useTilt } from '@/components/useTilt';
import { TextScramble } from '@/components/TextScramble';

interface Article {
  slug: string;
  chapter: string;
  title: string;
  excerpt: string;
  date: string;
  readMin: number;
  image: string;
  body: string[];
}

const ARTICLES: Article[] = [
  {
    slug: 'on-quietness',
    chapter: 'Ch. 11.A',
    title: 'On quietness.',
    excerpt:
      'Why we stopped chasing the loudest silhouette — and what we found when we looked for the pieces that whisper.',
    date: 'Apr 2026',
    readMin: 4,
    image: 'https://images.unsplash.com/photo-1485518882345-15568b007407?w=1600&q=85',
    body: [
      'There is a particular kind of piece we keep coming back to. It does not announce itself. You wear it for a year, and one day you notice it has become the backbone of your closet — worn more than any of the louder, newer things.',
      'We designed this season around those pieces. Overshirts that age. Merino knits that travel. Leather that earns a patina. They are meant to be worn together, quietly, season after season.',
      'Loudness is easy. Quietness is harder — and it lasts longer.',
    ],
  },
  {
    slug: 'the-linen-study',
    chapter: 'Ch. 11.B',
    title: 'The linen study.',
    excerpt:
      'Notes from our mill visit in the Baltic: how the fibre is spun, the water that matters, and why heavier is better.',
    date: 'Mar 2026',
    readMin: 6,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1600&q=85',
    body: [
      'We spent three days at a mill on the Lithuanian coast. The water they use to soften the raw flax is from a river that has done exactly this for four hundred years. You can taste it — the fabric has a quality you cannot engineer.',
      'Heavier linen (200+ gsm) drapes better, lasts longer, and wrinkles in a way that looks intentional. Cheaper, lighter linen looks cheap by the second wear.',
      'We specced our linen at 240gsm, which is heavier than most luxury houses. That is the whole story.',
    ],
  },
  {
    slug: 'how-we-mend',
    chapter: 'Ch. 11.C',
    title: 'How we mend.',
    excerpt:
      'Every piece we make is backed for life. Here is what that actually means — and how to send yours in.',
    date: 'Feb 2026',
    readMin: 3,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1600&q=85',
    body: [
      'Send us any piece with seam wear, pilling, a missing button, a blown pocket — we will fix it. Free, forever. We pay return shipping both ways.',
      'We built this into our margins from day one. The alternative — pieces going to landfill after two seasons — is no alternative at all.',
      'Email repairs@atelier-nord.com with a photo. We will send a pre-paid label within 48 hours.',
    ],
  },
  {
    slug: 'fw25-lookbook',
    chapter: 'Ch. 11.D',
    title: 'FW/25 lookbook.',
    excerpt:
      'The full collection, photographed on the Norwegian coast over three days of hard weather.',
    date: 'Jan 2026',
    readMin: 2,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=85',
    body: [
      'We went north. The light was thin, the wind was constant, and the pieces looked like they belonged.',
      'This is the way we always want to photograph — in real weather, on real bodies, on the ground they were designed for.',
    ],
  },
];

export function JournalPage() {
  const { slug } = useParams();
  const article = slug ? ARTICLES.find((a) => a.slug === slug) : null;

  if (article) {
    return <JournalArticle article={article} />;
  }
  return <JournalIndex />;
}

function JournalIndex() {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title="Journal"
        description="Essays on natural fibres, the atelier, and the quiet pieces we live in."
      />

      <section className="relative overflow-hidden bg-[#f3efe8] grain">
        <div className="absolute inset-0 opacity-60">
          <FashionParticleField density={30} />
        </div>
        <div className="container-page relative z-10 py-16 md:py-24">
          <Reveal>
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" />
              <TextScramble text="Ch. 11 — The journal" speed={0.03} />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-6 headline-display text-[clamp(2.75rem,9vw,8rem)] leading-[0.9]">
              Notes from the <em className="italic text-brand-600">atelier.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-xl text-ink-soft">
              Essays on what we make, the hands that make them, and the clothes we cannot stop
              wearing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <ul className="grid md:grid-cols-2 gap-x-6 gap-y-12 lg:gap-y-16">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 2) * 0.1}>
              <JournalCard article={a} />
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}

function JournalCard({ article }: { article: Article }) {
  const tilt = useTilt<HTMLLIElement>({ max: 5 });
  return (
    <motion.li
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1000 }}
      className="group"
      data-cursor="view"
    >
      <Link to={`/journal/${article.slug}`} className="block">
        <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#eae6df]">
          <motion.img
            src={article.image}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover duotone-hover"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="mt-5 flex items-baseline justify-between">
          <span className="editorial-label text-brand-600">{article.chapter}</span>
          <span className="editorial-label text-ink-muted">
            {article.date} · {article.readMin} min
          </span>
        </div>
        <h2 className="mt-3 headline-display text-3xl md:text-4xl leading-[0.95] group-hover:italic transition-all">
          {article.title}
        </h2>
        <p className="mt-3 text-ink-soft text-sm leading-relaxed">{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1 editorial-label text-ink group-hover:text-brand-600 transition-colors">
          Read the piece <ArrowUpRight size={12} />
        </span>
      </Link>
    </motion.li>
  );
}

function JournalArticle({ article }: { article: Article }) {
  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title={article.title}
        description={article.excerpt}
        image={article.image}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          datePublished: article.date,
          image: article.image,
          description: article.excerpt,
          author: { '@type': 'Organization', name: 'Commerce / Atelier Nord' },
        }}
      />

      <section className="container-page pt-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Journal', to: '/journal' },
            { label: article.title },
          ]}
        />
      </section>

      <article className="container-page py-12 md:py-16 max-w-3xl">
        <Reveal>
          <div className="editorial-label text-brand-600 mb-4">{article.chapter}</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="headline-display text-[clamp(2.25rem,6vw,5rem)] leading-[0.95] mb-8">
            {article.title}
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex items-center gap-4 editorial-label text-ink-muted mb-10">
            <span>{article.date}</span>
            <span className="h-3 w-px bg-ink/20" />
            <span>{article.readMin} minute read</span>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="aspect-[16/10] rounded-sm overflow-hidden bg-[#eae6df] mb-10">
            <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <div className="space-y-6 font-display text-lg md:text-xl leading-[1.55] text-ink-soft">
          {article.body.map((p, i) => (
            <Reveal key={i} delay={0.25 + i * 0.05}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.5}>
          <div className="mt-14 pt-8 border-t rule-hair">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 editorial-label hover:text-ink"
            >
              ← All journal entries
            </Link>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
