import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFE8DE] via-[#F9F5F0] to-[#EBF0E8] border border-[#E4DCD1] p-6 text-center ${containerClassName}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DCD1] bg-[#FFFDF9] text-[#595550]">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-base text-[#2E2E2E]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFE8DE] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`block w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
