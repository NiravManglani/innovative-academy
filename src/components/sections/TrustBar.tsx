'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statsDetailed } from '@/data/academy';
import CountUp from '@/components/animations/CountUp';

gsap.registerPlugin(ScrollTrigger);

/* ── Helpers ──────────────────────────────────────────────────── */

function parseNumericValue(val: string): { num: number; suffix: string } {
  const match = val.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: val };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

/* Giant watermark numbers for background */
const watermarkNumbers = ['500', '100', '8', '4.9'];

/* Alternating accent colors */
const accentColors = ['#0891B2', '#F59E0B', '#0891B2', '#F59E0B'];

/* ── TrustBar Component ──────────────────────────────────────── */

export default function TrustBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      /* Stats fade up with stagger */
      const stats = statRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.set(stats, { opacity: 0, y: 40 });

      gsap.to(stats, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      });

      /* Accent underlines draw from 0 to full width */
      const lines = lineRefs.current.filter(Boolean) as HTMLDivElement[];

      lines.forEach((line, i) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="relative py-24 sm:py-32 min-h-[420px] bg-[#F5F0EB] overflow-hidden flex items-center"
    >
      {/* ── Giant watermark numbers as background ────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-around overflow-hidden">
        {watermarkNumbers.map((num, i) => (
          <span
            key={num}
            className="font-heading font-bold leading-none"
            style={{
              fontSize: '15vw',
              WebkitTextStroke: '1px rgba(0,0,0,0.06)',
              color: 'transparent',
              opacity: 0.04,
              position: 'absolute',
              left: `${i * 25 + 2}%`,
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            {num}
          </span>
        ))}
      </div>

      {/* ── Stats row ────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {statsDetailed.map((stat, idx) => {
            const { num, suffix } = parseNumericValue(stat.value);

            return (
              <div
                key={stat.label}
                ref={(el) => {
                  statRefs.current[idx] = el;
                }}
                className="text-center"
              >
                {/* Big number */}
                <div className="font-heading font-bold text-[#1A1A2E] text-5xl sm:text-6xl md:text-7xl leading-none">
                  <CountUp target={num} suffix={suffix} duration={2.5} />
                </div>

                {/* Accent underline */}
                <div
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                  className="mx-auto mt-3 h-[3px] w-12 rounded-full origin-left"
                  style={{
                    backgroundColor: accentColors[idx],
                    transform: 'scaleX(0)',
                  }}
                />

                {/* Label */}
                <div className="mt-3 text-xs sm:text-sm font-medium tracking-[0.15em] uppercase text-[#1A1A2E]/50">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
