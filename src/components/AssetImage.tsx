import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface AssetImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  disableWebp?: boolean;
}

const LOCAL_RASTER_RE = /^\/assets\/.+\.(png|jpe?g)$/i;

function resolveWebpCompanion(src: string): string | null {
  if (!LOCAL_RASTER_RE.test(src)) return null;
  return `${src}.webp`;
}

export const AssetImage: React.FC<AssetImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  eager = false,
  priority = false,
  width,
  height,
  sizes,
  disableWebp = false,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [webpFailed, setWebpFailed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(eager || priority);

  const webpSrc = disableWebp ? null : resolveWebpCompanion(src);
  const isImmediate = eager || priority;

  useEffect(() => {
    setWebpFailed(false);
    setFailed(false);
    const el = imgRef.current;
    setLoaded(isImmediate || Boolean(el && el.complete && el.naturalWidth > 0));
  }, [src, isImmediate]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#8C0000]/10 via-slate-100 to-slate-200 p-6 text-center text-slate-700 ${className}`}
      >
        <ShieldCheck className="mb-2 h-8 w-8 text-[#8C0000]" />
        <span className="font-display text-sm font-semibold">{fallbackTitle || alt}</span>
      </div>
    );
  }

  const handleError = () => {
    if (webpSrc && !webpFailed) {
      setWebpFailed(true);
      return;
    }
    setFailed(true);
  };

  const revealClass = isImmediate
    ? ''
    : `transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`;

  const imgEl = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={isImmediate ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : eager ? 'auto' : 'low'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={handleError}
      className={`${className} ${revealClass}`.trim()}
    />
  );

  if (webpSrc && !webpFailed) {
    return (
      <picture className="contents">
        <source srcSet={webpSrc} type="image/webp" sizes={sizes} />
        {imgEl}
      </picture>
    );
  }

  return imgEl;
};
