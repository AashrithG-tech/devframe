import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks, SectionIdentifier } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  focus: string;
  image: string;
  alt: string;
}

const STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    summary: 'Understand the business, its audience, goals and vision.',
    focus: 'Research · Immersion · Brand Audit',
    image: '/images/process-visual.jpg',
    alt: 'Precision machined blocks and optical lenses representing discovery and analysis',
  },
  {
    number: '02',
    title: 'STRATEGISE',
    summary: 'Develop a clear direction, creative concept and execution plan.',
    focus: 'Positioning · Architecture · Creative Direction',
    image: '/images/studio-about.jpg',
    alt: 'Brutalist concrete studio space representing focused creative strategy',
  },
  {
    number: '03',
    title: 'CREATE',
    summary: 'Design, develop and refine the digital experience.',
    focus: 'Visual Systems · Engineering · Motion Choreography',
    image: '/images/work-02.jpg',
    alt: 'Sculptural dark chrome digital wave installation representing creation',
  },
  {
    number: '04',
    title: 'LAUNCH',
    summary: 'Deliver the finished work and ensure everything functions as intended.',
    focus: 'Quality Assurance · Performance · Deployment',
    image: '/images/hero-installation.jpg',
    alt: 'Monochrome glass prism installation representing finished launch',
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const timelineWrap = timelineWrapRef.current;
    if (!timelineWrap || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineWrap,
              start: 'top 55%',
              end: 'bottom 65%',
              scrub: true,
            },
          }
        );
      }

      stageRefs.current.forEach((stageEl, idx) => {
        if (!stageEl) return;
        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveStage(idx);
            }
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-white/[0.13] bg-[#0D0D0D] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionIdentifier
          code="05"
          label="THE PROCESS"
          rightMeta="FOUR-STAGE DISCIPLINE"
        />

        <div className="mt-12 flex flex-col justify-between gap-8 lg:mt-16 lg:flex-row lg:items-end">
          <h2
            id="process-heading"
            className="font-display text-[13vw] font-bold uppercase leading-[0.86] tracking-[-0.02em] sm:text-[9vw] lg:text-[6.2vw] xl:text-[5.5rem]"
          >
            <span className="block text-[#F5F5F5]">FROM CONCEPT</span>
            <span className="text-outline block">TO CREATION.</span>
          </h2>

          <p className="max-w-md font-sans-body text-sm leading-relaxed text-[#929292]">
            A deliberate four-stage methodology built to preserve creative integrity from the very
            first conversation to final production release.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical Progressive Timeline */}
          <div ref={timelineWrapRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Vertical Background Track & Filling Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2 top-4 w-[1px] bg-white/[0.12] sm:left-3"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full origin-top bg-[#F5F5F5]"
                style={{ transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
              />
            </div>

            <div className="space-y-12 sm:space-y-16">
              {STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                const isPast = idx < activeStage;

                return (
                  <div
                    key={stage.number}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`group relative cursor-pointer border-b border-white/[0.1] pb-10 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : isPast ? 'opacity-45 hover:opacity-80' : 'opacity-65 hover:opacity-95'
                    }`}
                  >
                    {/* Node Marker on Vertical Line */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-2 h-2.5 w-2.5 border transition-all duration-300 sm:-left-[41px] ${
                        isActive
                          ? 'scale-125 border-[#F5F5F5] bg-[#F5F5F5]'
                          : 'border-white/40 bg-[#0D0D0D]'
                      }`}
                    />

                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono-meta text-xs tracking-[0.22em] transition-colors duration-300 sm:text-sm ${
                            isActive ? 'text-[#F5F5F5]' : 'text-[#666666]'
                          }`}
                        >
                          {stage.number} —
                        </span>
                        <h3
                          className={`font-display text-4xl font-bold uppercase leading-none tracking-tight transition-colors duration-300 sm:text-5xl lg:text-6xl ${
                            isActive ? 'text-[#F5F5F5]' : 'text-[#929292]'
                          }`}
                        >
                          {stage.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 max-w-xl font-sans-body text-base leading-relaxed text-[#D9D9D9]">
                      {stage.summary}
                    </p>

                    <p className="mt-3 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      {stage.focus}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Frame Visual Responding to Active Stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 border border-white/[0.13] bg-[#050505] p-5">
              <FrameMarks size="md" opacityClass="border-[#F5F5F5]/45" />
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292]">
                <span>STAGE {STAGES[activeStage].number}</span>
                <span className="text-[#F5F5F5]">{STAGES[activeStage].title}</span>
              </div>

              <div className="relative mt-4 aspect-[3/4] w-full overflow-hidden bg-[#0D0D0D]">
                {STAGES.map((stage, idx) => (
                  <img
                    key={stage.number}
                    src={stage.image}
                    alt={stage.alt}
                    loading="eager"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      activeStage === idx
                        ? 'z-10 scale-100 opacity-100'
                        : 'pointer-events-none z-0 scale-105 opacity-0'
                    }`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
              </div>

              <p className="mt-4 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                {STAGES[activeStage].focus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
