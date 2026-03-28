'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const dotsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hide on mobile
    const mq = window.matchMedia('(max-width: 767px)');
    if (mq.matches) return;

    const bar = barRef.current;
    if (!bar) return;

    // Animate bar height based on scroll progress
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        gsap.set(bar, { scaleY: self.progress, transformOrigin: 'top' });
      },
    });

    // Find all sections and create dot markers
    const sections = document.querySelectorAll('section[id]');
    const dotsContainer = dotsContainerRef.current;
    if (dotsContainer && sections.length > 0) {
      // Clear existing dots
      dotsContainer.innerHTML = '';
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const pct = docHeight > 0 ? (sectionTop / docHeight) * 100 : 0;
        const dot = document.createElement('div');
        dot.className = 'scroll-progress-dot';
        dot.style.cssText = `
          position: absolute;
          left: 50%;
          top: ${pct}%;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #0891B2;
          transform: translate(-50%, -50%);
          opacity: 0.5;
          transition: opacity 0.3s;
        `;
        dotsContainer.appendChild(dot);
      });
    }

    // Handle resize to hide on mobile
    const handleResize = () => {
      if (window.innerWidth < 768) {
        gsap.set(bar, { scaleY: 0 });
      }
    };

    const resizeListener = mq.addEventListener
      ? (mq.addEventListener('change', handleResize), () => mq.removeEventListener('change', handleResize))
      : undefined;

    return () => {
      st.kill();
      if (resizeListener) resizeListener();
    };
  }, []);

  return (
    <div
      className="fixed left-0 top-0 h-full z-40 hidden md:block"
      style={{ width: '3px' }}
      aria-hidden="true"
    >
      {/* Track */}
      <div className="absolute inset-0 bg-white/5" />
      {/* Progress bar */}
      <div
        ref={barRef}
        className="absolute top-0 left-0 w-full h-full origin-top"
        style={{
          backgroundColor: '#0891B2',
          transform: 'scaleY(0)',
        }}
      />
      {/* Dot markers container */}
      <div
        ref={dotsContainerRef}
        className="absolute inset-0"
      />
    </div>
  );
}
