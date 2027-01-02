import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/useMediaQuery';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'interactive' | 'labeled'>('default');
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const enabled = !isTouch && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.tagName === 'IFRAME') {
        setIsVisible(false);
        return;
      }
      if (!isVisible) setIsVisible(true);

      const labeledEl = target.closest<HTMLElement>('[data-cursor]');
      if (labeledEl) {
        const text = labeledEl.getAttribute('data-cursor') || '';
        setCursorLabel(text);
        setCursorVariant(text ? 'labeled' : 'interactive');
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactiveEl) {
        setCursorLabel('');
        setCursorVariant('interactive');
        return;
      }

      setCursorLabel('');
      setCursorVariant('default');
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.documentElement.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [enabled, isVisible]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`relative flex items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          cursorVariant === 'labeled'
            ? 'h-24 w-24 border-[#F5F5F5]/80 bg-[#050505]/90 backdrop-blur-sm'
            : cursorVariant === 'interactive'
            ? 'h-10 w-10 border-[#F5F5F5]/80 bg-[#F5F5F5]/10'
            : 'h-5 w-5 border-[#F5F5F5]/55 bg-transparent'
        }`}
      >
        {cursorVariant === 'default' && (
          <span className="h-1 w-1 rounded-full bg-[#F5F5F5]" />
        )}
        {cursorVariant === 'labeled' && (
          <span
            ref={labelRef}
            className="px-2 text-center font-mono-meta text-[9px] font-medium uppercase leading-tight tracking-[0.16em] text-[#F5F5F5]"
          >
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
