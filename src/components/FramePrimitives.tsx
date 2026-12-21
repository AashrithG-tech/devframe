import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface FrameMarksProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  opacityClass?: string;
}

/**
 * DEVFRAME geometric crop-mark corners.
 * Subtle signature framing motif across imagery and focal containers.
 */
export function FrameMarks({
  className = '',
  size = 'md',
  opacityClass = 'border-[#F5F5F5]/45',
}: FrameMarksProps) {
  const sizeClass =
    size === 'sm' ? 'h-2.5 w-2.5' : size === 'lg' ? 'h-5 w-5' : 'h-3.5 w-3.5';

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span
        className={`absolute left-0 top-0 ${sizeClass} border-l border-t ${opacityClass}`}
      />
      <span
        className={`absolute right-0 top-0 ${sizeClass} border-r border-t ${opacityClass}`}
      />
      <span
        className={`absolute bottom-0 left-0 ${sizeClass} border-b border-l ${opacityClass}`}
      />
      <span
        className={`absolute bottom-0 right-0 ${sizeClass} border-b border-r ${opacityClass}`}
      />
    </div>
  );
}

interface SectionIdentifierProps {
  code: string;
  label: string;
  rightMeta?: string;
  className?: string;
}

export function SectionIdentifier({
  code,
  label,
  rightMeta,
  className = '',
}: SectionIdentifierProps) {
  return (
    <div className={`flex items-center justify-between gap-4 border-b border-white/[0.13] pb-4 ${className}`}>
      <div className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#929292]">
        <span className="inline-block h-1.5 w-1.5 bg-[#F5F5F5]" aria-hidden="true" />
        <span className="text-[#F5F5F5]">{code}</span>
        <span className="text-[#666666]">/</span>
        <span>{label}</span>
      </div>
      {rightMeta ? (
        <span className="hidden font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666] sm:inline-block">
          {rightMeta}
        </span>
      ) : null}
    </div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Applies smooth subtle magnetic pull toward pointer on fine-pointer desktop devices.
 */
export function MagneticWrapper({
  children,
  strength = 0.28,
  className = '',
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch || prefersReducedMotion) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);

    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseleave', onMouseLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [isTouch, prefersReducedMotion, strength]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
