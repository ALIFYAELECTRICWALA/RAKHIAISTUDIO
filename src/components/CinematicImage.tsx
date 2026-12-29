import { useState } from 'react';
import { Film } from 'lucide-react';

interface CinematicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function CinematicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: CinematicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0C4A6E] to-slate-950 text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-8 h-8 text-[#38BDF8] mb-2 opacity-90" strokeWidth={1.5} />
        <p className="font-display text-base text-white/90 max-w-xs line-clamp-2">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
