'use client';

import { useEffect, useRef, useState } from 'react';
import {
  UsersRound,
  Trophy,
  MessageCircleQuestion,
  Lightbulb,
  Sparkles,
  ClipboardCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollPin from '@/components/animations/ScrollPin';
import { features } from '@/data/academy';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  UsersRound,
  Trophy,
  MessageCircleQuestion,
  Lightbulb,
  BadgeIndianRupee: Sparkles,
  ClipboardCheck,
};

/* Card accent colors — warm palette */
const cardAccents = [
  '#F59E0B',
  '#0891B2',
  '#EF4444',
  '#8B5CF6',
  '#10B981',
  '#F97316',
];

/* ── WhyInnovative Component ─────────────────────────────────── */

export default function WhyInnovative() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return <WhyInnovativeMobile />;
  }

  return <WhyInnovativeDesktop />;
}

/* ── Desktop: Pinned scroll with stacked cards ───────────────── */

function WhyInnovativeDesktop() {
  return (
    <section data-theme="dark" className="relative bg-[#1A1A2E]">
      <ScrollPin distance={features.length * 0.6} className="">
        {(progress: number) => (
          <div className="min-h-screen flex items-center">
            <div className="grid grid-cols-5 gap-8 max-w-7xl mx-auto px-8 w-full">
              {/* Left 2/5: sticky title */}
              <div className="col-span-2 flex flex-col justify-center">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/30 mb-4">
                  The Difference
                </span>
                <h2
                  className="font-heading text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight"
                >
                  Why Students
                  <br />
                  Switch to
                  <br />
                  <span className="italic text-teal-400">Innovative</span>
                </h2>
                <p className="mt-6 text-sm text-white/30 max-w-xs leading-relaxed">
                  {features.length} reasons students choose us over every other
                  coaching institute in Gandhidham.
                </p>

                {/* Progress dots */}
                <div className="mt-8 flex gap-2">
                  {features.map((_, i) => {
                    const cardProgress = progress * features.length;
                    const isActive = i <= Math.floor(cardProgress);
                    return (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: isActive
                            ? '#0891B2'
                            : 'rgba(255,255,255,0.1)',
                          transform: isActive ? 'scale(1.3)' : 'scale(1)',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right 3/5: stacked cards */}
              <div className="col-span-3 relative" style={{ height: '500px' }}>
                <StackedCards progress={progress} />
              </div>
            </div>
          </div>
        )}
      </ScrollPin>
    </section>
  );
}

/* ── Stacked Cards Logic ─────────────────────────────────────── */

function StackedCards({ progress }: { progress: number }) {
  const total = features.length;
  const cardProgress = progress * total; // 0 → total

  return (
    <>
      {features.map((feature, i) => {
        const Icon = iconMap[feature.icon] || Sparkles;

        // Each card activates when progress passes its index
        const cardActive = cardProgress - i; // < 0 = stacked, 0-1 = transitioning, > 1 = dealt

        // Stacked state: slight offset + rotation
        const stackOffset = (total - i) * 4; // px down
        const stackShift = (total - i) * 2; // px right
        const stackRotation = ((i % 2 === 0 ? 1 : -1) * (2 + (i % 3))); // alternating +-2-4 degrees

        // Interpolate from stacked to dealt
        const t = Math.max(0, Math.min(1, cardActive));

        const translateY = gsapLerp(stackOffset, 0, t);
        const translateX = gsapLerp(stackShift, 0, t);
        const rotation = gsapLerp(stackRotation, 0, t);
        const scale = gsapLerp(0.95, 1, t);
        const opacity = cardActive < -0.5 ? 0.4 : 1;

        // Z-index: active card goes to front
        const zIndex = cardActive >= 0 ? 100 + i : 50 - i;

        return (
          <div
            key={feature.id}
            className="absolute inset-0 rounded-2xl overflow-hidden transition-shadow duration-300"
            style={{
              transform: `translateY(${translateY}px) translateX(${translateX}px) rotate(${rotation}deg) scale(${scale})`,
              zIndex,
              opacity,
              transition: 'opacity 0.3s ease',
            }}
          >
            {/* Card body — light bg */}
            <div className="h-full bg-[#FAFAF8] rounded-2xl p-8 flex flex-col justify-center relative overflow-hidden shadow-2xl shadow-black/20">
              {/* Left accent strip */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl"
                style={{ backgroundColor: cardAccents[i % cardAccents.length] }}
              />

              <div className="pl-6">
                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                  style={{
                    backgroundColor: `${cardAccents[i % cardAccents.length]}15`,
                  }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: cardAccents[i % cardAccents.length] }}
                  />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A2E]">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm sm:text-base text-[#1A1A2E]/55 leading-relaxed max-w-md">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ── Mobile: Simple vertical card stack ───────────────────────── */

function WhyInnovativeMobile() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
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
      data-theme="dark"
      className="relative bg-[#1A1A2E] py-20 px-6"
    >
      {/* Title */}
      <div className="max-w-lg mx-auto mb-12">
        <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/30 mb-4 block">
          The Difference
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
          Why Students Switch to{' '}
          <span className="italic text-teal-400">Innovative</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-lg mx-auto flex flex-col gap-4">
        {features.map((feature, i) => {
          const Icon = iconMap[feature.icon] || Sparkles;

          return (
            <div
              key={feature.id}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="relative bg-[#FAFAF8] rounded-2xl p-6 overflow-hidden shadow-lg shadow-black/10"
            >
              {/* Left accent strip */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl"
                style={{ backgroundColor: cardAccents[i % cardAccents.length] }}
              />

              <div className="pl-4">
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3"
                  style={{
                    backgroundColor: `${cardAccents[i % cardAccents.length]}15`,
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: cardAccents[i % cardAccents.length] }}
                  />
                </div>

                <h3 className="font-heading text-lg font-bold text-[#1A1A2E]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm text-[#1A1A2E]/50 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Utility ─────────────────────────────────────────────────── */

function gsapLerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
