import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks, SectionIdentifier } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = [
  { text: 'GOOD', startOutline: false },
  { text: 'IDEAS', startOutline: true },
  { text: 'DESERVE', startOutline: false },
  { text: 'GREAT', startOutline: true },
  { text: 'EXECUTION.', startOutline: false },
];

const PILLARS = [
  { index: '01', title: 'CONCEPT', note: 'Clarity of intent before form.' },
  { index: '02', title: 'CRAFT', note: 'Typographic and structural discipline.' },
  { index: '03', title: 'INTERACTION', note: 'Purposeful motion at every touchpoint.' },
];

export function Philosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const supportRef = useRef<HTMLDivElement | null>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) {
      wordRefs.current.forEach((w) => w?.classList.add('is-filled'));
      return;
    }

    const ctx = gsap.context(() => {
      const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
      const pillars = pillarRefs.current.filter(Boolean);

      gsap.set(words, { y: 28, opacity: 0 });
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(supportRef.current, { y: 26, opacity: 0 });
      gsap.set(pillars, { y: 18, opacity: 0 });

      // Subtle depth emergence as Hero O-portal opens into Philosophy
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { scale: 0.94 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'top top',
              scrub: true,
            },
          }
        );
      }

      // Staggered entrance reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });

      tl.to(words, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      })
        .to(
          dividerRef.current,
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          '-=0.45'
        )
        .to(
          supportRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .to(
          pillars,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.45'
        );

      // Progressive outline-to-solid fill linked to scroll position
      ScrollTrigger.create({
        trigger: section,
        start: 'top 55%',
        end: 'bottom 60%',
        onUpdate: (self) => {
          const progress = self.progress;
          words.forEach((word, index) => {
            const threshold = index / words.length;
            if (progress >= threshold * 0.75) {
              word.classList.add('is-filled');
            } else if (word.dataset.startOutline === 'true') {
              word.classList.remove('is-filled');
            }
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative z-10 border-t border-white/[0.13] bg-[#050505] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div ref={innerRef} className="mx-auto max-w-[1600px] will-change-transform">
        <SectionIdentifier
          code="01"
          label="THE PHILOSOPHY"
          rightMeta="PURPOSE &amp; PRECISION"
        />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left: Oversized Editorial Statement */}
          <div className="lg:col-span-7">
            <h2
              id="philosophy-heading"
              className="font-display text-[13vw] font-bold uppercase leading-[0.88] tracking-[-0.02em] sm:text-[9.5vw] lg:text-[6.6vw] xl:text-[5.8rem]"
            >
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={word.text}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  data-start-outline={word.startOutline ? 'true' : 'false'}
                  className={`mr-[0.22em] inline-block will-change-transform ${
                    word.startOutline ? 'word-outline-fill' : 'text-[#F5F5F5]'
                  }`}
                >
                  {word.text}
                </span>
              ))}
            </h2>
          </div>

          {/* Right: Asymmetrical Supporting Copy & Frame Pillars */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-6">
            <div>
              <div
                ref={dividerRef}
                className="mb-8 h-[1px] w-full bg-white/[0.18]"
                aria-hidden="true"
              />

              <div ref={supportRef} className="space-y-6">
                <p className="font-sans-body text-base leading-[1.75] text-[#D9D9D9] sm:text-lg">
                  We believe the best digital experiences come from the intersection of creativity,
                  technology and thoughtful execution. At LOREM IPSUM, every detail matters — from the
                  first concept to the final interaction.
                </p>
                <p className="font-sans-body text-sm leading-[1.75] text-[#929292]">
                  We reject template thinking and ornamental noise. Every frame, line height, and
                  motion curve is composed with architectural intent so your brand speaks with calm
                  authority.
                </p>
              </div>
            </div>

            {/* Numbered Editorial Markers */}
            <div className="relative mt-12 grid grid-cols-1 gap-4 border border-white/[0.13] bg-[#0D0D0D] p-5 sm:grid-cols-3">
              <FrameMarks size="sm" opacityClass="border-[#F5F5F5]/35" />
              {PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  ref={(el) => {
                    pillarRefs.current[idx] = el;
                  }}
                  className="border-white/[0.08] sm:border-l sm:pl-4 first:sm:border-l-0 first:sm:pl-0"
                >
                  <span className="font-mono-meta text-[10px] tracking-[0.22em] text-[#666666]">
                    {pillar.index} /
                  </span>
                  <p className="mt-1 font-grotesk text-xs font-medium tracking-[0.16em] text-[#F5F5F5]">
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 font-sans-body text-xs leading-relaxed text-[#929292]">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
