interface MarqueeProps {
  items: string[];
  className?: string;
  separator?: string;
}

/**
 * Infinite editorial ticker. Pure CSS animation — pauses on hover.
 */
export function Marquee({ items, className = '', separator = '✦' }: MarqueeProps) {
  // Duplicate so the -50% translate loops seamlessly
  const doubled = [...items, ...items];
  return (
    <div className={`overflow-hidden group ${className}`}>
      <div className="flex gap-14 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused] will-change-transform">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-14 font-mono text-[11px] uppercase tracking-[0.28em]">
            {item}
            <span className="text-brand-500 text-base leading-none" aria-hidden>
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
