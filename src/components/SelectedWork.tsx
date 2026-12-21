import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { SectionIdentifier } from './FramePrimitives';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinTriggerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) return;

    const pinTrigger = pinTriggerRef.current;
    const track = trackRef.current;
    if (!pinTrigger || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinTrigger,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.floor(self.progress * PROJECTS.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative border-t border-white/[0.13] bg-[#050505]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1600px] px-5 pt-24 sm:px-8 sm:pt-32 lg:px-12 lg:pt-36">
        <SectionIdentifier
          code="02"
          label="SELECTED WORK"
          rightMeta="CURATED EXHIBITION — 02 FEATURED BUILDS"
        />

        <div className="mt-12 flex flex-col justify-between gap-8 lg:mt-16 lg:flex-row lg:items-end">
          <h2
            id="selected-work-heading"
            className="font-display text-[13vw] font-bold uppercase leading-[0.86] tracking-[-0.02em] sm:text-[9vw] lg:text-[6.2vw] xl:text-[5.5rem]"
          >
            <span className="block text-[#F5F5F5]">OUR WORK.</span>
            <span className="text-outline block">OUR PERSPECTIVE.</span>
          </h2>

          <div className="max-w-md space-y-3">
            <p className="font-sans-body text-sm leading-relaxed text-[#929292]">
              An art-directed exhibition of live digital experiences and institutional web
              flagships built with clarity, intentional typography, and thoughtful execution.
            </p>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              {isDesktop && !prefersReducedMotion
                ? 'SCROLL TO TRAVERSE GALLERY →'
                : 'SELECT ANY CASE STUDY TO INSPECT'}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Gallery */}
      {isDesktop && !prefersReducedMotion ? (
        <div
          ref={pinTriggerRef}
          className="relative mt-12 flex h-screen w-full flex-col justify-center overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex items-center gap-8 px-12 will-change-transform xl:gap-12"
          >
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} variant="horizontal" />
            ))}
          </div>

          {/* Pinned Bottom Gallery Progress Indicator */}
          <div className="mx-auto mt-6 flex w-full max-w-[1600px] items-center justify-between gap-6 px-12">
            <div className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#929292]">
              <span className="text-[#F5F5F5]">0{activeIndex + 1}</span>
              <span className="text-[#666666]">/</span>
              <span>0{PROJECTS.length}</span>
            </div>

            <div className="h-[1px] flex-1 overflow-hidden bg-white/[0.13]">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-[#F5F5F5] transition-transform duration-75"
              />
            </div>

            <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              {PROJECTS[activeIndex]?.title}
            </span>
          </div>
        </div>
      ) : (
        /* Mobile / Tablet / Reduced Motion Stacked Presentation */
        <div className="mx-auto mt-12 grid max-w-[1600px] grid-cols-1 gap-8 px-5 pb-24 sm:px-8 md:grid-cols-2 lg:px-12 lg:pb-32">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} variant="stacked" />
          ))}
        </div>
      )}
    </section>
  );
}
