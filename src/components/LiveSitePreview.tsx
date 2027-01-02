import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Lock, Maximize2, Monitor, Smartphone, Unlock } from 'lucide-react';
import { useIsTouchDevice } from '../hooks/useMediaQuery';

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackImage: string;
  fallbackAlt: string;
  onOpenCaseStudy?: () => void;
  showViewportToggle?: boolean;
  className?: string;
}

/**
 * Interactive scaled live website preview.
 * Desktop fine pointers can scroll directly inside the embedded site;
 * touch devices tap to engage scrolling so page swipe is never trapped.
 */
export function LiveSitePreview({
  url,
  title,
  fallbackImage,
  fallbackAlt,
  onOpenCaseStudy,
  showViewportToggle = false,
  className = '',
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 1024, height: 420 });
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [scrollLocked, setScrollLocked] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const isTouch = useIsTouchDevice();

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

  const targetWidth = viewportMode === 'mobile' ? 390 : 1440;
  const scale =
    viewportMode === 'mobile'
      ? Math.min(1, containerSize.width / 420)
      : Math.max(0.18, containerSize.width / targetWidth);

  const iframeHeight = Math.max(320, Math.ceil(containerSize.height / scale));
  const isScrollableNow = isTouch ? touchActive : !scrollLocked;

  const cleanHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className={`flex flex-col border border-white/[0.13] bg-[#050505] ${className}`}>
      {/* Minimal Browser Chrome Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.1] bg-[#0A0A0A] px-3 py-2">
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
              onClick={onOpenCaseStudy}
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

      {/* Live Scrollable Viewport */}
      <div
        ref={containerRef}
        data-lenis-prevent={isScrollableNow ? '' : undefined}
        data-lenis-prevent-wheel={isScrollableNow ? '' : undefined}
        data-lenis-prevent-touch={isScrollableNow ? '' : undefined}
        className="relative flex-1 overflow-hidden bg-[#050505]"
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

        {/* Scaled Embedded Live Website */}
        <div
          className={`relative h-full w-full ${
            viewportMode === 'mobile' ? 'flex justify-center bg-[#080808]' : ''
          }`}
        >
          <div
            style={
              viewportMode === 'mobile'
                ? {
                    width: `${Math.round(targetWidth * scale)}px`,
                    height: '100%',
                    overflow: 'hidden',
                  }
                : { width: '100%', height: '100%', overflow: 'hidden' }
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
              className={`border-0 bg-white transition-opacity duration-500 ${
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
