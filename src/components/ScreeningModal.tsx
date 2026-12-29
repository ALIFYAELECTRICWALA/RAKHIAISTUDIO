import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatSeconds } from '../data/studioData';
import { ScreeningMedia } from '../types';
import { CinematicImage } from './CinematicImage';

interface ScreeningModalProps {
  media: ScreeningMedia | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ScreeningModal({ media, onClose, onPrev, onNext }: ScreeningModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!media) return;
    setElapsed(0);
    setIsPlaying(true);
  }, [media]);

  useEffect(() => {
    if (!media) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [media, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!media || !isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= media.durationSeconds) {
          setIsPlaying(false);
          return media.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [media, isPlaying]);

  if (!media) return null;

  const progress = Math.min(100, (elapsed / Math.max(1, media.durationSeconds)) * 100);

  const activeChapter = media.chapters
    ? [...media.chapters].reverse().find((c) => elapsed >= c.timeSeconds) ?? media.chapters[0]
    : null;

  const displayImage = activeChapter ? activeChapter.image : media.image;
  const displayCaption = activeChapter ? activeChapter.note : media.description;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="screening-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-5 md:px-6 py-4 bg-[#F8FAFC] border-b border-slate-200">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0369A1]">
              <span>{media.category}</span>
              {media.isSample && (
                <>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-500">Sample Concept</span>
                </>
              )}
            </div>
            <h3
              id="screening-modal-title"
              className="font-display text-xl md:text-2xl text-slate-900 truncate"
            >
              {media.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screening room"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video bg-slate-950 overflow-hidden">
          <CinematicImage
            src={displayImage}
            alt={media.title}
            fallbackTitle={media.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <span
              className={`w-16 h-16 rounded-full bg-[#0369A1]/90 text-white flex items-center justify-center shadow-lg transition-all duration-200 ${
                isPlaying ? 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100' : 'opacity-100 scale-100'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </span>
          </button>

          <div className="absolute bottom-0 inset-x-0 px-5 md:px-6 pb-4 pt-10">
            <p className="text-sm text-slate-100 mb-3 max-w-2xl line-clamp-2">{displayCaption}</p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (elapsed >= media.durationSeconds) setElapsed(0);
                  setIsPlaying((p) => !p);
                }}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="text-white hover:text-[#38BDF8] transition-colors shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>

              <span className="text-xs text-slate-200 tabular-nums shrink-0 w-10">
                {formatSeconds(elapsed)}
              </span>

              <button
                type="button"
                aria-label="Seek timeline"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  setElapsed(Math.round(ratio * media.durationSeconds));
                }}
                className="relative flex-1 h-4 flex items-center group"
              >
                <span className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
                  <span
                    className="block h-full bg-[#38BDF8] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </span>
              </button>

              <span className="text-xs text-slate-300 tabular-nums shrink-0 w-10 text-right">
                {media.durationLabel}
              </span>

              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="text-white hover:text-[#38BDF8] transition-colors shrink-0"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {media.chapters && media.chapters.length > 0 && (
          <div className="px-5 md:px-6 py-4 bg-white border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              {media.chapters.map((chapter) => {
                const isCurrent = activeChapter?.label === chapter.label;
                return (
                  <button
                    key={chapter.label}
                    type="button"
                    onClick={() => {
                      setElapsed(chapter.timeSeconds);
                      setIsPlaying(true);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isCurrent
                        ? 'bg-[#0369A1] text-white'
                        : 'bg-[#F8FAFC] text-slate-600 border border-slate-200 hover:border-[#0EA5E9] hover:text-slate-900'
                    }`}
                  >
                    {chapter.label} · {formatSeconds(chapter.timeSeconds)}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
