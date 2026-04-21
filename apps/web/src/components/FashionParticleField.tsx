import { useEffect, useRef } from 'react';

interface Props {
  className?: string;
  density?: number;
  colors?: string[];
  /** Restrict to specific shape kinds; omit for all */
  shapes?: ShapeKind[];
}

type ShapeKind = 'shirt' | 'bag' | 'hanger' | 'heart' | 'star' | 'sparkle';

/**
 * Fashion-themed particle field. Instead of generic dots, particles are
 * little silhouettes of shirts, shopping bags, hangers, hearts and stars —
 * drifting upward like editorial confetti.
 *
 * Uses SVG path strings rendered via Path2D on a canvas — fast and crisp.
 */
export function FashionParticleField({
  className = '',
  density = 35,
  colors = ['#f08a5b', '#e76a3a', '#fad3bc', '#ffd9c2'],
  shapes,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Each path is authored on a 24×24 viewport, centered via -12 translate.
    const PATHS: Record<ShapeKind, Path2D> = {
      // Lucide-style heart
      heart: new Path2D(
        'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
      ),
      // 4-point concave star (brand ✦)
      star: new Path2D(
        'M12 0 C12 7 14 10 24 12 C14 14 12 17 12 24 C12 17 10 14 0 12 C10 10 12 7 12 0 Z',
      ),
      // Sparkle — 5-point
      sparkle: new Path2D(
        'M12 2 L14.9 9.3 L22.5 10.2 L17 15.6 L18.5 23 L12 19.3 L5.5 23 L7 15.6 L1.5 10.2 L9.1 9.3 Z',
      ),
      // Shopping bag
      bag: new Path2D(
        'M6 2 L3 6 V20 A2 2 0 0 0 5 22 H19 A2 2 0 0 0 21 20 V6 L18 2 Z M3 6 H21 M16 10 A4 4 0 0 1 8 10',
      ),
      // T-shirt
      shirt: new Path2D(
        'M20.38 3.46 L16 2 A4 4 0 0 1 8 2 L3.62 3.46 A2 2 0 0 0 2.28 5.69 L2.86 9.16 A1 1 0 0 0 3.85 10 H6 V20 A2 2 0 0 0 8 22 H16 A2 2 0 0 0 18 20 V10 H20.15 A1 1 0 0 0 21.14 9.16 L21.72 5.69 A2 2 0 0 0 20.38 3.46 Z',
      ),
      // Hanger
      hanger: new Path2D(
        'M12 3 A2.5 2.5 0 1 1 14.5 5.5 V6 A2 2 0 0 0 12 8 C10 8 7.5 9.5 4.5 11 C 2 12.2 1 14.5 1 16 H23 C23 14.5 22 12.2 19.5 11 C16.5 9.5 14 8 12 8',
      ),
    };

    const kinds: ShapeKind[] =
      shapes && shapes.length > 0
        ? shapes
        : ['heart', 'star', 'sparkle', 'bag', 'shirt', 'hanger'];

    let width = 0;
    let height = 0;

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number; // world px — the path is scaled to this
      rot: number;
      vr: number;
      alpha: number;
      tAlpha: number;
      color: string;
      kind: ShapeKind;
      sway: number;
      phase: number;
    };

    const count = reduce ? 12 : Math.round(density * (isMobile ? 0.4 : 1));
    const particles: P[] = [];

    function spawn(initial = false): P {
      const kind = kinds[Math.floor(Math.random() * kinds.length)]!;
      // Smaller for dense shapes so they read as particles not logos
      const baseSize = kind === 'hanger' || kind === 'bag' ? 12 : 10;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(Math.random() * 0.3 + 0.1),
        size: Math.random() * 8 + baseSize,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.012,
        alpha: 0,
        tAlpha: Math.random() * 0.3 + 0.25,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        kind,
        sway: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function resize() {
      const r = canvas!.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.scale(dpr, dpr);
    }
    resize();
    for (let i = 0; i < count; i++) particles.push(spawn(true));

    let rafId = 0;
    function tick() {
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += p.sway;
        if (p.alpha < p.tAlpha) p.alpha += 0.004;

        // Gentle horizontal sway + upward drift
        p.vx += Math.sin(p.phase) * 0.0025;
        p.vx *= 0.985;

        // Mouse attraction
        if (mouseRef.current.active) {
          const dx = p.x - mouseRef.current.x;
          const dy = p.y - mouseRef.current.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140) {
            const d = Math.sqrt(d2) || 1;
            const force = (140 - d) / 140;
            p.vx += (dx / d) * force * 0.04;
            p.vy += (dy / d) * force * 0.04;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;

        // Respawn
        if (p.y < -30 || p.x < -30 || p.x > width + 30) {
          Object.assign(p, spawn());
        }

        // Draw soft halo for atmospheric depth
        const haloR = p.size * 0.9;
        const halo = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        halo.addColorStop(0, hexA(p.color, p.alpha * 0.5));
        halo.addColorStop(1, hexA(p.color, 0));
        ctx!.fillStyle = halo;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx!.fill();

        // Draw the shape
        ctx!.save();
        ctx!.translate(p.x, p.y);
        ctx!.rotate(p.rot);
        const scale = p.size / 24;
        ctx!.scale(scale, scale);
        ctx!.translate(-12, -12);
        ctx!.globalAlpha = p.alpha;

        const path = PATHS[p.kind];
        // Heart, star, sparkle are filled; shirt/bag/hanger look better stroked
        if (p.kind === 'shirt' || p.kind === 'bag' || p.kind === 'hanger') {
          ctx!.strokeStyle = p.color;
          ctx!.lineWidth = 1.4;
          ctx!.lineJoin = 'round';
          ctx!.lineCap = 'round';
          ctx!.stroke(path);
        } else {
          ctx!.fillStyle = p.color;
          ctx!.fill(path);
        }
        ctx!.globalAlpha = 1;
        ctx!.restore();
      }

      rafId = requestAnimationFrame(tick);
    }
    tick();

    const onResize = () => resize();
    const onMove = (e: MouseEvent) => {
      const r = canvas!.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', onResize);
    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', onMove);
    parent?.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      parent?.removeEventListener('mousemove', onMove);
      parent?.removeEventListener('mouseleave', onLeave);
    };
  }, [density, colors, shapes]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 h-full w-full ${className}`}
    />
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
