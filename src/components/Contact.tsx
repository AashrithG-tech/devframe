import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { FrameMarks, MagneticWrapper, SectionIdentifier } from './FramePrimitives';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [showBriefForm, setShowBriefForm] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [projectScope, setProjectScope] = useState('Website Design & Development');
  const [projectNotes, setProjectNotes] = useState('');
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current!.children, {
        yPercent: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${BRAND.email}`;
    }
  };

  const handleLaunchMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry — ${projectScope}`);
    const body = encodeURIComponent(
      `Name / Brand: ${senderName || '[Your Name]'}\nArea of Interest: ${projectScope}\n\nProject Overview:\n${
        projectNotes || '[Share your timeline, goals, or vision]'
      }`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.13] bg-[#050505] px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-48"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionIdentifier
          code="06"
          label="LET'S CONNECT"
          rightMeta="NEW COMMISSIONS &amp; COLLABORATIONS"
        />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-12 lg:items-end">
          {/* Monumental Closing Headline */}
          <div className="lg:col-span-8">
            <h2
              id="contact-heading"
              ref={headlineRef}
              className="font-display text-[14vw] font-bold uppercase leading-[0.86] tracking-[-0.025em] sm:text-[10vw] lg:text-[7.2vw] xl:text-[6.6rem]"
            >
              <span className="block text-[#F5F5F5]">LET&apos;S CREATE</span>
              <span className="text-outline block">SOMETHING</span>
              <span className="block text-[#F5F5F5]">EXTRAORDINARY.</span>
            </h2>

            <p className="mt-8 max-w-xl font-sans-body text-base leading-relaxed text-[#929292] sm:text-lg">
              Have an idea worth bringing to life? Let&apos;s start a conversation.
            </p>
          </div>

          {/* Oversized Magnetic CTA */}
          <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
            <MagneticWrapper strength={0.26}>
              <button
                type="button"
                onClick={() => setShowBriefForm((prev) => !prev)}
                className="group relative inline-flex h-44 w-44 flex-col items-center justify-center overflow-hidden rounded-full border border-white/30 bg-[#0D0D0D] text-center transition-colors duration-500 hover:border-[#F5F5F5] sm:h-52 sm:w-52"
              >
                {/* Expanding Circular Hover Fill */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 scale-0 rounded-full bg-[#F5F5F5] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />

                <span className="relative z-10 flex flex-col items-center gap-2 px-4 transition-colors duration-300 group-hover:text-[#050505]">
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <span className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.2em]">
                    {showBriefForm ? 'CLOSE BRIEF' : 'START A PROJECT'}
                  </span>
                </span>
              </button>
            </MagneticWrapper>
          </div>
        </div>

        {/* Expandable Project Brief Composer */}
        {showBriefForm && (
          <form
            onSubmit={handleLaunchMailto}
            className="relative mt-14 border border-white/[0.16] bg-[#0D0D0D] p-6 sm:p-10"
          >
            <FrameMarks size="md" opacityClass="border-[#F5F5F5]/45" />
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] pb-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]">
                PROJECT INQUIRY BRIEF
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                OPENS YOUR MAIL CLIENT TO {BRAND.email}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  YOUR NAME OR BRAND
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name or studio"
                  className="mt-2 w-full border border-white/[0.15] bg-[#050505] px-4 py-3 font-sans-body text-sm text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#F5F5F5] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  PRIMARY CAPABILITY
                </span>
                <select
                  value={projectScope}
                  onChange={(e) => setProjectScope(e.target.value)}
                  className="mt-2 w-full border border-white/[0.15] bg-[#050505] px-4 py-3 font-sans-body text-sm text-[#F5F5F5] focus:border-[#F5F5F5] focus:outline-none"
                >
                  <option value="Website Design & Development">Website Design &amp; Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Branding & Visual Identity">Branding &amp; Visual Identity</option>
                  <option value="Digital Experiences">Digital Experiences</option>
                  <option value="Digital Marketing & Creative">Digital Marketing &amp; Creative</option>
                </select>
              </label>
            </div>

            <label className="mt-6 block">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                PROJECT OVERVIEW &amp; GOALS
              </span>
              <textarea
                rows={4}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder="Tell us about what you are building, key objectives, and target timeline..."
                className="mt-2 w-full border border-white/[0.15] bg-[#050505] px-4 py-3 font-sans-body text-sm text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#F5F5F5] focus:outline-none"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-3 border border-[#F5F5F5] bg-[#F5F5F5] px-7 py-3.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.2em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F5F5F5]"
              >
                <Mail className="h-4 w-4" />
                <span>COMPOSE EMAIL BRIEF ↗</span>
              </button>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                OR REACH US DIRECTLY BELOW
              </span>
            </div>
          </form>
        )}

        {/* Direct Email Reveal & Configurable Social Channels */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-white/[0.13] pt-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
              DIRECT STUDIO EMAIL {BRAND.emailIsPlaceholder ? '(CONFIGURABLE IN BRAND.TS)' : ''}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="group inline-flex items-center gap-2 font-grotesk text-2xl font-medium tracking-tight text-[#F5F5F5] transition-colors hover:text-[#D9D9D9] sm:text-3xl"
              >
                <span className="border-b border-white/25 pb-0.5 transition-colors group-hover:border-[#F5F5F5]">
                  {BRAND.email}
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#929292] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F5]" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy studio email address"
                className="inline-flex items-center gap-2 border border-white/[0.15] px-3 py-1.5 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#929292] transition-colors hover:border-[#F5F5F5] hover:text-[#F5F5F5]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#F5F5F5]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-6">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#666666]">
              SOCIAL CHANNELS (CONFIGURABLE IN BRAND.TS)
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BRAND.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => {
                    if (social.href === '#contact') e.preventDefault();
                  }}
                  className="group flex items-center justify-between border border-white/[0.13] bg-[#0D0D0D] px-4 py-3 transition-colors hover:border-white/35"
                >
                  <div>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]">
                      {social.label}
                    </p>
                    <p className="mt-0.5 font-sans-body text-xs text-[#929292]">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#666666] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F5]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
