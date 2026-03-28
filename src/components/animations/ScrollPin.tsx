'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollPinProps {
  children: (progress: number) => ReactNode;
  pinSpacing?: boolean;
  distance?: number;
  className?: string;
}

export default function ScrollPin({
  children,
  pinSpacing = true,
  distance = 1,
  className = '',
}: ScrollPinProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Disable on mobile or prefers-reduced-motion
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isMobile || prefersReducedMotion) return;

    const scrollDistance = window.innerHeight * distance;

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: `+=${scrollDistance}`,
      pin: true,
      pinType: 'transform',
      pinSpacing,
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
      },
    });

    return () => {
      st.kill();
    };
  }, [pinSpacing, distance]);

  return (
    <div ref={containerRef} className={className}>
      {children(progress)}
    </div>
  );
}
