'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '@/data/academy';
import { cn } from '@/lib/cn';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // GSAP pinned scroll-driven testimonials (desktop only)
  useEffect(() => {
    if (isMobile) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const totalTestimonials = testimonials.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${totalTestimonials * 100}vh`,
        pin: container,
        pinType: 'transform',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.min(
            Math.floor(progress * totalTestimonials),
            totalTestimonials - 1
          );
          setActiveIndex(index);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      data-theme="dark"
      className="relative bg-[#1A1A2E]"
      style={
        isMobile
          ? {}
          : { height: `${(testimonials.length + 1) * 100}vh` }
      }
    >
      {/* Desktop: Pinned full-viewport testimonials */}
      {!isMobile && (
        <div
          ref={containerRef}
          className="min-h-screen relative overflow-hidden"
        >
          {/* Giant faded quotation mark */}
          <div className="absolute top-16 left-8 text-[200px] font-heading italic text-white/[0.03] select-none leading-none pointer-events-none">
            &ldquo;
          </div>

          {/* Vignette overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)] pointer-events-none z-10" />

          {/* Testimonial content */}
          <div className="flex items-center justify-center min-h-screen px-8 lg:px-24 relative z-20">
            <div className="max-w-3xl text-center">
              <p
                key={activeIndex}
                className="font-heading italic text-xl sm:text-2xl lg:text-4xl text-white/90 leading-relaxed transition-all duration-500"
              >
                &ldquo;{currentTestimonial.text}&rdquo;
              </p>

              {currentTestimonial.achievement && (
                <p className="mt-5 text-sm font-semibold text-[#0891B2]">
                  {currentTestimonial.achievement}
                </p>
              )}

              <div className="mt-8">
                <p className="text-white font-medium text-base">
                  {currentTestimonial.name}
                </p>
                <p className="text-white/50 text-sm mt-1">
                  {currentTestimonial.course} &middot;{' '}
                  {currentTestimonial.year}
                </p>
              </div>
            </div>
          </div>

          {/* Right-edge pagination dashes */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-30">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-0.5 rounded-full transition-all duration-500',
                  i === activeIndex
                    ? 'h-8 bg-[#0891B2]'
                    : 'h-4 bg-white/20'
                )}
              />
            ))}
          </div>
        </div>
      )}

      {/* Mobile: Stacked cards with no pin */}
      {isMobile && (
        <div className="py-24 px-6">
          <h2 className="font-heading text-4xl text-white mb-12">
            What Students{' '}
            <span className="italic text-[#0891B2]">Say</span>
          </h2>

          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
              >
                <p className="font-heading italic text-base text-white/80 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                {testimonial.achievement && (
                  <p className="mt-3 text-xs font-semibold text-[#0891B2]">
                    {testimonial.achievement}
                  </p>
                )}
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <p className="text-white font-medium text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-white/40 text-xs mt-0.5">
                    {testimonial.course} &middot; {testimonial.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
