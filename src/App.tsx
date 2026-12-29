import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, RotateCcw } from 'lucide-react';
import { GAMES, type GameGalleryItem } from './data/games';
import { createVoidSimState, HeroVoidCanvas } from './components/VoidUniverse';
import { IntroOverlay } from './components/IntroOverlay';
import { GameEntry } from './components/GameEntry';
import { LightboxModal } from './components/LightboxModal';

function getHashTargetId(): string | null {
  const raw = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  if (!raw) return null;
  const match = GAMES.find((g) => g.id === raw);
  return match ? match.id : null;
}

export default function App() {
  const [initialTargetId] = useState<string | null>(() => getHashTargetId());
  const [showIntro, setShowIntro] = useState(true);
  const [uiRevealed, setUiRevealed] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [activeNavId, setActiveNavId] = useState<string>(GAMES[0].id);

  // Shared continuous black-hole simulation state so Intro -> Hero handoff has ZERO jump!
  const simRef = useRef(createVoidSimState());
  const heroRef = useRef<HTMLElement | null>(null);

  const [lightbox, setLightbox] = useState<{
    items: GameGalleryItem[];
    index: number;
    gameTitle: string;
  } | null>(null);

  const scrollToGame = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlightedId(id);
    window.history.replaceState(null, '', `#${id}`);
    window.setTimeout(() => {
      setHighlightedId((curr) => (curr === id ? null : curr));
    }, 2400);
  }, []);

  const handleRevealUI = useCallback(() => {
    setUiRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setUiRevealed(true);
    if (initialTargetId) {
      // Let the visitor admire the black hole locked into the Hero for a split beat before gliding down
      window.setTimeout(() => {
        scrollToGame(initialTargetId);
      }, 280);
    }
  }, [initialTargetId, scrollToGame]);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setUiRevealed(false);
    setShowIntro(true);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavId(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    for (const game of GAMES) {
      const el = document.getElementById(game.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const targetGame = initialTargetId ? GAMES.find((g) => g.id === initialTargetId) : null;

  return (
    <div className="min-h-screen bg-[#07090d] text-[#f4f6f9]">
      {showIntro && (
        <IntroOverlay
          simRef={simRef}
          heroRef={heroRef}
          targetLabel={targetGame?.title}
          onRevealUI={handleRevealUI}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Sticky Glass Header — glides down as the warp curtain opens */}
      <header
        className={`sticky top-0 z-40 border-b border-white/[0.07] bg-[#07090d]/80 backdrop-blur-xl transition-all duration-700 ease-out ${
          uiRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState(null, '', window.location.pathname);
            }}
            className="flex items-center gap-3 group"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#e8d5a8]/45 bg-black shadow-[0_0_16px_rgba(232,213,168,0.22)]">
              <span className="h-3.5 w-3.5 rounded-full bg-black ring-1 ring-white/50" />
            </span>
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
              Void Archive <span className="font-normal text-slate-400">of thv</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
            {GAMES.map((game) => {
              const active = activeNavId === game.id;
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => scrollToGame(game.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'bg-white text-[#07090d]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] opacity-65 mr-1.5">
                    {game.index}
                  </span>
                  {game.title}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/ThiagoHV"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://thiagohv.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white transition-colors"
            >
              Portfolio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section — receives the exact black hole from IntroOverlay with zero seam */}
      <section
        id="top"
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.07]"
      >
        <HeroVoidCanvas
          simRef={simRef}
          active={!showIntro}
          className={`pointer-events-none absolute inset-0 h-full w-full ${
            showIntro ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 z-[26] bg-gradient-to-r from-[#07090d] via-[#07090d]/55 to-transparent transition-opacity duration-700 ${
            uiRevealed ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 z-[26] bg-gradient-to-t from-[#07090d] via-transparent to-transparent transition-opacity duration-700 ${
            uiRevealed ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="relative z-30 mx-auto max-w-6xl px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20">
          <div
            className={`max-w-2xl transition-all duration-700 ease-out ${
              uiRevealed
                ? 'opacity-100 translate-x-0 blur-0'
                : 'opacity-0 -translate-x-6 blur-sm'
            }`}
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.32em] text-[#e8d5a8]">
              @thiagohv · games library
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-white leading-[1.04]">
              Void Archive
              <span className="block text-white/45 font-normal text-2xl sm:text-4xl mt-1">
                of thv
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed">
              Every playable world, boss-rush prototype &amp; browser game built by{' '}
              <span className="text-slate-200 font-medium">Thiago Vieira</span> — curated in one
              obsidian archive.
            </p>
          </div>

          {/* 4-Card Quick Index Strip — staggered cascade reveal */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {GAMES.map((game, index) => (
              <button
                key={game.id}
                type="button"
                onClick={() => scrollToGame(game.id)}
                style={{ transitionDelay: uiRevealed ? `${140 + index * 95}ms` : '0ms' }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f17]/85 p-3 text-left backdrop-blur-md hover:border-[#e8d5a8]/45 transition-all duration-700 ease-out ${
                  uiRevealed
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-7 scale-[0.97]'
                }`}
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
                  <img
                    src={game.posterUrl}
                    alt={game.title}
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <span className="absolute top-2 left-2 rounded-md bg-black/75 px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#e8d5a8] backdrop-blur-sm">
                    {game.index}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <div className="font-display text-sm font-semibold text-white group-hover:text-[#f3e5c3] transition-colors">
                      {game.title}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-slate-500 mt-0.5">
                      {game.genre}
                    </div>
                  </div>
                  <ArrowDown className="h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-y-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Entries */}
      <main className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 space-y-12 sm:space-y-16">
        {GAMES.map((game, idx) => (
          <div key={game.id}>
            <GameEntry
              game={game}
              highlighted={highlightedId === game.id}
              onOpenLightbox={(items, index, gameTitle) =>
                setLightbox({ items, index, gameTitle })
              }
            />
            {idx < GAMES.length - 1 && (
              <div className="mt-12 sm:mt-16 flex items-center justify-center gap-4 opacity-50">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-black ring-1 ring-white/50 shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/40" />
              </div>
            )}
          </div>
        ))}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.07] bg-[#06080c]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 py-8 text-xs text-slate-500">
          <div className="font-mono-tech tracking-[0.16em] uppercase">
            Void Archive of thv · Thiago Vieira
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </button>
            <a
              href="https://github.com/ThiagoHV"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://thiagohv.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Portfolio
            </a>
          </div>
        </div>
      </footer>

      {lightbox && (
        <LightboxModal
          items={lightbox.items}
          activeIndex={lightbox.index}
          gameTitle={lightbox.gameTitle}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) =>
            setLightbox((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}
    </div>
  );
}
