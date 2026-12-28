import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface TransitionContextValue {
  navigateWithTransition: (to: string, options?: { scrollToId?: string }) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithTransition: () => {},
  isTransitioning: false,
});

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { scrollTo } = useLenis();
  const prefersReducedMotion = usePrefersReducedMotion();

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateWithTransition = useCallback(
    (to: string, options?: { scrollToId?: string }) => {
      if (isTransitioning) return;

      if (prefersReducedMotion || !curtainRef.current || !frameRef.current) {
        navigate(to);
        setTimeout(() => {
          if (options?.scrollToId) {
            scrollTo(`#${options.scrollToId}`, { immediate: true });
          } else {
            scrollTo(0, { immediate: true });
          }
          ScrollTrigger.refresh();
        }, 50);
        return;
      }

      setIsTransitioning(true);
      const curtain = curtainRef.current;
      const frame = frameRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          setIsTransitioning(false);
          gsap.set(curtain, { pointerEvents: 'none' });
        },
      });

      gsap.set(curtain, {
        pointerEvents: 'auto',
        clipPath: 'inset(100% 0% 0% 0%)',
        opacity: 1,
      });
      gsap.set(frame, { scale: 0.92, opacity: 0 });

      tl.to(curtain, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.55,
        ease: 'power4.inOut',
      })
        .to(
          frame,
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: 'power3.out',
          },
          '-=0.2'
        )
        .add(() => {
          navigate(to);
          requestAnimationFrame(() => {
            if (options?.scrollToId) {
              scrollTo(`#${options.scrollToId}`, { immediate: true });
            } else {
              scrollTo(0, { immediate: true });
            }
            ScrollTrigger.refresh();
          });
        })
        .to(frame, {
          scale: 1.06,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(curtain, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.6,
          ease: 'power4.inOut',
        });
    },
    [isTransitioning, navigate, prefersReducedMotion, scrollTo]
  );

  return (
    <TransitionContext.Provider value={{ navigateWithTransition, isTransitioning }}>
      {children}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#050505] opacity-0"
      >
        <div
          ref={frameRef}
          className="relative flex h-36 w-64 items-center justify-center border border-white/25"
        >
          <span className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#F5F5F5]" />
          <span className="absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t border-[#F5F5F5]" />
          <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l border-[#F5F5F5]" />
          <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#F5F5F5]" />
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.32em] text-[#F5F5F5]">
            LOREM IPSUM
          </span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}
