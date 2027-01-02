import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { usePageTransition } from './PageTransition';
import { FrameMarks, MagneticWrapper } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const frameBoxRef = useRef<HTMLSpanElement | null>(null);
  const location = useLocation();
  const { scrollTo } = useLenis();
  const { navigateWithTransition } = usePageTransition();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const footer = footerRef.current;
    const frameBox = frameBoxRef.current;
    if (!footer || !frameBox || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameBox,
        { scale: 0.9, opacity: 0.35 },
        {
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleNav = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigateWithTransition('/', { scrollToId: sectionId });
      return;
    }
    scrollTo(`#${sectionId}`, { offset: -20 });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/[0.13] bg-[#050505] px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Top Metadata Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.13] pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-grotesk text-sm font-semibold tracking-[0.26em] text-[#F5F5F5]">
              {BRAND.name}
            </p>
            <p className="mt-3 max-w-sm font-sans-body text-sm leading-relaxed text-[#929292]">
              An independent digital and creative studio building distinctive brand flagships,
              design systems, and interactive web experiences.
            </p>
            <p className="mt-4 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
              {BRAND.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5">
              {BRAND.navigation.map((item) => (
                <li key={item.sectionId}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.sectionId)}
                    className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#929292] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end">
            <div className="md:text-right">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
                ENQUIRIES
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-3 inline-block font-grotesk text-sm text-[#F5F5F5] underline decoration-white/25 underline-offset-4 hover:decoration-[#F5F5F5]"
              >
                {BRAND.email}
              </a>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone.number}
                    href={phone.href}
                    className="font-mono-meta text-[11px] tracking-[0.14em] text-[#929292] transition-colors hover:text-[#F5F5F5]"
                  >
                    {phone.number}
                  </a>
                ))}
              </div>
            </div>

            <MagneticWrapper strength={0.25}>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                aria-label="Back to top"
                className="group inline-flex items-center gap-2.5 border border-white/[0.18] px-4 py-2.5 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292] transition-colors hover:border-[#F5F5F5] hover:text-[#F5F5F5]"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </MagneticWrapper>
          </div>
        </div>

        {/* Monumental LOREM IPSUM Wordmark with Animated Frame around IPSUM */}
        <div className="my-12 flex items-center justify-center py-4 sm:my-16">
          <div
            aria-label="LOREM IPSUM"
            className="flex select-none items-center font-display text-[13.5vw] font-bold uppercase leading-[0.82] tracking-[-0.02em] sm:text-[12.5vw] lg:text-[11.5vw]"
          >
            <span className="mr-3 text-[#F5F5F5] sm:mr-5">LOREM</span>
            <span className="relative inline-block px-2 sm:px-4">
              <span
                ref={frameBoxRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 border border-white/35"
              >
                <FrameMarks size="md" opacityClass="border-[#F5F5F5]" />
              </span>
              <span className="text-outline-heavy relative z-10">IPSUM</span>
            </span>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-6 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          <span>© {BRAND.year} {BRAND.name}. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED &amp; ENGINEERED WITH INTENT.</span>
        </div>
      </div>
    </footer>
  );
}
