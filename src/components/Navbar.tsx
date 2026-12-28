import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND } from '../config/brand';
import { useLenis } from '../hooks/useLenis';
import { usePageTransition } from './PageTransition';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { scrollTo, stop, start } = useLenis();
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      stop();
      document.body.style.overflow = 'hidden';
    } else {
      start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen, start, stop]);

  const handleNavClick = (sectionId: string) => {
    setIsMobileOpen(false);
    if (location.pathname !== '/') {
      navigateWithTransition('/', { scrollToId: sectionId });
      return;
    }
    scrollTo(`#${sectionId}`, { offset: -20 });
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileOpen(false);
    if (location.pathname !== '/') {
      navigateWithTransition('/');
      return;
    }
    scrollTo(0);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-white/[0.13] bg-[#050505]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Left: Brand Wordmark + Descriptor */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="group flex items-baseline gap-3.5 focus-visible:outline-none"
            aria-label="LOREM IPSUM Home"
          >
            <span className="relative flex items-center font-grotesk text-sm font-semibold tracking-[0.26em] text-[#F5F5F5] sm:text-base">
              <span
                className="mr-2 inline-block h-2.5 w-2.5 border border-[#F5F5F5]/60 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              {BRAND.name}
            </span>
            <span className="hidden font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#929292] md:inline-block">
              {BRAND.descriptor}
            </span>
          </a>

          {/* Right: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex lg:gap-11">
            {BRAND.navigation.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="group relative py-1 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#929292] transition-colors duration-300 hover:text-[#F5F5F5]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-[#F5F5F5] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100"
                />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex items-center gap-3 py-2 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5] md:hidden"
          >
            <span>{isMobileOpen ? 'CLOSE' : 'MENU'}</span>
            <span className="relative flex h-4 w-5 flex-col justify-center gap-1.5" aria-hidden="true">
              <span
                className={`h-[1px] w-full bg-[#F5F5F5] transition-transform duration-300 ${
                  isMobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[1px] w-full bg-[#F5F5F5] transition-transform duration-300 ${
                  isMobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
