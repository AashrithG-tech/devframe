import { ArrowUpRight } from 'lucide-react';
import type { ProjectEntry } from '../data/projects';
import { usePageTransition } from './PageTransition';
import { FrameMarks } from './FramePrimitives';
import { LiveSitePreview } from './LiveSitePreview';

interface ProjectCardProps {
  project: ProjectEntry;
  variant?: 'horizontal' | 'stacked';
}

export function ProjectCard({ project, variant = 'horizontal' }: ProjectCardProps) {
  const { navigateWithTransition } = usePageTransition();

  const handleOpenProject = () => {
    navigateWithTransition(`/work/${project.slug}`);
  };

  return (
    <article
      className={`group relative flex flex-col justify-between border border-white/[0.13] bg-[#0D0D0D] transition-colors duration-500 hover:border-white/30 ${
        variant === 'horizontal'
          ? 'h-[74vh] min-h-[520px] max-h-[720px] w-[84vw] max-w-[1160px] shrink-0 p-5 sm:p-7 lg:p-9'
          : 'w-full p-5 sm:p-7'
      }`}
    >
      <FrameMarks size="md" opacityClass="border-[#F5F5F5]/35 transition-colors duration-500 group-hover:border-[#F5F5F5]/75" />

      {/* Top Metadata Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] pb-3.5">
        <div className="flex items-center gap-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:text-[11px]">
          <span className="text-[#F5F5F5]">{project.number}</span>
          <span className="text-[#666666]">—</span>
          <span>{project.category}</span>
        </div>

        <div className="flex items-center gap-3 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          {project.isPlaceholder && (
            <span className="border border-white/[0.14] px-2 py-0.5 text-[9px] text-[#929292]">
              SAMPLE CASE STUDY
            </span>
          )}
          <span>{project.year}</span>
        </div>
      </div>

      {/* Interactive Scrollable Live Website Preview */}
      {project.liveUrl ? (
        <LiveSitePreview
          url={project.liveUrl}
          title={project.title}
          fallbackImage={project.coverImage}
          fallbackAlt={project.coverAlt}
          onOpenCaseStudy={handleOpenProject}
          viewportHeightClass={
            variant === 'horizontal' ? 'min-h-0 flex-1' : 'h-[260px] sm:h-[320px]'
          }
          className={`relative z-10 my-4 w-full ${
            variant === 'horizontal' ? 'min-h-0 flex-1' : ''
          }`}
        />
      ) : (
        <button
          type="button"
          onClick={handleOpenProject}
          data-cursor="VIEW PROJECT ↗"
          aria-label={`View case study for ${project.title}`}
          className={`relative my-4 block w-full overflow-hidden border border-white/[0.1] bg-[#050505] text-left focus-visible:outline-none ${
            variant === 'horizontal' ? 'flex-1' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.coverImage}
            alt={project.coverAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:contrast-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/15 to-transparent" />
        </button>
      )}

      {/* Bottom Title & Description */}
      <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
            {project.industry}
          </p>
          <h3 className="mt-1.5 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            <button
              type="button"
              onClick={handleOpenProject}
              data-cursor="VIEW PROJECT ↗"
              className="text-left transition-colors hover:text-[#D9D9D9]"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-2 line-clamp-2 font-sans-body text-xs leading-relaxed text-[#929292] sm:text-sm">
            {project.shortDescription}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenProject}
          data-cursor="VIEW PROJECT ↗"
          className="inline-flex shrink-0 items-center gap-2 border-b border-white/25 pb-1 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5] transition-colors hover:border-[#F5F5F5]"
        >
          <span>OPEN CASE STUDY</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
