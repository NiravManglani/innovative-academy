'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface MouseParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export default function MouseParallax({
  children,
  speed = 0.02,
  className = '',
}: MouseParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Disable on touch devices
    const isTouch =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const xTo = gsap.quickTo(container, 'x', {
      duration: 0.6,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(container, 'y', {
      duration: 0.6,
      ease: 'power3.out',
    });

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const deltaX = (e.clientX - centerX) * speed;
      const deltaY = (e.clientY - centerY) * speed;
      xTo(deltaX);
      yTo(deltaY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.set(container, { x: 0, y: 0 });
    };
  }, [speed]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
