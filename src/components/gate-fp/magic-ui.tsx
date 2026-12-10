'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useAnimate } from 'motion/react-mini';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*  DotPattern — subtle Magic UI dot-grid canvas with radial fade mask        */
/* -------------------------------------------------------------------------- */
interface DotPatternProps {
  width?: number;
  height?: number;
  cr?: number;
  className?: string;
}

export function DotPattern({ width = 18, height = 18, cr = 1, className }: DotPatternProps) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full fill-zinc-400/35',
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx={width / 2} cy={height / 2} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  MagicCard — Magic UI spotlight-border interactive card                    */
/* -------------------------------------------------------------------------- */
interface MagicCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function MagicCard({
  children,
  className,
  spotlightColor = 'rgba(52, 81, 178, 0.06)',
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setPos(null);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-[#e2e2e3] bg-white shadow-[0_1px_3px_rgba(60,60,67,0.04)] transition-colors duration-200 hover:border-[#c9cdf5]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos ? 1 : 0,
          background: pos
            ? `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`
            : undefined,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  BlurFade — Magic UI viewport entrance using motion/react-mini             */
/* -------------------------------------------------------------------------- */
interface BlurFadeProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function BlurFade({ children, delay = 0, className }: BlurFadeProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = scope.current;
    if (!el || hasAnimatedRef.current) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      hasAnimatedRef.current = true;
      return;
    }

    let controls: ReturnType<typeof animate> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            controls = animate(
              el,
              {
                opacity: [0, 1],
                transform: ['translateY(10px)', 'translateY(0px)'],
              },
              {
                duration: 0.45,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }
            );
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -30px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [animate, delay, scope]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NumberTicker — Magic UI smooth animated metric counter                    */
/* -------------------------------------------------------------------------- */
interface NumberTickerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function NumberTicker({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(
    () => `${prefix}${value.toFixed(decimals)}${suffix}`
  );
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || startedRef.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startedRef.current = true;
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 700;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = value * eased;
            setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [decimals, prefix, suffix, value]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  ShimmerBadge — Magic UI minimalist course/status pill                     */
/* -------------------------------------------------------------------------- */
interface ShimmerBadgeProps {
  children: ReactNode;
  className?: string;
}

export function ShimmerBadge({ children, className }: ShimmerBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-[#c9cdf5] bg-[#e9eaff]/70 px-3.5 py-1 text-[13px] font-medium tracking-[-0.01em] text-[#3451b2]',
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#3451b2]" />
      {children}
    </span>
  );
}
