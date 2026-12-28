import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks, SectionIdentifier } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previewWrapRef = useRef<HTMLDivElement | null>(null);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lastPreviewIndex, setLastPreviewIndex] = useState<number>(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const rows = rowRefs.current.filter(Boolean);
      gsap.set(rows, { y: 26, opacity: 0 });

      gsap.to(rows, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Smooth floating preview image movement on desktop hover
  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || prefersReducedMotion || !previewWrapRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    const clampedY = Math.max(80, Math.min(rect.height - 140, relY));
    gsap.to(previewWrapRef.current, {
      y: clampedY - 120,
      duration: 0.45,
      ease: 'power3.out',
    });
  };

  const activePreview = SERVICES[hoveredIndex ?? lastPreviewIndex];

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/[0.13] bg-[#0D0D0D] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionIdentifier
          code="03"
          label="CAPABILITIES"
          rightMeta="CONFIGURABLE SERVICE MATRIX"
        />

        <div className="mt-12 flex flex-col justify-between gap-8 lg:mt-16 lg:flex-row lg:items-end">
          <h2
            id="services-heading"
            className="font-display text-[13vw] font-bold uppercase leading-[0.86] tracking-[-0.02em] sm:text-[9vw] lg:text-[6.2vw] xl:text-[5.5rem]"
          >
            <span className="block text-[#F5F5F5]">THINKING BEYOND</span>
            <span className="text-outline block">THE ORDINARY.</span>
          </h2>

          <p className="max-w-md font-sans-body text-sm leading-relaxed text-[#929292]">
            A focused suite of design and engineering disciplines tailored to build memorable,
            functional, and scalable digital products.
          </p>
        </div>

        {/* Service List + Desktop Floating Monochrome Preview */}
        <div
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative mt-16 border-t border-white/[0.13] lg:mt-20"
        >
          {/* Floating Monochrome Preview Image (Desktop only) */}
          {isDesktop && (
            <div
              ref={previewWrapRef}
              aria-hidden="true"
              className={`pointer-events-none absolute right-[8%] top-0 z-20 hidden w-[290px] overflow-hidden border border-white/25 bg-[#050505] shadow-2xl transition-opacity duration-200 lg:block xl:w-[340px] ${
                hoveredIndex !== null ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <FrameMarks size="sm" opacityClass="border-[#F5F5F5]/60" />
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={activePreview.previewImage}
                  alt={activePreview.previewAlt}
                  loading="eager"
                  className="h-full w-full scale-105 object-cover grayscale contrast-125 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.13] px-3 py-2 font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#929292]">
                <span>CAPABILITY {activePreview.number}</span>
                <span>LOREM IPSUM</span>
              </div>
            </div>
          )}

          {SERVICES.map((service, idx) => {
            const isHovered = hoveredIndex === idx;
            const isExpanded = expandedIndex === idx;

            return (
              <div
                key={service.number}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  setHoveredIndex(idx);
                  setLastPreviewIndex(idx);
                }}
                className="group relative border-b border-white/[0.13] transition-colors duration-300 hover:border-white/35"
              >
                <button
                  type="button"
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  aria-expanded={isExpanded}
                  data-cursor="OPEN"
                  className="flex w-full flex-col gap-5 py-8 text-left sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span
                      className={`font-mono-meta text-xs tracking-[0.2em] transition-colors duration-300 sm:text-sm ${
                        isHovered || isExpanded ? 'text-[#F5F5F5]' : 'text-[#666666]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <h3
                      className={`font-display text-3xl font-semibold uppercase leading-none tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-5xl lg:text-6xl ${
                        isHovered ? 'translate-x-2 text-[#F5F5F5]' : 'text-[#D9D9D9]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-6 pl-9 sm:pl-14 lg:w-[42%] lg:pl-0">
                    <p className="font-sans-body text-sm leading-relaxed text-[#929292] transition-colors duration-300 group-hover:text-[#D9D9D9]">
                      {service.description}
                    </p>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.15] text-[#929292] transition-all duration-300 group-hover:border-[#F5F5F5] group-hover:text-[#F5F5F5]"
                    >
                      {isExpanded ? (
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      ) : (
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isHovered ? 'rotate-90' : ''
                          }`}
                        />
                      )}
                    </span>
                  </div>
                </button>

                {/* Expandable Deliverables & Mobile Preview */}
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded
                      ? 'grid-rows-[1fr] pb-8 opacity-100 sm:pb-10'
                      : 'grid-rows-[0fr] pb-0 opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-6 pl-9 pt-2 sm:pl-14 lg:grid-cols-12 lg:pl-[calc(2.5rem+2.5rem)]">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 border-l border-white/[0.15] pl-3 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#929292]"
                          >
                            <span className="h-1 w-1 bg-[#F5F5F5]/60" aria-hidden="true" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {!isDesktop && (
                        <div className="relative aspect-[16/9] overflow-hidden border border-white/[0.13]">
                          <img
                            src={service.previewImage}
                            alt={service.previewAlt}
                            loading="lazy"
                            className="h-full w-full object-cover grayscale contrast-125"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
