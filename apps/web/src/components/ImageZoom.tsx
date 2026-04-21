import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** Zoom factor on hover */
  zoom?: number;
}

/**
 * Hover-magnifier: desktop moves the image behind the window to follow cursor.
 * On touch devices, gracefully becomes a pinch-zoomable contained image.
 */
export function ImageZoom({ src, alt, className = '', zoom = 2 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  }

  return (
    <div
      ref={ref}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={onMove}
      className={`relative overflow-hidden cursor-zoom-in ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        animate={{
          scale: active ? zoom : 1,
        }}
        style={{
          transformOrigin: `${origin.x}% ${origin.y}%`,
        }}
        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
        className="h-full w-full object-cover select-none"
      />
      {/* Subtle zoom indicator */}
      <div
        className={`absolute right-4 bottom-4 px-2.5 py-1 rounded-full bg-ink/70 text-white text-[10px] font-mono uppercase tracking-[0.25em] transition-opacity ${
          active ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Hover to zoom
      </div>
    </div>
  );
}
