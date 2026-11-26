import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const StoreImage: React.FC<StoreImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B61AD]/30 via-[#121931] to-[#3F234B]/40 p-6 text-center ${className}`}
      >
        <Gamepad2 className="mb-2 h-8 w-8 text-[#F5B82E]" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-300">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
