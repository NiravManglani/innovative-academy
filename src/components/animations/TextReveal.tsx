'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  element?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  splitBy?: 'chars' | 'words' | 'lines';
  delay?: number;
  stagger?: number;
  scrollTrigger?: boolean;
  dangerouslySetInnerHTML?: boolean;
}

export default function TextReveal({
  text,
  element: Element = 'div',
  className = '',
  splitBy = 'chars',
  delay = 0,
  stagger = 0.03,
  scrollTrigger = true,
  dangerouslySetInnerHTML = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const splitRef = useRef<SplitType | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      el.style.opacity = '1';
      return;
    }

    // Split the text
    splitRef.current = new SplitType(el, {
      types: splitBy === 'chars' ? 'chars' : splitBy === 'words' ? 'words' : 'lines',
    });

    const targets =
      splitBy === 'chars'
        ? splitRef.current.chars
        : splitBy === 'words'
        ? splitRef.current.words
        : splitRef.current.lines;

    if (!targets || targets.length === 0) return;

    // Set initial state
    gsap.set(targets, {
      opacity: 0,
      y: '100%',
      rotateX: -90,
      transformOrigin: 'top center',
    });

    const tl = gsap.timeline({
      delay,
      ...(scrollTrigger
        ? {
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play none none none',
            },
          }
        : {}),
    });

    tl.to(targets, {
      opacity: 1,
      y: '0%',
      rotateX: 0,
      duration: 1,
      ease: 'expo.out',
      stagger,
    });

    return () => {
      tl.kill();
      if (splitRef.current) {
        splitRef.current.revert();
      }
    };
  }, [text, splitBy, delay, stagger, scrollTrigger]);

  if (dangerouslySetInnerHTML) {
    return (
      <Element
        ref={containerRef as React.RefObject<HTMLElement & HTMLDivElement>}
        className={className}
        style={{ opacity: 0 }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  }

  return (
    <Element
      ref={containerRef as React.RefObject<HTMLElement & HTMLDivElement>}
      className={className}
      style={{ opacity: 0 }}
    >
      {text}
    </Element>
  );
}
