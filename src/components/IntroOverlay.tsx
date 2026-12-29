import { useEffect, useState } from 'react';
import { VoidCanvas } from './VoidCanvas';

interface IntroOverlayProps {
  targetLabel?: string;
  onComplete: () => void;
}

export function IntroOverlay({ targetLabel, onComplete }: IntroOverlayProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, targetLabel ? 1450 : 1750);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, targetLabel ? 2050 : 2350);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, targetLabel]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onComplete, 420);
  };

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="Void Archive of thv intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070b] cursor-pointer select-none transition-all duration-700 ease-out ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <VoidCanvas mode="intro" className="absolute inset-0 h-full w-full opacity-90" />

      {/* Radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,#05070b_82%)]" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.42em] text-[#e8d5a8]/80 animate-fade-up">
          @thiagohv · interactive archive
        </span>

        <h1
          className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white animate-fade-up"
          style={{ animationDelay: '120ms' }}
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
          style={{ animationDelay: '260ms' }}
        >
          {targetLabel ? `LOCATING ENTRY // ${targetLabel.toUpperCase()}` : 'ENTERING EVENT HORIZON'}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute bottom-8 right-8 z-10 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-500 hover:text-white transition-colors"
      >
        Skip →
      </button>
    </div>
  );
}
