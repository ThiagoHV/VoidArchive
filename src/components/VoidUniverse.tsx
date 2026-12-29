import { useEffect, useRef } from 'react';

export interface StarParticle {
  /** Normalized 0..1 coordinates so starfield scales seamlessly across intro & hero */
  nx: number;
  ny: number;
  r: number;
  a: number;
  twinkle: number;
  speed: number;
  depth: number;
}

export interface AccretionFilament {
  angle: number;
  /** Multiplier relative to coreR */
  rFactor: number;
  speed: number;
  width: number;
  alpha: number;
  span: number;
  gold: boolean;
}

export interface OrbitMote {
  angle: number;
  rFactor: number;
  speed: number;
  size: number;
  alpha: number;
  gold: boolean;
}

export interface VoidSimState {
  frame: number;
  stars: StarParticle[];
  filaments: AccretionFilament[];
  motes: OrbitMote[];
  initialized: boolean;
}

export function createVoidSimState(): VoidSimState {
  const stars: StarParticle[] = [];
  for (let i = 0; i < 120; i++) {
    stars.push({
      nx: Math.random(),
      ny: Math.random(),
      r: Math.random() * 1.45 + 0.3,
      a: Math.random() * 0.62 + 0.14,
      twinkle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.016 + 0.004,
      depth: 0.35 + Math.random() * 0.9,
    });
  }

  const filaments: AccretionFilament[] = [];
  const fCount = 64;
  for (let i = 0; i < fCount; i++) {
    const t = i / fCount;
    filaments.push({
      angle: Math.random() * Math.PI * 2,
      rFactor: 1.18 + t * 2.45,
      speed: 0.0042 + (1 - t) * 0.0115,
      width: 0.65 + (1 - t) * 2.4,
      alpha: Math.pow(1 - t, 1.15) * 0.34 + 0.025,
      span: 0.7 + Math.random() * 1.1,
      gold: t < 0.28,
    });
  }

  const motes: OrbitMote[] = [];
  for (let i = 0; i < 24; i++) {
    const t = Math.random();
    motes.push({
      angle: Math.random() * Math.PI * 2,
      rFactor: 1.25 + t * 2.2,
      speed: 0.006 + (1 - t) * 0.013,
      size: 0.8 + Math.random() * 1.5,
      alpha: 0.25 + Math.random() * 0.55,
      gold: t < 0.4,
    });
  }

  return {
    frame: 0,
    stars,
    filaments,
    motes,
    initialized: true,
  };
}

export interface DrawHoleParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  sim: VoidSimState;
  cx: number;
  cy: number;
  coreR: number;
  tilt: number;
  /** 0 = calm ambient, 1 = peak warp boost */
  warpBoost: number;
  /** Velocity vector of hole movement (for star parallax warp streaks) */
  velX: number;
  velY: number;
  /** 0..1 expanding gravitational shockwave progress (<=0 or >=1 disables) */
  shockwave: number;
  /** Subtle mouse parallax offset in px */
  parallaxX?: number;
  parallaxY?: number;
}

export function stepAndDrawVoid({
  ctx,
  width,
  height,
  sim,
  cx,
  cy,
  coreR,
  tilt,
  warpBoost,
  velX,
  velY,
  shockwave,
  parallaxX = 0,
  parallaxY = 0,
}: DrawHoleParams) {
  sim.frame += 1;
  const speedMult = 1 + warpBoost * 3.8;
  const glowMult = 1 + warpBoost * 0.65;

  ctx.clearRect(0, 0, width, height);

  // 1. Deep cosmic gravitational nebula glow behind the hole
  const outerGlow = ctx.createRadialGradient(cx, cy, coreR * 0.7, cx, cy, coreR * 4.4);
  outerGlow.addColorStop(0, `rgba(232, 213, 168, ${(0.17 * glowMult).toFixed(3)})`);
  outerGlow.addColorStop(0.22, `rgba(226, 232, 240, ${(0.095 * glowMult).toFixed(3)})`);
  outerGlow.addColorStop(0.52, `rgba(148, 163, 184, ${(0.03 * glowMult).toFixed(3)})`);
  outerGlow.addColorStop(1, 'rgba(7, 9, 13, 0)');
  ctx.fillStyle = outerGlow;
  ctx.fillRect(0, 0, width, height);

  // 2. Deep-space stars with cinematic warp streaks during camera glide
  const velMag = Math.hypot(velX, velY);
  for (const s of sim.stars) {
    const sx = s.nx * width + parallaxX * s.depth;
    const sy = s.ny * height + parallaxY * s.depth;
    const alpha = s.a * (0.62 + 0.38 * Math.sin(sim.frame * s.speed + s.twinkle));

    if (velMag > 0.6 && warpBoost > 0.02) {
      // Streak opposite to black-hole glide so the camera feels like it's sweeping through space
      const streakScale = (1.6 + warpBoost * 4.2) * s.depth;
      const tx = sx - velX * streakScale;
      const ty = sy - velY * streakScale;
      const grad = ctx.createLinearGradient(sx, sy, tx, ty);
      grad.addColorStop(0, `rgba(248, 250, 252, ${Math.min(1, alpha * (1 + warpBoost * 0.9)).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = Math.max(0.7, s.r * 0.95);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Gravitational shockwave pulse ripple during transition ignition
  if (shockwave > 0 && shockwave < 1) {
    const easeOut = 1 - Math.pow(1 - shockwave, 3);
    const waveR = coreR * (1.05 + easeOut * 6.8);
    const waveAlpha = Math.pow(1 - shockwave, 1.8) * 0.55;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(232, 213, 168, ${waveAlpha.toFixed(3)})`;
    ctx.lineWidth = 1.2 + (1 - easeOut) * 3.2;
    ctx.stroke();

    // Inner secondary silver harmonic ring
    const waveR2 = coreR * (1.02 + easeOut * 4.9);
    ctx.beginPath();
    ctx.arc(cx, cy, waveR2, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(248, 250, 252, ${(waveAlpha * 0.65).toFixed(3)})`;
    ctx.lineWidth = 0.8 + (1 - easeOut) * 1.4;
    ctx.stroke();
    ctx.restore();
  }

  // Advance filament & mote physics once per frame
  for (const f of sim.filaments) {
    f.angle = (f.angle + f.speed * speedMult) % (Math.PI * 2);
  }
  for (const m of sim.motes) {
    m.angle = (m.angle + m.speed * speedMult) % (Math.PI * 2);
  }

  // Helper to draw back or front half of the tilted accretion disk
  const drawDiskHalf = (front: boolean) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    // Clip to top half (behind core) or bottom half (sweeping in front of core)
    ctx.beginPath();
    if (front) {
      ctx.rect(-coreR * 5, 0, coreR * 10, coreR * 4);
    } else {
      ctx.rect(-coreR * 5, -coreR * 4, coreR * 10, coreR * 4);
    }
    ctx.clip();

    ctx.scale(1, 0.34);

    for (const f of sim.filaments) {
      const r = coreR * f.rFactor;
      const a = Math.min(0.88, f.alpha * (front ? 1.15 : 0.85) * glowMult);
      ctx.beginPath();
      ctx.arc(0, 0, r, f.angle, f.angle + f.span);
      ctx.strokeStyle = f.gold
        ? `rgba(232, 213, 168, ${a.toFixed(3)})`
        : `rgba(241, 245, 249, ${a.toFixed(3)})`;
      ctx.lineWidth = f.width * (1 + warpBoost * 0.35);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    for (const m of sim.motes) {
      const r = coreR * m.rFactor;
      const mx = Math.cos(m.angle) * r;
      const my = Math.sin(m.angle) * r;
      const isFrontSide = Math.sin(m.angle) >= 0;
      if (isFrontSide !== front) continue;
      ctx.fillStyle = m.gold
        ? `rgba(243, 229, 195, ${(m.alpha * glowMult).toFixed(3)})`
        : `rgba(248, 250, 252, ${(m.alpha * glowMult).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.size * (front ? 1.15 : 0.85), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  // 4. Back half of accretion disk (behind event horizon)
  drawDiskHalf(false);

  // 5. Gravitational lensing upper & lower bent light crown (Interstellar Gargantua effect)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const lensGrad = ctx.createRadialGradient(0, -coreR * 0.08, coreR * 0.96, 0, 0, coreR * 1.48);
  lensGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  lensGrad.addColorStop(0.18, `rgba(245, 232, 199, ${(0.52 * glowMult).toFixed(3)})`);
  lensGrad.addColorStop(0.38, `rgba(248, 250, 252, ${(0.30 * glowMult).toFixed(3)})`);
  lensGrad.addColorStop(0.68, `rgba(203, 213, 225, ${(0.09 * glowMult).toFixed(3)})`);
  lensGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = lensGrad;
  ctx.beginPath();
  ctx.arc(0, 0, coreR * 1.48, 0, Math.PI * 2);
  ctx.fill();

  // Relativistic Doppler brightening crescent on the approaching edge
  const doppler = ctx.createRadialGradient(-coreR * 0.78, 0, coreR * 0.1, -coreR * 0.72, 0, coreR * 1.15);
  doppler.addColorStop(0, `rgba(255, 248, 231, ${(0.28 * glowMult).toFixed(3)})`);
  doppler.addColorStop(0.55, `rgba(232, 213, 168, ${(0.09 * glowMult).toFixed(3)})`);
  doppler.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = doppler;
  ctx.beginPath();
  ctx.arc(0, 0, coreR * 1.65, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // 6. Pitch-black event horizon core
  ctx.fillStyle = '#020306';
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp champagne-gold & white inner photon rim
  ctx.save();
  ctx.strokeStyle = `rgba(242, 226, 186, ${Math.min(0.95, 0.45 * glowMult).toFixed(3)})`;
  ctx.lineWidth = 1.25 + warpBoost * 0.75;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR + 0.7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 7. Front half of accretion disk sweeping gracefully across the lower foreground of the hole
  drawDiskHalf(true);
}

/** Compute the exact hero black hole geometry given the Hero container dimensions */
export function getHeroHoleLayout(heroWidth: number, heroHeight: number) {
  return {
    cx: heroWidth * 0.88,
    cy: heroHeight * 0.44,
    coreR: Math.min(heroWidth, heroHeight) * 0.205,
    tilt: -0.25,
  };
}

interface HeroVoidCanvasProps {
  simRef: React.MutableRefObject<VoidSimState>;
  active: boolean;
  className?: string;
}

export function HeroVoidCanvas({ simRef, active, className = '' }: HeroVoidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / (window.innerWidth || 1) - 0.5;
      const ny = e.clientY / (window.innerHeight || 1) - 0.5;
      mouseRef.current.targetX = -nx * 14;
      mouseRef.current.targetY = -ny * 10;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      if (active) {
        const m = mouseRef.current;
        m.x += (m.targetX - m.x) * 0.05;
        m.y += (m.targetY - m.y) * 0.05;

        const layout = getHeroHoleLayout(width, height);
        stepAndDrawVoid({
          ctx,
          width,
          height,
          sim: simRef.current,
          cx: layout.cx + m.x * 0.45,
          cy: layout.cy + m.y * 0.45,
          coreR: layout.coreR,
          tilt: layout.tilt,
          warpBoost: 0,
          velX: 0,
          velY: 0,
          shockwave: 0,
          parallaxX: m.x,
          parallaxY: m.y,
        });
      }
      rafId = requestAnimationFrame(render);
    };

    // Draw synchronously on activation so there is zero blank frame on handoff
    if (active) {
      const layout = getHeroHoleLayout(width, height);
      stepAndDrawVoid({
        ctx,
        width,
        height,
        sim: simRef.current,
        cx: layout.cx,
        cy: layout.cy,
        coreR: layout.coreR,
        tilt: layout.tilt,
        warpBoost: 0,
        velX: 0,
        velY: 0,
        shockwave: 0,
      });
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, simRef]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
