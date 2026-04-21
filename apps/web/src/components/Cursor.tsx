import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

/**
 * Editorial custom cursor.
 * - Small ring follows the mouse with spring lag
 * - Grows / fills on hover over interactive elements
 * - Shows "VIEW" label when over product cards (data-cursor="view")
 * - Leaves a trail of warm ember particles
 * - Hides on touch devices and respects prefers-reduced-motion
 */
export function Cursor() {
  const [visible, setVisible] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'link' | 'view'>('default');
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 600, damping: 40, mass: 0.3 });
  const ringY = useSpring(y, { stiffness: 600, damping: 40, mass: 0.3 });
  const dotX = useSpring(x, { stiffness: 1200, damping: 50, mass: 0.15 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 50, mass: 0.15 });

  // Ember trail refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastEmitRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hasHover = window.matchMedia('(hover: hover)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasHover || reduce) return;

    document.documentElement.style.cursor = 'none';

    // Setup canvas for fashion-themed cursor trail
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pre-compiled 24x24 paths — all lightweight glyphs that read at ~10px
    const STAR = new Path2D(
      'M12 0 C12 7 14 10 24 12 C14 14 12 17 12 24 C12 17 10 14 0 12 C10 10 12 7 12 0 Z',
    );
    const SPARKLE = new Path2D(
      'M12 2 L14.9 9.3 L22.5 10.2 L17 15.6 L18.5 23 L12 19.3 L5.5 23 L7 15.6 L1.5 10.2 L9.1 9.3 Z',
    );
    const HEART = new Path2D(
      'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
    );
    const SHAPES = [STAR, SPARKLE, HEART, STAR, STAR]; // bias toward stars

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      color: string;
      shape: Path2D;
      rot: number;
      vr: number;
    };
    const particles: P[] = [];
    const colors = ['#f08a5b', '#e76a3a', '#ffd9c2'];

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(1, 0, 0, 1, 0, 0);
      ctx?.scale(dpr, dpr);
    }
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let rafId = 0;

    function tick(now: number) {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Emit particle every ~60ms (slower emission since shapes are bigger than dots)
      if (visible && now - lastEmitRef.current > 60) {
        lastEmitRef.current = now;
        particles.push({
          x: mouseX,
          y: mouseY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 + 0.3,
          life: 0,
          maxLife: 900 + Math.random() * 400,
          size: Math.random() * 5 + 6, // 6-11px shapes
          color: colors[Math.floor(Math.random() * colors.length)]!,
          shape: SHAPES[Math.floor(Math.random() * SHAPES.length)]!,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.08,
        });
      }

      // Keep population bounded
      if (particles.length > 40) particles.splice(0, particles.length - 40);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        p.life += 16;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.008;
        p.rot += p.vr;

        const t = p.life / p.maxLife;
        const alpha = (1 - t) * 0.8;

        // Soft halo behind shape
        const haloR = p.size * 1.2;
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        halo.addColorStop(0, hexA(p.color, alpha * 0.4));
        halo.addColorStop(1, hexA(p.color, 0));
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Fashion shape
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        const scale = p.size / 24;
        ctx.scale(scale, scale);
        ctx.translate(-12, -12);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fill(p.shape);
        ctx.globalAlpha = 1;
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    function onMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);
    }

    function onLeave() {
      setVisible(false);
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        setHoverType('view');
        return;
      }
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="link"]',
      );
      if (interactive) {
        setHoverType('link');
        return;
      }
      setHoverType('default');
    }

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onResize = () => resize();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('resize', onResize);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [x, y, visible]);

  const ringSize = hoverType === 'view' ? 80 : hoverType === 'link' ? 44 : 28;
  const dotSize = hoverType === 'default' ? 4 : 0;

  return (
    <>
      {/* Ember trail canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9998] hidden md:block"
      />

      {/* Outer ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.85 : 1,
            backgroundColor:
              hoverType === 'view' ? 'rgba(231,106,58,0.95)' : 'rgba(231,106,58,0)',
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.4 }}
          className="rounded-full border border-brand-600 flex items-center justify-center"
          style={{ mixBlendMode: hoverType === 'view' ? 'normal' : 'difference' }}
        >
          <AnimatePresence mode="wait">
            {hoverType === 'view' && (
              <motion.span
                key="view"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-[10px] tracking-[0.2em] uppercase text-white"
              >
                View
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: dotSize,
            height: dotSize,
            opacity: visible && hoverType === 'default' ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className="rounded-full bg-brand-600"
        />
      </motion.div>
    </>
  );
}

function hexA(hex: string, a: number) {
  const clamp = Math.max(0, Math.min(1, a));
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${clamp.toFixed(3)})`;
}
