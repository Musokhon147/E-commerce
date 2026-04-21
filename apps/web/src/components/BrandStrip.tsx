import { Marquee } from './Marquee';

const BRANDS = [
  { name: 'VERSACE', font: 'font-display italic' },
  { name: 'ZARA', font: 'font-sans font-black tracking-[0.1em]' },
  { name: 'GUCCI', font: 'font-display' },
  { name: 'PRADA', font: 'font-display' },
  { name: 'Calvin Klein', font: 'font-sans font-bold tracking-wide' },
  { name: 'BALENCIAGA', font: 'font-sans font-black tracking-[0.3em]' },
  { name: 'Hermès', font: 'font-display italic' },
  { name: 'Saint Laurent', font: 'font-sans font-light uppercase tracking-[0.3em]' },
];

/**
 * Dark marquee strip with designer brand name "logos" — Shop.co style.
 */
export function BrandStrip() {
  const items = BRANDS.map((b) => ({ name: b.name, font: b.font }));
  // Duplicate so translate -50% loops seamlessly
  const doubled = [...items, ...items];

  return (
    <div className="bg-ink text-white overflow-hidden border-y border-ink">
      <div className="flex gap-16 md:gap-24 whitespace-nowrap animate-marquee py-8 md:py-10 will-change-transform">
        {doubled.map((b, i) => (
          <span key={i} className={`${b.font} text-2xl md:text-4xl leading-none shrink-0`}>
            {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}
