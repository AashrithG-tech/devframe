import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND } from '../config/brand';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks, SectionIdentifier } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraFrameRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Camera-frame expansion & shift linked to scroll
      if (cameraFrameRef.current && isDesktop) {
        gsap.fromTo(
          cameraFrameRef.current,
          { scale: 0.9, x: -16, y: 16 },
          {
            scale: 1.05,
            x: 10,
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (imageRef.current && isDesktop) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: copyRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, prefersReducedMotion]);

  const marqueeSequence = [...BRAND.marqueeItems, ...BRAND.marqueeItems, ...BRAND.marqueeItems, ...BRAND.marqueeItems];

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-labelledby="studio-heading"
      className="relative overflow-hidden border-t border-white/[0.13] bg-[#050505] pt-20 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionIdentifier
          code="04"
          label="ABOUT THE STUDIO"
          rightMeta={BRAND.location}
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Left: Monochrome Studio Photography + Signature Camera Frame */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:mx-0">
              {/* Animated Camera-Frame Outline */}
              <div
                ref={cameraFrameRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 z-10 border border-white/30 sm:-inset-5"
              >
                <FrameMarks size="lg" opacityClass="border-[#F5F5F5]" />
                <span className="absolute -top-2.5 left-4 bg-[#050505] px-2 font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#929292]">
                  VIEWFINDER // 35MM
                </span>
                <span className="absolute -bottom-2.5 right-4 bg-[#050505] px-2 font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#929292]">
                  LOREM IPSUM STUDIO
                </span>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/[0.13] bg-[#0D0D0D]">
                <img
                  ref={imageRef}
                  src="/images/studio-about.jpg"
                  alt="Minimalist concrete creative studio bathed in a single shaft of daylight"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-115 will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Right: Editorial Studio Manifesto */}
          <div ref={copyRef} className="lg:col-span-6">
            <h2
              id="studio-heading"
              className="font-display text-[14vw] font-bold uppercase leading-[0.86] tracking-[-0.02em] sm:text-[9.5vw] lg:text-[6.2vw] xl:text-[5.5rem]"
            >
              <span className="block text-[#F5F5F5]">CREATIVITY</span>
              <span className="text-outline block">WITH A</span>
              <span className="block text-[#F5F5F5]">PURPOSE.</span>
            </h2>

            <div className="mt-10 h-[1px] w-full bg-white/[0.15]" aria-hidden="true" />

            <p className="mt-8 font-sans-body text-base leading-[1.8] text-[#D9D9D9] sm:text-lg">
              LOREM IPSUM is an independent creative and digital studio combining strategic thinking,
              refined aesthetics, and modern web engineering. We partner with founders, emerging
              ventures, and established brands to shape digital experiences that command attention
              through clarity rather than noise.
            </p>

            <p className="mt-5 font-sans-body text-sm leading-[1.8] text-[#929292]">
              Every engagement begins with an unhurried framing of the problem—isolating what truly
              differentiates your brand and translating it into an intentional digital system built
              for longevity.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/[0.13] pt-6">
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  DISCIPLINE
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#F5F5F5]">
                  Design · Engineering · Direction
                </p>
              </div>
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  COLLABORATION
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#F5F5F5]">
                  Independent · Worldwide Remote
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sophisticated Slow Horizontal Marquee */}
      <div
        aria-hidden="true"
        className="mt-24 border-y border-white/[0.13] bg-[#0D0D0D] py-6 sm:mt-32 sm:py-8"
      >
        <div className="animate-marquee items-center">
          {marqueeSequence.map((word, index) => (
            <div key={`${word}-${index}`} className="flex items-center">
              <span
                className={`font-display text-4xl font-bold uppercase tracking-[0.06em] sm:text-6xl ${
                  index % 2 === 0 ? 'text-[#F5F5F5]' : 'text-outline'
                }`}
              >
                {word}
              </span>
              <span className="mx-6 font-mono-meta text-sm text-[#666666] sm:mx-10">—</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
