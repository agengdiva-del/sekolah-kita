import React, { useState } from 'react';
import { School } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'SMPN 21 Arjawinangun',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16467A] to-[#1F6FEB] text-white p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <School className="w-8 h-8 mb-1.5 opacity-90" />
        <span className="text-xs font-semibold tracking-tight opacity-95">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
