import { useState, useCallback, type MouseEvent as ReactMouseEvent } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

let counter = 0;

/**
 * Hook that returns an onClick handler and ripple elements.
 * Adds a brand-orange material-style ripple from the click point.
 */
export function useRipple(color = 'rgba(231,106,58,0.25)') {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const onClick = useCallback((e: ReactMouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = ++counter;
    setRipples((prev) => [...prev, { id, x, y, size }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
  }, []);

  const rippleElements = ripples.map((r) => (
    <span
      key={r.id}
      aria-hidden
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        left: r.x,
        top: r.y,
        width: r.size,
        height: r.size,
        borderRadius: '50%',
        background: color,
        transform: 'scale(0)',
        animation: 'ripple-expand 0.65s ease-out forwards',
      }}
    />
  ));

  return { onClick, rippleElements };
}
