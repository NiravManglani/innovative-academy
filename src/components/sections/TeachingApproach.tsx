'use client';

import { useEffect, useRef, useState } from 'react';
import { Lightbulb, PenTool, FileCheck, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const teachingSteps = [
  {
    number: 1,
    icon: 'Lightbulb' as const,
    title: 'Concept',
    color: '#D4622B',
    description:
      "Crystal-clear explanations with real-world examples. We don't just teach formulas - we teach the why behind them.",
  },
  {
    number: 2,
    icon: 'PenTool' as const,
    title: 'Practice',
    color: '#2D7D6F',
    description:
      'Targeted problem sets that build muscle memory. From basics to board-level, progressive difficulty that builds confidence.',
  },
  {
    number: 3,
    icon: 'FileCheck' as const,
    title: 'Test',
    color: '#0891B2',
    description:
      'Weekly assessments that mirror real exam conditions. Detailed analysis shows exactly where to improve.',
  },
  {
    number: 4,
    icon: 'Trophy' as const,
    title: 'Master',
    color: '#D97706',
    description:
      "Revision, refinement, and exam strategy. By exam day, you don't just know the subject - you own it.",
  },
];

const iconMap: Record<string, LucideIcon> = {
  Lightbulb,
  PenTool,
  FileCheck,
  Trophy,
};

export default function TeachingApproach() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const stepCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // GSAP ScrollTrigger: draw path, move dot, reveal cards
  useEffect(() => {
    if (isMobile) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!section || !path || !dot) return;

    const ctx = gsap.context(() => {
      const pathLength = path.getTotalLength();

      // Set initial state
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });
      gsap.set(dot, { opacity: 1 });

      // Set cards invisible initially
      const cards = stepCardsRef.current.filter(Boolean) as HTMLDivElement[];
      gsap.set(cards, { opacity: 0, y: 30 });

      // Create timeline driven by scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 40%',
          end: 'bottom 60%',
          scrub: 1.5,
        },
      });

      // Draw the path
      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1,
        ease: 'none',
      });

      // Move dot along path
      tl.to(
        dot,
        {
          motionPath: {
            path: path,
            align: path,
            alignOrigin: [0.5, 0.5],
          },
          duration: 1,
          ease: 'none',
        },
        0
      );

      // Reveal cards at intervals
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            opacity: 1,
            y: 0,
            duration: 0.15,
            ease: 'power2.out',
          },
          (i + 1) * 0.2
        );
      });
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  // Fallback: simple scroll-driven card reveal without motionPath
  useEffect(() => {
    if (isMobile) return;
    const section = sectionRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!section || !path || !dot) return;

    // Update dot position using onUpdate
    const pathLength = path.getTotalLength();

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 40%',
      end: 'bottom 60%',
      scrub: 1.5,
      onUpdate: (self) => {
        const progress = self.progress;
        const point = path.getPointAtLength(progress * pathLength);
        dot.setAttribute('cx', String(point.x));
        dot.setAttribute('cy', String(point.y));
      },
    });

    return () => st.kill();
  }, [isMobile]);

  // Card positions along the winding path (approximate percentage positions)
  const cardPositions = [
    { top: '2%', left: '0%' },
    { top: '25%', right: '0%' },
    { top: '50%', left: '0%' },
    { top: '75%', right: '0%' },
  ];

  return (
    <section
      ref={sectionRef}
      id="teaching"
      data-theme="light"
      className="relative py-24 sm:py-32 bg-[#F5F0EB] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-[#1A1A2E] mb-16 sm:mb-20">
          How We{' '}
          <span className="italic text-[#D4622B]">Teach</span>
        </h2>

        {/* Desktop: SVG path with traveling dot and cards */}
        {!isMobile && (
          <div className="relative" style={{ minHeight: '700px' }}>
            {/* SVG path */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 800 700"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Background path (faded) */}
              <path
                d="M 50,50 C 250,50 250,150 400,150 S 550,250 750,250 C 550,250 550,380 400,380 S 250,480 50,480 C 250,480 250,600 400,600 S 550,650 750,650"
                stroke="#1A1A2E"
                strokeWidth="1.5"
                fill="none"
                opacity="0.08"
              />
              {/* Animated path */}
              <path
                ref={pathRef}
                d="M 50,50 C 250,50 250,150 400,150 S 550,250 750,250 C 550,250 550,380 400,380 S 250,480 50,480 C 250,480 250,600 400,600 S 550,650 750,650"
                stroke="#0891B2"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              {/* Traveling dot */}
              <circle
                ref={dotRef}
                cx="50"
                cy="50"
                r="8"
                fill="#0891B2"
                opacity="0"
              >
                <animate
                  attributeName="r"
                  values="6;10;6"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>

            {/* Step cards positioned along the path */}
            <div className="relative z-10">
              {teachingSteps.map((step, idx) => {
                const Icon = iconMap[step.icon];
                const pos = cardPositions[idx];
                const isRight = idx % 2 === 1;

                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      stepCardsRef.current[idx] = el;
                    }}
                    className="absolute w-[300px]"
                    style={{
                      ...pos,
                    }}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#1A1A2E]/5 hover:-translate-y-1 transition-transform duration-300">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: step.color }}
                        >
                          {step.number}
                        </div>
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor: `${step.color}15`,
                          }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: step.color }}
                          />
                        </div>
                      </div>
                      <h3 className="font-heading text-xl text-[#1A1A2E] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#1A1A2E]/50 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile: Simple vertical layout with straight line */}
        {isMobile && (
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-[#0891B2]/20" />

            <div className="space-y-6">
              {teachingSteps.map((step, idx) => {
                const Icon = iconMap[step.icon];
                return (
                  <div key={step.number} className="relative">
                    {/* Step node on the line */}
                    <div
                      className="absolute -left-8 top-6 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold z-10"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.number}
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-2xl p-5 shadow-md border border-[#1A1A2E]/5">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor: `${step.color}15`,
                          }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: step.color }}
                          />
                        </div>
                        <h3 className="font-heading text-lg text-[#1A1A2E]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#1A1A2E]/50 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
