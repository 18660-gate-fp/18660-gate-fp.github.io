'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface GifPlayerProps {
  src: string;
  alt: string;
  durationMs: number;
  className?: string;
}

export function GifPlayer({ src, alt, durationMs, className }: GifPlayerProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [looping, setLooping] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [nonce, setNonce] = useState(0);

  const freezeCurrentFrame = () => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas || !img.naturalWidth || !img.naturalHeight) return;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    setFrozen(true);
  };

  useEffect(() => {
    setLoaded(false);
    setFrozen(false);
    setLooping(false);
    setNonce(0);
  }, [src]);

  useEffect(() => {
    if (!loaded || looping || frozen) return;
    const timer = window.setTimeout(freezeCurrentFrame, durationMs);
    return () => window.clearTimeout(timer);
  }, [loaded, looping, frozen, durationMs]);

  const handleClick = () => {
    if (looping) {
      freezeCurrentFrame();
      setLooping(false);
    } else {
      setFrozen(false);
      setLoaded(false);
      setLooping(true);
      setNonce((n) => n + 1);
    }
  };

  const displaySrc = nonce > 0 ? `${src}?r=${nonce}` : src;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn('relative cursor-pointer select-none', className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={displaySrc}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={cn('block h-auto w-full', frozen && 'invisible')}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 h-full w-full', !frozen && 'hidden')}
      />
    </div>
  );
}
