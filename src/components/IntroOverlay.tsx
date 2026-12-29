import { useEffect, useRef, useState } from 'react';
import {
  getHeroHoleLayout,
  stepAndDrawVoid,
  type VoidSimState,
} from './VoidUniverse';

interface IntroOverlayProps {
  simRef: React.MutableRefObject<VoidSimState>;
  heroRef: React.RefObject<HTMLElement | null>;
  targetLabel?: string;
  /** Fires right as the warp glide opens the curtain so Hero UI can cascade in */
  onRevealUI: () => void;
  /** Fires on the exact frame the black hole locks pixel-perfect into the Hero */
  onComplete: () => void;
}

/** Smooth cinematic quintic ease-in-out */
function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

/** Smooth cubic ease-out */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function IntroOverlay({
  simRef,
  heroRef,
  targetLabel,
  onRevealUI,
  onComplete,
}: IntroOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'hold' | 'warp'>('hold');
  const [backdropOpacity, setBackdropOpacity] = useState(1);

  const phaseRef = useRef<'hold' | 'warp'>('hold');
  const warpStartRef = useRef<number>(0);
  const warpDurationRef = useRef<number>(1480);
  const uiRevealedRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(false);

  const onRevealRef = useRef(onRevealUI);
  const onCompleteRef = useRef(onComplete);
  onRevealRef.current = onRevealUI;
  onCompleteRef.current = onComplete;

  const triggerWarp = (fast = false) => {
    if (phaseRef.current === 'warp') return;
    phaseRef.current = 'warp';
    warpStartRef.current = performance.now();
    warpDurationRef.current = fast ? 760 : 1480;
    setPhase('warp');
  };

  useEffect(() => {
    const holdDuration = targetLabel ? 1150 : 1450;
    const timer = window.setTimeout(() => triggerWarp(false), holdDuration);
    return () => window.clearTimeout(timer);
  }, [targetLabel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let prevCx = vw * 0.5;
    let prevCy = vh * 0.5;

    const render = (now: number) => {
      const startCx = vw * 0.5;
      const startCy = vh * 0.5;
      const startCoreR = Math.min(vw, vh) * 0.118;
      const startTilt = -0.17;

      const heroRect = heroRef.current?.getBoundingClientRect();
      const targetHeroW = heroRect ? heroRect.width : vw;
      const targetHeroH = heroRect ? heroRect.height : vh * 0.82;
      const heroTop = heroRect ? heroRect.top : 64;
      const heroBottom = heroRect ? heroRect.bottom : vh;
      const heroLayout = getHeroHoleLayout(targetHeroW, targetHeroH);
      const endCx = (heroRect ? heroRect.left : 0) + heroLayout.cx;
      const endCy = heroTop + heroLayout.cy;
      const endCoreR = heroLayout.coreR;
      const endTilt = heroLayout.tilt;

      let cx = startCx;
      let cy = startCy;
      let coreR = startCoreR;
      let tilt = startTilt;
      let warpBoost = 0;
      let shockwave = 0;
      let clipProgress = 0;

      if (phaseRef.current === 'warp') {
        const rawT = Math.min(1, (now - warpStartRef.current) / warpDurationRef.current);
        const eased = easeInOutQuint(rawT);

        // Curved orbital Bézier arc sweeping down-right then locking into the Hero horizon
        const ctrlCx = startCx + (endCx - startCx) * 0.42;
        const ctrlCy = Math.max(startCy, endCy) + vh * 0.085;
        const inv = 1 - eased;
        cx = inv * inv * startCx + 2 * inv * eased * ctrlCx + eased * eased * endCx;
        cy = inv * inv * startCy + 2 * inv * eased * ctrlCy + eased * eased * endCy;

        // Subtle gravitational compression before monumental expansion
        const dip = Math.sin(rawT * Math.PI) * 0.085;
        coreR =
          startCoreR +
          (endCoreR - startCoreR) * easeOutCubic(rawT) -
          startCoreR * dip * (1 - rawT);
        tilt = startTilt + (endTilt - startTilt) * eased;

        warpBoost = Math.sin(rawT * Math.PI);
        shockwave = Math.min(1, rawT * 1.42);

        // Fade obsidian backdrop smoothly so the real Hero emerges seamlessly behind the black hole
        const bgFade = rawT < 0.24 ? 1 : Math.max(0, 1 - (rawT - 0.24) / 0.56);
        setBackdropOpacity(bgFade);

        // Gradually align the canvas clip bounds to the exact Hero bounds in the final 35%
        clipProgress = rawT < 0.62 ? 0 : easeOutCubic((rawT - 0.62) / 0.38);

        // Cascade Hero title, navbar & 4 cards right in front of the gliding black hole
        if (!uiRevealedRef.current && rawT >= 0.42) {
          uiRevealedRef.current = true;
          onRevealRef.current();
        }

        if (rawT >= 1 && !completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current();
          return;
        }
      }

      const velX = cx - prevCx;
      const velY = cy - prevCy;
      prevCx = cx;
      prevCy = cy;

      ctx.save();
      if (clipProgress > 0) {
        const topY = heroTop * clipProgress;
        const botY = vh + (heroBottom - vh) * clipProgress;
        ctx.beginPath();
        ctx.rect(0, topY, vw, Math.max(0, botY - topY));
        ctx.clip();
      }

      stepAndDrawVoid({
        ctx,
        width: vw,
        height: vh,
        sim: simRef.current,
        cx,
        cy,
        coreR,
        tilt,
        warpBoost,
        velX,
        velY,
        shockwave,
      });
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [heroRef, simRef]);

  return (
    <>
      {/* Layer 1 (z-20): Solid deep-space backdrop behind the gliding black hole */}
      <div
        className="pointer-events-none fixed inset-0 z-20 bg-[#05070b]"
        style={{ opacity: backdropOpacity }}
      />

      {/* Layer 2 (z-25): Continuous Black-Hole Universe Canvas — sits BEHIND Hero text/cards (z-30) and Header (z-40) so UI glides cleanly IN FRONT of the moving black hole! */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[25] h-full w-full"
        aria-hidden="true"
      />

      {/* Layer 3 (z-50): Interactive Hold Curtain + Centered Intro Typography */}
      <div
        onClick={() => triggerWarp(true)}
        role="dialog"
        aria-label="Void Archive of thv intro"
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center select-none ${
          phase === 'warp' ? 'pointer-events-none' : 'cursor-pointer'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_22%,#05070b_86%)]"
          style={{ opacity: backdropOpacity }}
        />

        <div
          className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-500 ease-out ${
            phase === 'warp'
              ? 'opacity-0 scale-110 blur-md -translate-y-3'
              : 'opacity-100 scale-100 blur-0 translate-y-0'
          }`}
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.42em] text-[#e8d5a8]/85 animate-fade-up">
            @thiagohv · interactive archive
          </span>

          <h1
            className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white animate-fade-up"
            style={{ animationDelay: '110ms' }}
          >
            Void Archive
            <span className="block sm:inline sm:ml-3 font-normal text-white/45 text-2xl sm:text-4xl">
              of thv
            </span>
          </h1>

          <div className="mt-6 h-[1px] w-56 sm:w-80 overflow-hidden bg-white/10">
            <div className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#e8d5a8] to-transparent animate-horizon-line" />
          </div>

          <p
            className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-slate-400 animate-fade-up"
            style={{ animationDelay: '240ms' }}
          >
            {targetLabel
              ? `LOCATING ENTRY // ${targetLabel.toUpperCase()}`
              : 'ENTERING EVENT HORIZON'}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerWarp(true);
          }}
          className={`absolute bottom-8 right-8 z-10 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-500 hover:text-white transition-all duration-300 ${
            phase === 'warp' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          Skip →
        </button>
      </div>
    </>
  );
}
