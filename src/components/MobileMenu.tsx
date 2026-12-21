import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { FrameMarks } from './FramePrimitives';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export function MobileMenu({ isOpen, onClose, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#050505] px-6 pb-8 pt-24 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        isOpen
          ? 'pointer-events-auto visible opacity-100'
          : 'pointer-events-none invisible opacity-0'
      }`}
    >
      <div className="relative border-t border-white/[0.13] pt-6">
        <p className="mb-6 font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#666666]">
          00 / DIRECTORY
        </p>
        <nav className="flex flex-col">
          {BRAND.navigation.map((item, idx) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => onNavigate(item.sectionId)}
              style={{ transitionDelay: isOpen ? `${idx * 55}ms` : '0ms' }}
              className={`group flex items-baseline justify-between border-b border-white/[0.13] py-5 text-left transition-all duration-500 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-meta text-[11px] text-[#666666]">
                  0{idx + 1}
                </span>
                <span className="font-display text-4xl font-semibold uppercase tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#929292]">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#929292] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F5]" />
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom Studio Metadata */}
      <div className="relative border border-white/[0.13] bg-[#0D0D0D] p-5">
        <FrameMarks size="sm" opacityClass="border-[#F5F5F5]/30" />
        <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#929292]">
          {BRAND.location}
        </p>
        <a
          href={`mailto:${BRAND.email}`}
          className="mt-2 inline-block font-grotesk text-sm text-[#F5F5F5] underline decoration-white/25 underline-offset-4"
        >
          {BRAND.email}
        </a>
        <div className="mt-4 flex flex-wrap gap-4 border-t border-white/[0.1] pt-3">
          {BRAND.socials.map((social) => (
            <button
              key={social.label}
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#666666] hover:text-[#F5F5F5]"
            >
              {social.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
