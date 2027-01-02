import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { usePageTransition } from '../components/PageTransition';
import { FrameMarks, MagneticWrapper, SectionIdentifier } from '../components/FramePrimitives';
import { LiveSitePreview } from '../components/LiveSitePreview';
import { Footer } from '../components/Footer';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();
  const pageRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, currentIndex) + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.detail-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, project.slug]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
      <main ref={pageRef} className="px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          {/* Back Navigation */}
          <div className="detail-reveal flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.13] pb-6">
            <button
              type="button"
              onClick={() => navigateWithTransition('/', { scrollToId: 'work' })}
              className="group inline-flex items-center gap-2.5 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#929292] transition-colors hover:text-[#F5F5F5]"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>BACK TO SELECTED WORK</span>
            </button>

            <div className="flex items-center gap-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
              <span>CASE STUDY {project.number}</span>
              {project.isPlaceholder && (
                <span className="border border-white/[0.14] px-2 py-0.5 text-[#929292]">
                  SAMPLE CASE STUDY
                </span>
              )}
            </div>
          </div>

          {/* Cinematic Project Intro */}
          <header className="detail-reveal mt-12 lg:mt-16">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#929292]">
              {project.industry}
            </p>
            <h1 className="mt-4 font-display text-[13vw] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F5F5] sm:text-[9.5vw] lg:text-[7vw]">
              {project.title}
            </h1>

            {/* Metadata Strip */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-white/[0.13] py-6 sm:grid-cols-4">
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  PRIMARY DISCIPLINE
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#F5F5F5]">{project.category}</p>
              </div>
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  ADDITIONAL SCOPE
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#D9D9D9]">
                  {project.secondaryCategories.join(' · ')}
                </p>
              </div>
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  YEAR
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#F5F5F5]">{project.year}</p>
              </div>
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  STATUS
                </p>
                <p className="mt-1.5 font-grotesk text-sm text-[#929292]">
                  {project.isPlaceholder ? 'Editable Concept' : 'Published'}
                </p>
              </div>
            </div>
          </header>

          {/* Interactive Live Preview / Cover Frame */}
          <div className="detail-reveal relative mt-12 border border-white/[0.13] bg-[#0D0D0D] p-3 sm:p-5">
            <FrameMarks size="lg" opacityClass="border-[#F5F5F5]/45" />
            {project.liveUrl ? (
              <LiveSitePreview
                url={project.liveUrl}
                title={project.title}
                fallbackImage={project.coverImage}
                fallbackAlt={project.coverAlt}
                showViewportToggle
                viewportHeightClass="min-h-0 flex-1"
                className="h-[440px] w-full sm:h-[580px] lg:h-[640px]"
              />
            ) : (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 hover:grayscale-0 hover:contrast-100"
                />
              </div>
            )}
          </div>

          {/* Overview & Objectives */}
          <section className="detail-reveal mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionIdentifier code="01" label="OVERVIEW" />
              <p className="mt-6 font-sans-body text-base leading-[1.8] text-[#D9D9D9] sm:text-lg">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <SectionIdentifier code="02" label="OBJECTIVES" />
              <ul className="mt-6 space-y-4">
                {project.objectives.map((objective, idx) => (
                  <li
                    key={objective}
                    className="flex items-start gap-4 border-b border-white/[0.1] pb-4"
                  >
                    <span className="font-mono-meta text-[11px] text-[#666666]">
                      0{idx + 1}
                    </span>
                    <span className="font-sans-body text-sm leading-relaxed text-[#929292]">
                      {objective}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Creative Approach & Technical Execution */}
          <section className="detail-reveal mt-20 grid grid-cols-1 gap-12 border-t border-white/[0.13] pt-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionIdentifier code="03" label="CREATIVE APPROACH" />
              <p className="mt-6 font-sans-body text-base leading-[1.8] text-[#929292]">
                {project.creativeApproach}
              </p>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <SectionIdentifier code="04" label="DESIGN &amp; ENGINEERING" />
              <div className="mt-6 grid grid-cols-1 gap-3">
                {project.technicalExecution.map((item) => (
                  <div
                    key={item}
                    className="border border-white/[0.12] bg-[#0D0D0D] px-4 py-3 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#D9D9D9]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Visual Gallery Showcase */}
          <section className="detail-reveal mt-24">
            <SectionIdentifier code="05" label="VISUAL ARCHIVE" rightMeta={`${project.gallery.length} PLATES`} />
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {project.gallery.map((plate) => (
                <figure
                  key={plate.caption}
                  className={`relative border border-white/[0.13] bg-[#0D0D0D] p-4 ${
                    plate.aspect === 'wide'
                      ? 'lg:col-span-8'
                      : plate.aspect === 'landscape'
                      ? 'lg:col-span-6'
                      : 'lg:col-span-4'
                  }`}
                >
                  <FrameMarks size="sm" opacityClass="border-[#F5F5F5]/40" />
                  <div
                    className={`overflow-hidden bg-[#050505] ${
                      plate.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 hover:grayscale-0 hover:contrast-100"
                    />
                  </div>
                  <figcaption className="mt-3 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#929292]">
                    {plate.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Project External Link or Commission CTA + Next Project */}
          <section className="detail-reveal mt-24 grid grid-cols-1 gap-8 border-t border-white/[0.13] pt-14 md:grid-cols-2">
            <div className="flex flex-col justify-between border border-white/[0.13] bg-[#0D0D0D] p-8">
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
                  PROJECT DESTINATION
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase text-[#F5F5F5] sm:text-4xl">
                  {project.liveUrl ? 'VISIT LIVE EXPERIENCE' : 'COMMISSION SOMETHING SIMILAR'}
                </h3>
              </div>

              <div className="mt-8">
                <MagneticWrapper strength={0.2}>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 border border-[#F5F5F5] px-6 py-3 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5] transition-colors hover:bg-[#F5F5F5] hover:text-[#050505]"
                    >
                      <span>OPEN LIVE SITE</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateWithTransition('/', { scrollToId: 'contact' })}
                      className="inline-flex items-center gap-3 border border-[#F5F5F5] px-6 py-3 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5] transition-colors hover:bg-[#F5F5F5] hover:text-[#050505]"
                    >
                      <span>START A CONVERSATION</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </MagneticWrapper>
              </div>
            </div>

            <button
              type="button"
              data-cursor="VIEW PROJECT ↗"
              onClick={() => navigateWithTransition(`/work/${nextProject.slug}`)}
              className="group relative flex flex-col justify-between border border-white/[0.13] bg-[#0D0D0D] p-8 text-left transition-colors hover:border-white/35"
            >
              <FrameMarks size="sm" opacityClass="border-[#F5F5F5]/40" />
              <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292]">
                <span>NEXT CASE STUDY</span>
                <span>{nextProject.number}</span>
              </div>

              <div className="mt-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                    {nextProject.category}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#F5F5F5] sm:text-5xl">
                    {nextProject.title}
                  </h3>
                </div>
                <ArrowRight className="h-6 w-6 shrink-0 text-[#929292] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#F5F5F5]" />
              </div>
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
