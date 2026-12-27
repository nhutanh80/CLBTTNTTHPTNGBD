import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

interface ClubImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ClubImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ClubImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-slate-100 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
          <Code2 className="w-5 h-5 text-sky-300" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium text-slate-300 max-w-[220px] leading-relaxed">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
