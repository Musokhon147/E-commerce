import { useEffect, useRef } from 'react';

interface ConfettiProps {
  /** When true, triggers a burst */
  trigger: boolean;
  /** Origin in viewport pixels, or 'center' (default) */
  origin?: { x: number; y: number } | 'center';
  count?: number;
  colors?: string[];
  duration?: number; // ms
}

/**
 * One-shot particle burst — confetti for success moments.
 * Renders a full-screen canvas that clears itself after the animation.
 */
export function Confetti({
  trigger,
  origin = 'center',
  count = 80,
  colors = ['#e76a3a', '#d4501f', '#f08a5b', '#1a1a1a', '#ffffff'],
  duration = 1800,
}: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(false);

  useEffect(() => {
    if (!trigger || runningRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    runningRef.current = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = (canvas.width = window.innerWidth * dpr);
    const H = (canvas.height = window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(dpr, dpr);

    const ox = origin === 'center' ? window.innerWidth / 2 : origin.x;
    const oy = origin === 'center' ? window.innerHeight / 2 : origin.y;

    interface P {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      rot: number;
      vr: number;
      color: string;
      shape: 'rect' | 'circle' | 'star';
    }

    const particles: P[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 11 + 5;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: Math.random() * 6 + 3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        shape:
          Math.random() < 0.5 ? 'rect' : Math.random() < 0.5 ? 'circle' : 'star',
      };
    });

    const gravity = 0.35;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      ctx!.clearRect(0, 0, W, H);

      for (const p of particles) {
        p.vy += gravity;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;

        ctx!.save();
        ctx!.translate(p.x, p.y);
        ctx!.rotate(p.rot);
        ctx!.globalAlpha = 1 - progress;
        ctx!.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx!.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else if (p.shape === 'circle') {
          ctx!.beginPath();
          ctx!.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          drawStar(ctx!, 0, 0, p.size * 0.9);
        }
        ctx!.restore();
      }

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx!.clearRect(0, 0, W, H);
        runningRef.current = false;
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, W, H);
      runningRef.current = false;
    };
  }, [trigger, origin, count, colors, duration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  );
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  // 4-point concave star
  const spikes = 4;
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? r : r * 0.35;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
