import { useRef, useState } from 'react';
import { ArrowUpRight, Expand, Film, Github, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { GameEntryData, GameGalleryItem } from '../data/games';

interface GameEntryProps {
  game: GameEntryData;
  highlighted: boolean;
  onOpenLightbox: (items: GameGalleryItem[], index: number, gameTitle: string) => void;
}

export function GameEntry({ game, highlighted, onOpenLightbox }: GameEntryProps) {
  const [activeTopicId, setActiveTopicId] = useState(game.topics[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeTopic = game.topics.find((t) => t.id === activeTopicId) ?? game.topics[0];

  const handlePlayTrailer = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreenVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  return (
    <article
      id={game.id}
      className={`scroll-mt-24 rounded-3xl border border-white/[0.09] bg-[#0b0f16]/90 p-6 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] transition-colors ${
        highlighted ? 'target-highlight' : ''
      }`}
    >
      {/* Entry header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.07] pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.25em] text-[#e8d5a8]">
              ARCHIVE {game.index}
            </span>
            <span className="text-white/20">/</span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400">
              {game.genre}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] ${
                game.status === 'IN DEVELOPMENT'
                  ? 'border-[#e8d5a8]/35 bg-[#e8d5a8]/10 text-[#f3e5c3]'
                  : 'border-white/15 bg-white/[0.06] text-slate-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  game.status === 'IN DEVELOPMENT' ? 'bg-[#e8d5a8]' : 'bg-white'
                }`}
              />
              {game.status}
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
            {game.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            {game.subtitle}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {game.playUrl && (
            <a
              href={game.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#07090d] hover:bg-[#e8d5a8] transition-colors"
            >
              <Play className="h-4 w-4 fill-current" />
              Play Now
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {game.trailerUrl && (
            <button
              type="button"
              onClick={handlePlayTrailer}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                game.playUrl
                  ? 'border border-white/15 bg-white/[0.06] text-white hover:border-[#e8d5a8]/55 hover:bg-white/[0.11]'
                  : 'bg-white text-[#07090d] hover:bg-[#e8d5a8]'
              }`}
            >
              <Film className="h-4 w-4" />
              {isPlaying ? 'Pause Trailer' : 'Watch 60fps Trailer'}
            </button>
          )}
          {game.repoUrl && (
            <a
              href={game.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/25 hover:bg-white/[0.08] transition-colors"
            >
              <Github className="h-4 w-4" />
              Repository
            </a>
          )}
        </div>
      </div>

      {/* Main grid: Media showcase + Topics */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Video or Cover + Gallery */}
        <div className="lg:col-span-7 space-y-3.5">
          {game.trailerUrl ? (
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video">
              <video
                ref={videoRef}
                src={game.trailerUrl}
                poster={game.posterUrl}
                playsInline
                controls={isPlaying}
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full object-cover"
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={handlePlayTrailer}
                  aria-label={`Play ${game.title} trailer`}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white backdrop-blur-md shadow-2xl group-hover:scale-110 group-hover:border-[#e8d5a8] transition-transform">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                  <span className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/90">
                    60FPS GAMEPLAY TRAILER · AUDIO ON
                  </span>
                </button>
              )}

              {isPlaying && (
                <div className="absolute right-3 top-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label="Toggle mute"
                    className="rounded-lg border border-white/15 bg-black/70 p-2 text-white hover:bg-black/90"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreenVideo}
                    aria-label="Fullscreen"
                    className="rounded-lg border border-white/15 bg-black/70 p-2 text-white hover:bg-black/90"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenLightbox(game.gallery, 0, game.title)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video text-left"
            >
              <img
                src={game.posterUrl}
                alt={`${game.title} screenshot`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/85">
                  Click to inspect fullscreen
                </span>
                <span className="rounded-lg border border-white/20 bg-black/60 p-1.5 text-white backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          )}

          {/* Scene gallery strip (for games with multiple shots) */}
          {game.gallery.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {game.gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => onOpenLightbox(game.gallery, idx, game.title)}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-black aspect-video text-left hover:border-[#e8d5a8]/55 transition-colors"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/90">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Structured Topics + Tech Stack */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            {/* Topic selector tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#070a10] p-1">
              {game.topics.map((topic) => {
                const active = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopicId(topic.id)}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-white/[0.11] text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            {/* Topic content */}
            {activeTopic && (
              <div className="mt-5 space-y-3.5">
                <h3 className="font-display text-lg font-semibold text-white">
                  {activeTopic.heading}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{activeTopic.body}</p>
                <ul className="space-y-2 pt-1">
                  {activeTopic.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Sparkles className="h-3.5 w-3.5 mt-1 shrink-0 text-[#e8d5a8]/80" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Stack chips */}
          <div className="border-t border-white/[0.07] pt-5">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-slate-500">
              Built With
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {game.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[11px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
