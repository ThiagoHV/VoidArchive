import { useEffect, useRef } from 'react';

interface VoidCanvasProps {
  mode: 'intro' | 'ambient';
  className?: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  twinkle: number;
  speed: number;
}

interface Filament {
  angle: number;
  radius: number;
  speed: number;
  width: number;
  alpha: number;
  gold: boolean;
}

export function VoidCanvas({ mode, className = '' }: VoidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stars: Star[] = [];
    const filaments: Filament[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const starCount = mode === 'intro' ? 110 : 75;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.35 + 0.3,
          a: Math.random() * 0.55 + 0.15,
          twinkle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.004,
        });
      }

      filaments.length = 0;
      const fCount = mode === 'intro' ? 54 : 38;
      const baseR = mode === 'intro' ? Math.min(width, height) * 0.18 : Math.min(width, height) * 0.34;
      for (let i = 0; i < fCount; i++) {
        const t = i / fCount;
        filaments.push({
          angle: Math.random() * Math.PI * 2,
          radius: baseR * (1.04 + t * 1.55),
          speed: (0.0045 + (1 - t) * 0.01) * (mode === 'intro' ? 1.5 : 0.75),
          width: 0.7 + (1 - t) * 2.2,
          alpha: (1 - t) * (mode === 'intro' ? 0.32 : 0.16),
          gold: t < 0.22,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Center of the black hole
      const cx = mode === 'intro' ? width * 0.5 : width * 0.88;
      const cy = mode === 'intro' ? height * 0.5 : height * 0.44;
      const coreR = mode === 'intro' ? Math.min(width, height) * 0.115 : Math.min(width, height) * 0.19;

      // Subtle nebula / lensing glow
      const outerGlow = ctx.createRadialGradient(cx, cy, coreR * 0.8, cx, cy, coreR * 4.2);
      outerGlow.addColorStop(0, 'rgba(232, 213, 168, 0.14)');
      outerGlow.addColorStop(0.24, 'rgba(226, 232, 240, 0.08)');
      outerGlow.addColorStop(0.55, 'rgba(148, 163, 184, 0.025)');
      outerGlow.addColorStop(1, 'rgba(7, 9, 13, 0)');
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, width, height);

      // Stars
      for (const s of stars) {
        const alpha = s.a * (0.65 + 0.35 * Math.sin(frame * s.speed + s.twinkle));
        ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Accretion disk filaments (tilted ellipse)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(mode === 'intro' ? -0.18 : -0.26);
      ctx.scale(1, 0.38);

      for (const f of filaments) {
        f.angle += f.speed;
        const span = 0.85 + Math.sin(f.angle * 0.7) * 0.25;
        ctx.beginPath();
        ctx.arc(0, 0, f.radius, f.angle, f.angle + span);
        ctx.strokeStyle = f.gold
          ? `rgba(232, 213, 168, ${(f.alpha * 1.15).toFixed(3)})`
          : `rgba(238, 242, 247, ${f.alpha.toFixed(3)})`;
        ctx.lineWidth = f.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.restore();

      // Photon ring (pure silver-white + subtle warm champagne-gold inner rim)
      const ringGrad = ctx.createRadialGradient(cx, cy, coreR * 0.92, cx, cy, coreR * 1.38);
      ringGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      ringGrad.addColorStop(0.28, 'rgba(232, 213, 168, 0.42)');
      ringGrad.addColorStop(0.45, 'rgba(248, 250, 252, 0.26)');
      ringGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // Pitch-black singularity core
      ctx.fillStyle = '#030407';
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Crisp inner event-horizon hairline
      ctx.strokeStyle = 'rgba(232, 213, 168, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 0.6, 0, Math.PI * 2);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
