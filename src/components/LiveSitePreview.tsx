import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Lock, Maximize2, Monitor, Smartphone, Unlock } from 'lucide-react';
import { useIsTouchDevice } from '../hooks/useMediaQuery';
import { useLenis } from '../hooks/useLenis';

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackImage: string;
  fallbackAlt: string;
  onOpenCaseStudy?: () => void;
  showViewportToggle?: boolean;
  viewportHeightClass?: string;
  className?: string;
}

/**
 * Interactive scaled live website preview.
 * Uses an absolutely positioned scaled iframe wrapper so internal iframe sizing
 * never alters parent layout height, and pauses outer Lenis scroll while hovered
 * in live-scroll mode so the embedded site scrolls cleanly in place.
 */
export function LiveSitePreview({
  url,
  title,
  fallbackImage,
  fallbackAlt,
  onOpenCaseStudy,
  showViewportToggle = false,
  viewportHeightClass = 'min-h-0 flex-1',
  className = '',
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 1024, height: 420 });
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [scrollLocked, setScrollLocked] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const isTouch = useIsTouchDevice();
  const { stop, start } = useLenis();
  const isScrollableNow = isTouch ? touchActive : !scrollLocked;
  const isScrollableRef = useRef(isScrollableNow);
  isScrollableRef.current = isScrollableNow;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIframeLoaded(false);
  }, [url]);

  // Synchronously block parent wheel/Lenis whenever pointer coordinates fall inside this preview frame
  useEffect(() => {
    if (isTouch) return;

    const handleWindowWheel = (e: WheelEvent) => {
      const el = containerRef.current;
      if (!el || !isScrollableRef.current) return;
      const rect = el.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        stop();
        e.preventDefault();
        e.stopPropagation();
      } else {
        start();
      }
    };

    window.addEventListener('wheel', handleWindowWheel, { passive: false, capture: true });
    return () => {
      window.removeEventListener('wheel', handleWindowWheel, { capture: true });
      start();
    };
  }, [isTouch, start, stop]);

  const targetWidth = viewportMode === 'mobile' ? 390 : 1440;
  const scale =
    viewportMode === 'mobile'
      ? Math.min(1, containerSize.width / 420)
      : Math.max(0.18, containerSize.width / targetWidth);

  const iframeHeight = Math.max(320, Math.ceil(containerSize.height / scale));
  const cleanHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className={`flex flex-col overflow-hidden border border-white/[0.13] bg-[#050505] ${className}`}>
      {/* Minimal Browser Chrome Toolbar */}
      <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.1] bg-[#0A0A0A] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              iframeLoaded ? 'bg-[#F5F5F5]' : 'animate-pulse bg-[#666666]'
            }`}
            aria-hidden="true"
          />
          <span className="truncate font-mono-meta text-[10px] tracking-[0.14em] text-[#929292]">
            {cleanHost}
          </span>
          <span className="hidden border border-white/[0.12] px-1.5 py-0.5 font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#D9D9D9] sm:inline-block">
            {isScrollableNow ? 'LIVE SCROLL ↕' : 'PAGE SCROLL'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {showViewportToggle && (
            <div className="mr-1 flex items-center border border-white/[0.12]">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                aria-label="Desktop viewport preview"
                className={`p-1.5 transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-[#F5F5F5] text-[#050505]'
                    : 'text-[#666666] hover:text-[#F5F5F5]'
                }`}
              >
                <Monitor className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                aria-label="Mobile viewport preview"
                className={`p-1.5 transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-[#F5F5F5] text-[#050505]'
                    : 'text-[#666666] hover:text-[#F5F5F5]'
                }`}
              >
                <Smartphone className="h-3 w-3" />
              </button>
            </div>
          )}

          {!isTouch && (
            <button
              type="button"
              onClick={() => setScrollLocked((prev) => !prev)}
              title={scrollLocked ? 'Enable scrolling inside preview' : 'Lock preview to scroll page'}
              className="inline-flex items-center gap-1 border border-white/[0.12] px-2 py-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#929292] transition-colors hover:border-white/35 hover:text-[#F5F5F5]"
            >
              {scrollLocked ? <Lock className="h-2.5 w-2.5" /> : <Unlock className="h-2.5 w-2.5" />}
              <span className="hidden sm:inline">{scrollLocked ? 'UNLOCK' : 'LOCK'}</span>
            </button>
          )}

          {isTouch && touchActive && (
            <button
              type="button"
              onClick={() => setTouchActive(false)}
              className="border border-[#F5F5F5] bg-[#F5F5F5] px-2 py-0.5 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#050505]"
            >
              DONE
            </button>
          )}

          {onOpenCaseStudy && (
            <button
              type="button"
              onClick={() => {
                start();
                onOpenCaseStudy();
              }}
              aria-label={`Inspect ${title} case study`}
              className="inline-flex items-center gap-1 border border-white/[0.12] px-2 py-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#D9D9D9] transition-colors hover:border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#050505]"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              <span className="hidden sm:inline">EXPAND</span>
            </button>
          )}

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${title} in new tab`}
            className="inline-flex items-center gap-1 border border-white/[0.12] px-2 py-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#929292] transition-colors hover:border-white/35 hover:text-[#F5F5F5]"
          >
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>

      {/* Bounded Live Scrollable Viewport (iframe sits in absolute layer to prevent layout expansion) */}
      <div
        ref={containerRef}
        onPointerEnter={() => {
          if (!isTouch && isScrollableRef.current) stop();
        }}
        onMouseEnter={() => {
          if (!isTouch && isScrollableRef.current) stop();
        }}
        onMouseLeave={() => {
          if (!isTouch) start();
        }}
        data-lenis-prevent={isScrollableNow ? '' : undefined}
        data-lenis-prevent-wheel={isScrollableNow ? '' : undefined}
        data-lenis-prevent-touch={isScrollableNow ? '' : undefined}
        className={`relative w-full overflow-hidden overscroll-contain bg-[#050505] ${viewportHeightClass}`}
      >
        {/* Instant Fallback Visual while iframe loads */}
        <img
          src={fallbackImage}
          alt={fallbackAlt}
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
            iframeLoaded ? 'opacity-0' : 'opacity-85'
          }`}
        />

        {/* Absolutely Bounded Scaled Embedded Website */}
        <div
          className={`absolute inset-0 overflow-hidden ${
            viewportMode === 'mobile' ? 'flex justify-center bg-[#080808]' : ''
          }`}
        >
          <div
            style={
              viewportMode === 'mobile'
                ? {
                    width: `${Math.round(targetWidth * scale)}px`,
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                  }
                : { width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }
            }
            className={viewportMode === 'mobile' ? 'border-x border-white/[0.15]' : ''}
          >
            <iframe
              src={url}
              title={`${title} live website preview`}
              onLoad={() => setIframeLoaded(true)}
              loading="lazy"
              style={{
                width: `${targetWidth}px`,
                height: `${iframeHeight}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              className={`absolute left-0 top-0 border-0 bg-white transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              } ${isScrollableNow ? 'pointer-events-auto' : 'pointer-events-none'}`}
            />
          </div>
        </div>

        {/* Touch Activation Shield (only on touch devices when inactive) */}
        {isTouch && !touchActive && (
          <button
            type="button"
            onClick={() => setTouchActive(true)}
            className="absolute inset-0 z-10 flex items-end justify-start bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent p-3 text-left"
          >
            <span className="border border-white/25 bg-[#050505]/90 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#F5F5F5]">
              TAP TO SCROLL LIVE SITE ↕
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
