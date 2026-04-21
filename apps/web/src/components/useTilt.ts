import { useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface TiltOptions {
  /** Max rotation in degrees. 10 is noticeable, 4 is subtle. */
  max?: number;
  /** Spring stiffness */
  stiffness?: number;
  damping?: number;
}

/**
 * Tracks cursor position over an element and returns spring-smoothed
 * rotateX/rotateY motion values for 3D card tilting.
 *
 * Usage:
 *   const tilt = useTilt({ max: 10 });
 *   <motion.div
 *     ref={tilt.ref}
 *     onMouseMove={tilt.onMouseMove}
 *     onMouseLeave={tilt.onMouseLeave}
 *     style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1000 }}
 *   />
 */
export function useTilt<T extends HTMLElement = HTMLAnchorElement>({
  max = 10,
  stiffness = 200,
  damping = 20,
}: TiltOptions = {}) {
  const ref = useRef<T>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness, damping });
  const rotateY = useSpring(ry, { stiffness, damping });

  function onMouseMove(e: ReactMouseEvent<T>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
  }

  function onMouseLeave() {
    rx.set(0);
    ry.set(0);
  }

  return { ref, onMouseMove, onMouseLeave, rotateX, rotateY };
}
