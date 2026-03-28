'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statsDetailed, testimonials } from '@/data/academy';
import CountUp from '@/components/animations/CountUp';

gsap.registerPlugin(ScrollTrigger);

function parseNumericValue(val: string): { num: number; suffix: string } {
  const match = val.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: val };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

const toppers = testimonials
  .filter((t) => t.achievement)
  .map((t) => ({
    name: t.name,
    achievement: t.achievement!,
    course: t.course,
    year: t.year,
  }));

export default function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topFoldRef = useRef<HTMLDivElement>(null);
  const middleFoldRef = useRef<HTMLDivElement>(null);
  const bottomFoldRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // GSAP 3D unfolding animation
  useEffect(() => {
    if (isMobile) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const middleFold = middleFoldRef.current;
    const bottomFold = bottomFoldRef.current;
    if (!section || !middleFold || !bottomFold) return;

    const ctx = gsap.context(() => {
      // Middle fold unfolds
      gsap.fromTo(
        middleFold,
        { rotateX: -90 },
        {
          rotateX: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 40%',
            end: 'center 40%',
            scrub: 1,
          },
        }
      );

      // Bottom fold unfolds after middle
      gsap.fromTo(
        bottomFold,
        { rotateX: -90 },
        {
          rotateX: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'center 50%',
            end: 'bottom 60%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      id="results"
      data-theme="dark"
      className="relative py-24 sm:py-32 bg-[#1A1A2E] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-white mb-12 sm:mb-16">
          The{' '}
          <span className="italic text-[#0891B2]">Scoreboard</span>
        </h2>

        {/* 3D Unfolding report card (desktop) / Stacked (mobile) */}
        <div
          className={isMobile ? '' : 'mx-auto max-w-[700px]'}
          style={isMobile ? {} : { perspective: '1200px' }}
        >
          {/* Top fold - always visible */}
          <div
            ref={topFoldRef}
            className="bg-white text-[#1A1A2E] rounded-t-2xl p-6 sm:p-8 relative z-10"
            style={{
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl text-[#1A1A2E]">
                  Academic Report Card
                </h3>
                <p className="text-[#1A1A2E]/50 text-sm mt-1">
                  Innovative Academy, Gandhidham
                </p>
              </div>
              <div className="hidden sm:block">
                <div className="w-16 h-16 rounded-full border-4 border-[#0891B2] flex items-center justify-center">
                  <span className="font-heading text-lg text-[#0891B2] font-bold">
                    A+
                  </span>
                </div>
              </div>
            </div>
            {/* Decorative line */}
            <div className="mt-4 h-px bg-gradient-to-r from-[#D4622B] via-[#0891B2] to-[#2D7D6F]" />
          </div>

          {/* Middle fold - stats grid */}
          <div
            ref={middleFoldRef}
            className="bg-white text-[#1A1A2E] p-6 sm:p-8 border-t border-[#1A1A2E]/10"
            style={
              isMobile
                ? {}
                : {
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                  }
            }
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {statsDetailed.map((stat) => {
                const { num, suffix } = parseNumericValue(stat.value);
                return (
                  <div
                    key={stat.label}
                    className="text-center p-4 sm:p-6 rounded-xl bg-[#F5F0EB]"
                  >
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#D4622B] font-heading">
                      <CountUp target={num} suffix={suffix} duration={2.5} />
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-[#1A1A2E]/50 font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom fold - topper names */}
          <div
            ref={bottomFoldRef}
            className="bg-white text-[#1A1A2E] rounded-b-2xl p-6 sm:p-8 border-t border-[#1A1A2E]/10"
            style={
              isMobile
                ? {}
                : {
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                  }
            }
          >
            <h4 className="font-heading text-lg text-[#1A1A2E] mb-4">
              Star Performers
            </h4>
            <div className="space-y-3">
              {toppers.map((topper) => (
                <div
                  key={topper.name}
                  className="flex items-center justify-between py-3 border-b border-[#1A1A2E]/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D4622B]/10 flex items-center justify-center text-sm font-bold text-[#D4622B]">
                      {topper.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1A1A2E] text-sm">
                        {topper.name}
                      </p>
                      <p className="text-xs text-[#1A1A2E]/40">
                        {topper.course} &middot; {topper.year}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#2D7D6F] bg-[#2D7D6F]/10 px-3 py-1 rounded-full">
                    {topper.achievement}
                  </span>
                </div>
              ))}
            </div>

            {/* Stamp-like seal */}
            <div className="mt-6 flex items-center justify-end">
              <div className="text-xs text-[#1A1A2E]/30 italic">
                Verified Results &middot; Since 2018
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
