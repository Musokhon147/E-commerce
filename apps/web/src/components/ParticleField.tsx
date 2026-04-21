import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  className?: string;
  density?: number;
  colors?: string[];
}

/**
 * Warm ember / dust-mote particle field.
 * - Respects prefers-reduced-motion
 * - Mouse-reactive: particles lean gently toward / away from cursor
 * - Handles DPR and resize
 */
export function ParticleField({
  className = '',
  density = 80,
  colors = ['#f08a5b', '#e76a3a', '#fad3bc', '#ffd9c2'],
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    // Adapt density to device: phones get ~35% of the count, tablets ~65%
    const adaptedDensity = Math.round(density * (isMobile ? 0.35 : 1));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      targetAlpha: number;
      color: string;
      life: number;
      sway: number;
    };

    const count = reduce ? 18 : adaptedDensity;
    const particles: P[] = [];

    function spawn(initial = false): P {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(Math.random() * 0.35 + 0.12),
        size: Math.random() * 1.8 + 0.5,
        alpha: 0,
        targetAlpha: Math.random() * 0.55 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        life: Math.random() * 1000,
        sway: Math.random() * 0.015 + 0.005,
      };
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.scale(dpr, dpr);
    }
    resize();
    for (let i = 0; i < count; i++) particles.push(spawn(true));

    let raf = 0;
    function tick() {
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.life += 1;
        if (p.alpha < p.targetAlpha) p.alpha += 0.004;

        // Cursor interaction — gentle repulsion within radius
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140) {
            const d = Math.sqrt(d2) || 1;
            const force = (140 - d) / 140;
            p.vx += (dx / d) * force * 0.04;
            p.vy += (dy / d) * force * 0.04;
          }
        }

        // Organic sway
        p.vx += Math.sin(p.life * p.sway) * 0.003;
        p.vx *= 0.985;
        p.vy = Math.max(-1.2, Math.min(p.vy, 0.2));

        p.x += p.vx;
        p.y += p.vy;

        // Respawn if gone
        if (p.y < -20 || p.x < -20 || p.x > width + 20) {
          Object.assign(p, spawn());
        }

        // Soft halo
        const halo = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6);
        halo.addColorStop(0, hexWithAlpha(p.color, p.alpha * 0.9));
        halo.addColorStop(1, hexWithAlpha(p.color, 0));
        ctx!.fillStyle = halo;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
        ctx!.fill();

        // Crisp core
        ctx!.fillStyle = hexWithAlpha(p.color, p.alpha);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fill();
      }

      raf = requestAnimationFrame(tick);
    }
    tick();

    const onResize = () => resize();
    const onMove = (e: MouseEvent) => {
      const r = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', onResize);
    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', onMove);
    parent?.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      parent?.removeEventListener('mousemove', onMove);
      parent?.removeEventListener('mouseleave', onLeave);
    };
  }, [density, colors]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  );
}

function hexWithAlpha(hex: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}
