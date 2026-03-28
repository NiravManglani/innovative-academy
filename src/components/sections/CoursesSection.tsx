'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Calculator,
  FileSpreadsheet,
  BarChart3,
  Briefcase,
  PieChart,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { courses } from '@/data/academy';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  GraduationCap,
  Calculator,
  FileSpreadsheet,
  BarChart3,
  Briefcase,
  PieChart,
};

const cardColors = [
  '#D4622B',
  '#2D7D6F',
  '#8B6F4E',
  '#6366F1',
  '#D97706',
  '#0891B2',
  '#BE185D',
];

export default function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // GSAP entrance animation
  useEffect(() => {
    if (isMobile) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const fan = fanRef.current;
    if (!section || !fan) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fan,
        { y: 120, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  const totalCards = courses.length;

  return (
    <section
      ref={sectionRef}
      id="courses"
      data-theme="light"
      className="relative py-24 sm:py-32 bg-[#F5F0EB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-[#1A1A2E] mb-16 sm:mb-20">
          Pick Your{' '}
          <span className="italic text-[#D4622B]">Path</span>
        </h2>

        {/* Desktop: Fan of cards */}
        {!isMobile && (
          <div
            ref={fanRef}
            className="relative h-[520px] flex items-center justify-center"
          >
            {courses.map((course, i) => {
              const Icon = iconMap[course.icon] || BookOpen;
              const rotation = (i - (totalCards - 1) / 2) * 6;
              const translateY = Math.abs(i - (totalCards - 1) / 2) * 15;
              const isHovered = hoveredIndex === i;
              const hasSibling = hoveredIndex !== null && hoveredIndex !== i;
              const color = cardColors[i % cardColors.length];

              return (
                <div
                  key={course.slug}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  className="absolute w-72 h-[400px] bg-white rounded-2xl shadow-xl cursor-pointer transition-all duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? `rotate(0deg) translateY(-60px) scale(1.05)`
                      : `rotate(${rotation}deg) translateY(${translateY}px) scale(1)`,
                    transformOrigin: 'bottom center',
                    zIndex: isHovered ? 50 : i,
                    opacity: hasSibling ? 0.6 : 1,
                  }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Color strip at top */}
                  <div
                    className="h-2 w-full rounded-t-2xl"
                    style={{ backgroundColor: color }}
                  />

                  <div className="p-6 flex flex-col h-[calc(100%-8px)]">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: `${color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color }} />
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-xl text-[#1A1A2E] mb-1">
                      {course.genZTitle}
                    </h3>
                    <p
                      className="text-xs font-semibold tracking-[0.15em] uppercase mb-3"
                      style={{ color }}
                    >
                      {course.title}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-[#1A1A2E]/60 leading-relaxed line-clamp-3 flex-1">
                      {course.description}
                    </p>

                    {/* Bottom */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#1A1A2E]/10 mt-auto">
                      <span className="text-xs text-[#1A1A2E]/40 font-medium">
                        {course.duration}
                      </span>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="flex items-center text-sm font-semibold transition-colors duration-300 group/link"
                        style={{ color }}
                      >
                        Explore
                        <ArrowRight className="w-4 h-4 ml-1.5 group-hover/link:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mobile: Simple vertical cards */}
        {isMobile && (
          <div className="flex flex-col gap-4">
            {courses.map((course, i) => {
              const Icon = iconMap[course.icon] || BookOpen;
              const color = cardColors[i % cardColors.length];

              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="block bg-white rounded-2xl shadow-md overflow-hidden transition-transform duration-300 active:scale-[0.98]"
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: color }}
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${color}15` }}
                      >
                        <Icon className="w-5 h-5" style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-lg text-[#1A1A2E]">
                          {course.genZTitle}
                        </h3>
                        <p className="text-xs text-[#1A1A2E]/40 font-medium">
                          {course.title} &middot; {course.duration}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-5 h-5 flex-shrink-0"
                        style={{ color }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
