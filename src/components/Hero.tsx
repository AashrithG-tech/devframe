import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const frameLayerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const zoomStageRef = useRef<HTMLDivElement | null>(null);
  const developORef = useRef<HTMLSpanElement | null>(null);
  const portalRingRef = useRef<HTMLDivElement | null>(null);
  const line1WrapRef = useRef<HTMLSpanElement | null>(null);
  const line3WrapRef = useRef<HTMLSpanElement | null>(null);
  const topMicroRowRef = useRef<HTMLDivElement | null>(null);
  const supportRowRef = useRef<HTMLDivElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);

  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const frameBorderRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const metaRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollDotRef = useRef<HTMLSpanElement | null>(null);

  const { scrollTo } = useLenis();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Entrance Choreography synced after preloader
  useEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = lineRefs.current.filter(Boolean);
      const metas = metaRefs.current.filter(Boolean);

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });

      gsap.set(lines, { yPercent: 110, opacity: 0 });
      gsap.set(metas, { y: 14, opacity: 0 });
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(frameBorderRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(imageWrapRef.current, { clipPath: 'inset(12% 8% 12% 8%)', opacity: 0 });
      gsap.set(imageRef.current, { scale: 1.18 });

      // Stage 1: Visual installation & frame reveal
      tl.to(imageWrapRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.15,
        ease: 'power3.inOut',
      })
        .to(
          imageRef.current,
          {
            scale: 1.04,
            duration: 1.8,
            ease: 'power2.out',
          },
          '<'
        )
        .to(
          frameBorderRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=1.4'
        )
        // Stage 2: Staggered editorial headline lines
        .to(
          lines,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
          },
          '-=1.25'
        )
        // Stage 3: Expanding architectural horizontal divider
        .to(
          dividerRef.current,
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
          },
          '-=0.75'
        )
        // Stage 4: Floating metadata & bottom micro-navigation
        .to(
          metas,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.55'
        );

      // Subtle continuous scroll-indicator cue
      if (scrollDotRef.current) {
        gsap.to(scrollDotRef.current, {
          y: 10,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, ready]);

  // Scroll-linked zoom portal into the letter "O" of DEVELOP -> reveal Philosophy
  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    const stage = zoomStageRef.current;
    const letterO = developORef.current;
    const backdrop = backdropRef.current;
    const portalRing = portalRingRef.current;
    if (!section || !stage || !letterO || !backdrop || !portalRing) return;

    let metrics = { originX: 0, originY: 0, dx: 0, dy: 0 };

    const measurePortalTarget = () => {
      const prevTransform = stage.style.transform;
      const developLine = lineRefs.current[1];
      const prevLineTransform = developLine ? developLine.style.transform : '';

      stage.style.transform = 'none';
      if (developLine) developLine.style.transform = 'none';

      const stageRect = stage.getBoundingClientRect();
      const oRect = letterO.getBoundingClientRect();
      const oCenterX = oRect.left + oRect.width / 2;
      const oCenterY = oRect.top + oRect.height / 2;

      metrics = {
        originX: oCenterX - stageRect.left,
        originY: oCenterY - stageRect.top,
        dx: window.innerWidth / 2 - oCenterX,
        dy: window.innerHeight / 2 - oCenterY,
      };

      if (developLine) developLine.style.transform = prevLineTransform;
      stage.style.transform = prevTransform;
      gsap.set(stage, {
        transformOrigin: `${metrics.originX}px ${metrics.originY}px`,
      });
    };

    const ctx = gsap.context(() => {
      measurePortalTarget();

      const fadeGroup = [
        frameLayerRef.current,
        topMicroRowRef.current,
        supportRowRef.current,
        bottomBarRef.current,
      ].filter(Boolean);
      const flankLines = [line1WrapRef.current, line3WrapRef.current].filter(Boolean);

      const portalProxy = { rx: 0, ry: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          pinSpacing: false,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: measurePortalTarget,
          onUpdate: (self) => {
            section.style.pointerEvents = self.progress > 0.96 ? 'none' : 'auto';
          },
        },
      });

      // 1) Fade secondary Hero layers & flank lines so WE DEVELOP.'s "O" isolates cleanly
      tl.fromTo(
        fadeGroup,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -18,
          duration: 0.28,
          ease: 'power2.out',
        },
        0
      )
        .fromTo(
          flankLines,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.26,
            ease: 'power2.out',
          },
          0.02
        )
        // 2) Center the "O" of DEVELOP in the viewport while scaling into it
        .to(
          stage,
          {
            x: () => metrics.dx,
            y: () => metrics.dy,
            scale: 5.2,
            duration: 0.38,
            ease: 'power2.inOut',
          },
          0
        )
        // 3) Accelerate deep through the counter of the "O"
        .to(
          stage,
          {
            scale: 34,
            duration: 0.45,
            ease: 'power2.in',
          },
          0.38
        )
        .to(
          stage,
          {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out',
          },
          0.62
        )
        // 4) Open the radial elliptical portal inside the "O" to reveal Philosophy beneath
        .to(
          portalProxy,
          {
            rx: 145,
            ry: 165,
            duration: 0.65,
            ease: 'power2.in',
            onUpdate: () => {
              backdrop.style.setProperty('--portal-rx', `${portalProxy.rx}vmax`);
              backdrop.style.setProperty('--portal-ry', `${portalProxy.ry}vmax`);
            },
          },
          0.35
        )
        // 5) Crisp vector condensed-O aperture ring framing the emerging Philosophy section
        .fromTo(
          portalRing,
          { xPercent: -50, yPercent: -50, scale: 0.14, opacity: 0 },
          { xPercent: -50, yPercent: -50, scale: 1, opacity: 0.9, duration: 0.25, ease: 'power2.out' },
          0.34
        )
        .to(
          portalRing,
          {
            xPercent: -50,
            yPercent: -50,
            scale: 12,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.in',
          },
          0.58
        );
    }, sectionRef);

    ScrollTrigger.addEventListener('refreshInit', measurePortalTarget);

    let active = true;
    document.fonts?.ready.then(() => {
      if (!active) return;
      measurePortalTarget();
      ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      ScrollTrigger.removeEventListener('refreshInit', measurePortalTarget);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="LOREM IPSUM Studio Introduction"
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-transparent px-5 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-12"
    >
      {/* Dynamic Portal Backdrop (#050505 outside, opens through the letter O) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse var(--portal-rx, 0px) var(--portal-ry, 0px) at 50% 50%, transparent 99%, #050505 100%)',
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Vector Condensed-O Aperture Ring for razor-sharp portal edges at extreme zoom */}
      <div
        ref={portalRingRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-[44vh] w-[24vh] rounded-[999px] border-[3px] border-[#F5F5F5]/85 opacity-0 will-change-transform sm:h-[58vh] sm:w-[32vh]"
      />

      {/* Background Monochrome Architectural Visual + Signature Framing */}
      <div
        ref={frameLayerRef}
        className="pointer-events-none absolute inset-0 z-[1] mx-auto max-w-[1600px] px-5 pt-44 sm:px-8 sm:pt-40 lg:px-12"
      >
        <div
          ref={frameBorderRef}
          className="relative ml-auto h-[38vh] w-full border border-white/[0.13] sm:h-[54vh] lg:w-[64%]"
        >
          <FrameMarks size="lg" opacityClass="border-[#F5F5F5]/40" />
          <div ref={imageWrapRef} className="relative h-full w-full overflow-hidden">
            <img
              ref={imageRef}
              src="/images/hero-installation.jpg"
              alt="Monochrome dark glass and architectural concrete sculpture installation"
              className="h-full w-full object-cover object-center opacity-55 grayscale contrast-125"
              loading="eager"
              decoding="async"
            />
            {/* Editorial vignette & gradient protection for crisp typography contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/60 to-[#050505]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />
          </div>

          {/* Floating Architectural Frame Index Tag */}
          <div
            ref={(el) => {
              metaRefs.current[0] = el;
            }}
            className="absolute right-3 top-3 bg-[#050505]/85 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#929292] backdrop-blur-xs sm:text-[10px]"
          >
            FRAME 00 // STUDIO EDITION {BRAND.year}
          </div>
        </div>
      </div>

      {/* Main Content Foreground */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between"
      >
        {/* Top Microcopy Row */}
        <div ref={topMicroRowRef} className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:pt-4">
          <p
            ref={(el) => {
              metaRefs.current[1] = el;
            }}
            className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#929292] sm:text-[11px]"
          >
            {BRAND.tagline}
          </p>
          <p
            ref={(el) => {
              metaRefs.current[2] = el;
            }}
            className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#929292] sm:text-[11px]"
          >
            {BRAND.location}
          </p>
        </div>

        {/* Center Monumental Typography */}
        <div className="my-auto py-10 sm:py-12">
          <div ref={zoomStageRef} className="relative">
            <h1 className="font-display text-[18vw] font-bold uppercase leading-[0.86] tracking-[-0.025em] sm:text-[14vw] lg:text-[11.2vw] xl:text-[10.4vw]">
              <span ref={line1WrapRef} className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[0] = el;
                  }}
                  className="block text-[#F5F5F5] will-change-transform"
                >
                  WE DESIGN.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[1] = el;
                  }}
                  className="text-outline-heavy block will-change-transform"
                >
                  WE DEVEL<span ref={developORef} className="inline-block">O</span>P.
                </span>
              </span>
              <span ref={line3WrapRef} className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[2] = el;
                  }}
                  className="block text-[#F5F5F5] will-change-transform"
                >
                  WE DEFINE.
                </span>
              </span>
            </h1>
          </div>

          {/* Supporting Headline & Statement */}
          <div ref={supportRowRef} className="mt-8 grid grid-cols-1 items-end gap-6 sm:mt-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div
                ref={dividerRef}
                className="mb-5 h-[1px] w-full bg-white/[0.16]"
                aria-hidden="true"
              />
              <p
                ref={(el) => {
                  metaRefs.current[3] = el;
                }}
                className="font-grotesk text-sm uppercase tracking-[0.18em] text-[#D9D9D9] sm:text-base"
              >
                TURNING IDEAS INTO EXPERIENCES.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p
                ref={(el) => {
                  metaRefs.current[4] = el;
                }}
                className="max-w-md font-sans-body text-sm leading-relaxed text-[#929292] sm:text-[15px]"
              >
                An independent creative and digital studio uniting design direction, engineering
                precision, and intentional motion for ambitious brands.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div ref={bottomBarRef}>
          <div
            ref={(el) => {
              metaRefs.current[5] = el;
            }}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.13] pt-5"
          >
          <button
            type="button"
            onClick={() => scrollTo('#philosophy')}
            className="group flex items-center gap-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292] transition-colors hover:text-[#F5F5F5] sm:text-[11px]"
          >
            <span className="relative flex h-6 w-3.5 items-start justify-center rounded-full border border-white/25 p-1">
              <span
                ref={scrollDotRef}
                className="h-1.5 w-[2px] bg-[#F5F5F5]"
                aria-hidden="true"
              />
            </span>
            <span>SCROLL TO EXPLORE.</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('#work')}
            data-cursor="EXPLORE"
            className="group flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#F5F5F5] transition-colors hover:text-[#D9D9D9] sm:text-[11px]"
          >
            <span>EXPLORE SELECTED WORK.</span>
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <div className="hidden items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666] sm:flex sm:text-[11px]">
            <span>{BRAND.year}</span>
            <ArrowRight className="h-3 w-3" />
            <span className="text-[#929292]">{BRAND.name}.</span>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
