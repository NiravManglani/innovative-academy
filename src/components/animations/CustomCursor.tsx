'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';

// --- Cursor Context ---

interface CursorContextValue {
  setCursorStyle: (style: string | null) => void;
}

const CursorContext = createContext<CursorContextValue>({
  setCursorStyle: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [style, setStyle] = useState<string | null>(null);

  return (
    <CursorContext.Provider value={{ setCursorStyle: setStyle }}>
      {children}
      <CursorDot externalStyle={style} />
    </CursorContext.Provider>
  );
}

// --- Cursor Dot Component ---

interface CursorDotProps {
  externalStyle?: string | null;
}

function CursorDot({ externalStyle }: CursorDotProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<string>('default');
  const [isDarkSection, setIsDarkSection] = useState(true);
  const xTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const yTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    const isTouch =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);

    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    // GSAP quickTo for smooth cursor following
    xTo.current = gsap.quickTo(dot, 'left', {
      duration: 0.15,
      ease: 'power3.out',
    });
    yTo.current = gsap.quickTo(dot, 'top', {
      duration: 0.15,
      ease: 'power3.out',
    });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xTo.current?.(e.clientX);
      yTo.current?.(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check data-cursor attributes on element or ancestors
      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        const style = cursorEl.getAttribute('data-cursor');
        if (style) {
          setCursorState(style);
          return;
        }
      }

      // Check for interactive elements
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('cursor-pointer')
      ) {
        setCursorState('interactive');
        return;
      }

      setCursorState('default');
    };

    const handleMouseOut = () => {
      setCursorState('default');
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // IntersectionObserver to detect section theme
    const setupSectionObserver = () => {
      const sections = document.querySelectorAll('[data-theme]');
      if (sections.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          // Find the most visible section
          let maxRatio = 0;
          let topSection: Element | null = null;
          entries.forEach((entry) => {
            if (entry.intersectionRatio > maxRatio) {
              maxRatio = entry.intersectionRatio;
              topSection = entry.target;
            }
          });
          if (topSection) {
            const theme = (topSection as HTMLElement).getAttribute('data-theme');
            setIsDarkSection(theme === 'dark');
          }
        },
        {
          threshold: [0, 0.25, 0.5, 0.75, 1],
        }
      );

      sections.forEach((s) => observer.observe(s));
      return () => observer.disconnect();
    };

    // Delay observer setup to ensure sections are rendered
    const timeoutId = setTimeout(setupSectionObserver, 500);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Hide default cursor
    document.body.style.cursor = 'none';
    const style = document.createElement('style');
    style.id = 'custom-cursor-style';
    style.textContent = '*, *::before, *::after { cursor: none !important; }';
    document.head.appendChild(style);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.style.cursor = '';
      const styleEl = document.getElementById('custom-cursor-style');
      if (styleEl) styleEl.remove();
    };
  }, [isVisible]);

  // Handle external style from context
  useEffect(() => {
    if (externalStyle) {
      setCursorState(externalStyle);
    }
  }, [externalStyle]);

  if (isTouchDevice) return null;

  // Determine cursor appearance
  const activeState = cursorState;
  const showLabel = activeState === 'view' || activeState === 'explore';
  const showDrag = activeState === 'drag';
  const isInteractive = activeState === 'interactive';

  const dotSize = isInteractive ? 40 : showLabel || showDrag ? 60 : 10;
  const dotColor = isDarkSection ? '#0891B2' : '#1A1A2E';
  const labelText = activeState === 'view' ? 'View' : activeState === 'explore' ? 'Explore' : '';

  return (
    <div
      ref={dotRef}
      className="fixed pointer-events-none z-[9999]"
      style={{
        top: -100,
        left: -100,
        transform: 'translate(-50%, -50%)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.2s',
      }}
    >
      <div
        className="rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor:
            isInteractive
              ? 'rgba(255,255,255,0.9)'
              : showLabel || showDrag
              ? 'rgba(8,145,178,0.15)'
              : dotColor,
          mixBlendMode: isInteractive ? 'difference' : undefined,
          border:
            showLabel || showDrag
              ? '1px solid rgba(8,145,178,0.4)'
              : 'none',
          backdropFilter:
            showLabel || showDrag ? 'blur(4px)' : undefined,
        }}
      >
        {showLabel && (
          <span
            ref={labelRef}
            className="text-[11px] font-medium tracking-wider uppercase select-none"
            style={{ color: '#0891B2' }}
          >
            {labelText}
          </span>
        )}
        {showDrag && (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0891B2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 9l-3 3 3 3" />
            <path d="M9 5l3-3 3 3" />
            <path d="M15 19l-3 3-3-3" />
            <path d="M19 9l3 3-3 3" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="12" y1="2" x2="12" y2="22" />
          </svg>
        )}
      </div>
    </div>
  );
}

// Default export for standalone usage (without context provider)
export default function CustomCursor() {
  return <CursorDot />;
}
