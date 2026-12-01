import React, { useState } from 'react';
import { resolveAssetUrl } from '../lib/utils';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
  darkSurface?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'h-full w-full object-cover',
  eager = false,
  fallbackLabel,
  darkSurface = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const resolved = resolveAssetUrl(src);

  if (!resolved || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center p-6 text-center ${
          darkSurface
            ? 'bg-[#1D1D1F] text-[#86868B]'
            : 'bg-[#F5F5F7] text-[#86868B]'
        }`}
      >
        <span className="text-sm font-medium">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
