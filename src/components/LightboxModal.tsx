import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GameGalleryItem } from '../data/games';

interface LightboxModalProps {
  items: GameGalleryItem[];
  activeIndex: number;
  gameTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  gameTitle,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const current = items[activeIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, hasMultiple, items.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${gameTitle} gallery preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-2xl border border-white/12 bg-[#0b0f17] shadow-2xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#e8d5a8]">
              {current.tag}
            </span>
            <span className="text-white/20">·</span>
            <span className="font-display text-sm font-semibold text-white">{gameTitle}</span>
          </div>

          <div className="flex items-center gap-4">
            {hasMultiple && (
              <span className="font-mono-tech text-xs text-slate-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Image frame */}
        <div className="relative bg-black flex items-center justify-center">
          <img
            src={current.src}
            alt={current.caption}
            className="max-h-[72vh] w-full object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2.5 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2.5 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption footer */}
        <div className="border-t border-white/8 px-5 py-3.5 text-sm text-slate-300">
          {current.caption}
        </div>
      </div>
    </div>
  );
}
