import { useEffect, useRef } from 'react';

type Variant = 'embers' | 'snow' | 'stars' | 'sparks';

interface Props {
  variant?: Variant;
  density?: number;
  className?: string;
}

/**
 * Generalized particle field with 4 moods:
 * - embers: warm rising particles (default hero)
 * - snow: slow downward-drifting cold particles
 * - stars: static twinkling cosmic field
 * - sparks: bright upward burst-y sparks (for dark bgs)
 *
 * Respects prefers-reduced-motion and adapts count to mobile.
 */
export function ParticleFieldVariant({
  variant = 'embers',
  density,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const defaultDensity = {
      embers: 70,
      snow: 55,
      stars: 120,
      sparks: 50,
    }[variant];
    const count = reduce ? 12 : Math.round((density ?? defaultDensity) * (isMobile ? 0.35 : 1));

    const palettes: Record<Variant, string[]> = {
      embers: ['#f08a5b', '#e76a3a', '#fad3bc', '#ffd9c2'],
      snow: ['#ffffff', '#f5f3f0', '#e8e4de'],
      stars: ['#ffffff', '#f5eedd', '#ffd9c2'],
      sparks: ['#e76a3a', '#f08a5b', '#ffffff', '#ffd9c2'],
    };
    const colors = palettes[variant];

    let width = 0;
    let height = 0;

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      tAlpha: number;
      color: string;
      phase: number;
      twinkleSpeed: number;
    };

    const particles: P[] = [];

    function spawn(initial = false): P {
      const baseAlpha = variant === 'stars' ? 0.8 : 0.45;
      const sizeRange =
        variant === 'stars' ? 0.8 : variant === 'sparks' ? 2.2 : 1.8;
      const vy = {
        embers: -(Math.random() * 0.35 + 0.12),
        snow: Math.random() * 0.35 + 0.1,
        stars: (Math.random() - 0.5) * 0.05,
        sparks: -(Math.random() * 0.6 + 0.2),
      }[variant];
      const vx = {
        embers: (Math.random() - 0.5) * 0.12,
        snow: (Math.random() - 0.5) * 0.2,
        stars: (Math.random() - 0.5) * 0.02,
        sparks: (Math.random() - 0.5) * 0.25,
      }[variant];
      return {
        x: Math.random() * width,
        y:
          initial || variant === 'stars'
            ? Math.random() * height
            : variant === 'snow'
              ? -Math.random() * 100
              : height + Math.random() * 80,
        vx,
        vy,
        size: Math.random() * sizeRange + (variant === 'stars' ? 0.3 : 0.5),
        alpha: 0,
        tAlpha: Math.random() * baseAlpha + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.04 + 0.01,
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
        p.phase += p.twinkleSpeed;
        if (p.alpha < p.tAlpha) p.alpha += 0.004;

        // Stars: twinkle via alpha modulation; no movement
        if (variant === 'stars') {
          const twinkle = 0.5 + 0.5 * Math.sin(p.phase);
          p.alpha = p.tAlpha * twinkle;
        }

        // Snow: gentle horizontal sway
        if (variant === 'snow') {
          p.vx += Math.sin(p.phase) * 0.004;
          p.vx *= 0.98;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Respawn
        if (
          (variant === 'embers' && p.y < -20) ||
          (variant === 'sparks' && p.y < -10) ||
          (variant === 'snow' && p.y > height + 10) ||
          p.x < -20 ||
          p.x > width + 20
        ) {
          Object.assign(p, spawn());
        }

        // Draw halo + core
        const haloR = p.size * (variant === 'stars' ? 4 : 6);
        const halo = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        halo.addColorStop(0, hexA(p.color, p.alpha * 0.85));
        halo.addColorStop(1, hexA(p.color, 0));
        ctx!.fillStyle = halo;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx!.fill();

        ctx!.fillStyle = hexA(p.color, p.alpha);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fill();
      }

      rafId = requestAnimationFrame(tick);
    }
    tick();

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [variant, density]);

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
