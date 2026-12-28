import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND } from '../config/brand';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const descriptorRef = useRef<HTMLParagraphElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDismissed(true);
      onComplete();
      return;
    }

    const container = containerRef.current;
    const frame = frameRef.current;
    const line = lineRef.current;
    const descriptor = descriptorRef.current;
    const letters = lettersRef.current.filter(Boolean);

    if (!container || !frame || !line || !descriptor || letters.length === 0) {
      setDismissed(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onComplete();
        },
      });

      gsap.set(letters, { yPercent: 115, opacity: 0 });
      gsap.set(frame, { scaleX: 0.72, scaleY: 0.65, opacity: 0 });
      gsap.set(descriptor, { y: 10, opacity: 0 });
      gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });

      // 1-2: Reveal DEVFRAME wordmark letter by letter
      tl.to(letters, {
        yPercent: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.04,
        ease: 'power4.out',
      })
        // 3: Animate thin frame outline around the logo
        .to(
          frame,
          {
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        // 4: Expand frame outward beyond the logo + reveal descriptor + animate horizontal loading line
        .to(frame, {
          scaleX: 1.24,
          scaleY: 1.38,
          borderColor: 'rgba(255,255,255,0.22)',
          duration: 0.6,
          ease: 'power3.inOut',
        })
        .to(
          descriptor,
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .to(
          line,
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power2.inOut',
          },
          '-=0.45'
        )
        // 5-6: Sophisticated curtain/clipping-mask exit into homepage
        .to(
          [descriptor, line],
          {
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
          },
          '+=0.08'
        )
        .to(
          container,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.75,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    if (dismissed) return;
    setDismissed(true);
    onComplete();
  };

  if (dismissed) return null;

  const letters = BRAND.name.split('');

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading LOREM IPSUM Studio"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#050505] px-6"
    >
      <div className="relative flex flex-col items-center">
        {/* Expanding Signature Frame */}
        <div
          ref={frameRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-5 border border-white/30 sm:-inset-x-12 sm:-inset-y-7"
        >
          <span className="absolute -left-[3px] -top-[3px] h-2.5 w-2.5 border-l border-t border-[#F5F5F5]" />
          <span className="absolute -right-[3px] -top-[3px] h-2.5 w-2.5 border-r border-t border-[#F5F5F5]" />
          <span className="absolute -bottom-[3px] -left-[3px] h-2.5 w-2.5 border-b border-l border-[#F5F5F5]" />
          <span className="absolute -bottom-[3px] -right-[3px] h-2.5 w-2.5 border-b border-r border-[#F5F5F5]" />
        </div>

        {/* Brand Wordmark */}
        <div className="overflow-hidden py-1">
          <div className="flex items-center font-grotesk text-2xl font-semibold tracking-[0.2em] text-[#F5F5F5] sm:text-5xl sm:tracking-[0.26em]">
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                ref={(el) => {
                  lettersRef.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>

        {/* Descriptor */}
        <p
          ref={descriptorRef}
          className="mt-4 font-mono-meta text-[10px] uppercase tracking-[0.34em] text-[#929292] sm:text-[11px]"
        >
          {BRAND.preloaderDescriptor}
        </p>

        {/* Minimal Horizontal Loading Line */}
        <div className="mt-5 h-[1px] w-44 overflow-hidden bg-white/15 sm:w-56">
          <div ref={lineRef} className="h-full w-full bg-[#F5F5F5]" />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-6 font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#666666] transition-colors hover:text-[#F5F5F5] sm:right-10"
      >
        SKIP INTRO ↘
      </button>
    </div>
  );
}
