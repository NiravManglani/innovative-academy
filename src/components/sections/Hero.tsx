'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { Camera } from 'lucide-react';
import MagneticButton from '@/components/animations/MagneticButton';
import MouseParallax from '@/components/animations/MouseParallax';
import CountUp from '@/components/animations/CountUp';

gsap.registerPlugin(ScrollTrigger);

/* ── Stats Data ─────────────────────────────────────────────── */

const heroStats = [
  { label: 'Students', numericValue: 500, suffix: '+' },
  { label: 'Results', numericValue: 100, suffix: '%' },
  { label: 'Years', numericValue: 8, suffix: '+' },
  { label: 'Rating', numericValue: 4.9, suffix: '' },
];

/* ── Hero Component ─────────────────────────────────────────── */

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const commerceWrapRef = useRef<HTMLDivElement>(null);
  const redefinedWrapRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      [labelRef, subtextRef, ctaRef, statsRef, scrollRef].forEach((ref) => {
        if (ref.current) ref.current.style.opacity = '1';
      });
      if (commerceWrapRef.current) {
        const inner = commerceWrapRef.current.querySelector('span');
        if (inner) { inner.style.opacity = '1'; inner.style.transform = 'translateY(0)'; }
      }
      if (redefinedWrapRef.current) {
        const inner = redefinedWrapRef.current.querySelector('span');
        if (inner) { inner.style.opacity = '1'; inner.style.transform = 'translateY(0)'; }
      }
      return;
    }

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.5 });

        /* 1. Label slides up */
        tl.fromTo(
          labelRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' },
          0
        );

        /* 2. "Commerce" fade + slide up */
        const commerceInner = commerceWrapRef.current?.querySelector('span');
        if (commerceInner) {
          tl.fromTo(
            commerceInner,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power4.out' },
            0.3
          );
        }

        /* 3. "Redefined." fade + slide up */
        const redefinedInner = redefinedWrapRef.current?.querySelector('span');
        if (redefinedInner) {
          tl.fromTo(
            redefinedInner,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power4.out' },
            0.6
          );
        }

        /* 4. Subtext fades */
        tl.fromTo(
          subtextRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
          0.9
        );

        /* 5. CTA buttons slide up */
        if (ctaRef.current) {
          const buttons = ctaRef.current.children;
          tl.fromTo(
            buttons,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.1 },
            1.1
          );
        }

        /* 6. Stats */
        tl.fromTo(
          statsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          1.3
        );

        /* 7. Scroll indicator */
        tl.fromTo(
          scrollRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'power2.out' },
          1.6
        );

        if (scrollLineRef.current) {
          tl.fromTo(
            scrollLineRef.current,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.4, ease: 'power2.out' },
            1.6
          );
        }

        /* ── Fallback: force headline visible after 2s if animation didn't fire ── */
        setTimeout(() => {
          [commerceInner, redefinedInner].forEach((el) => {
            if (el && getComputedStyle(el).opacity === '0') {
              gsap.set(el, { opacity: 1, y: 0 });
            }
          });
          [labelRef.current, subtextRef.current, ctaRef.current, statsRef.current, scrollRef.current].forEach((el) => {
            if (el && getComputedStyle(el).opacity === '0') {
              gsap.set(el, { opacity: 1, y: 0 });
            }
          });
          if (ctaRef.current) {
            Array.from(ctaRef.current.children).forEach((child) => {
              const link = child.querySelector('a');
              if (link && getComputedStyle(link).opacity === '0') {
                gsap.set(link, { opacity: 1, y: 0 });
              }
            });
          }
        }, 2000);

        /* ── On-scroll: scale down + fade out entire hero content ── */
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            if (!contentRef.current) return;
            const p = self.progress;
            const scale = 1 - p * 0.1; // 1 → 0.9
            const opacity = 1 - p;
            contentRef.current.style.transform = `scale(${scale})`;
            contentRef.current.style.opacity = `${opacity}`;
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative min-h-screen overflow-hidden bg-[#1A1A2E]"
    >
      {/* ── SVG noise texture overlay ────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* ── Subtle radial gradient ───────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 30% 60%, rgba(8,145,178,0.06) 0%, transparent 70%)',
        }}
      />

      {/* ── 3 mouse-parallax depth layers ────────────────────── */}
      <MouseParallax speed={0.02} className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(8,145,178,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.03) 0%, transparent 70%)',
          }}
        />
      </MouseParallax>

      <MouseParallax speed={0.04} className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[30%] right-[20%] w-[200px] h-[200px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(8,145,178,0.05) 0%, transparent 70%)',
          }}
        />
      </MouseParallax>

      <MouseParallax speed={0.08} className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-[40%] left-[40%] w-[120px] h-[120px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(8,145,178,0.06) 0%, transparent 70%)',
          }}
        />
      </MouseParallax>

      {/* ── Main content — left-aligned, anchored to bottom ──── */}
      <div
        ref={contentRef}
        className="relative z-10 flex min-h-screen items-end pb-24 px-8 lg:px-16"
        style={{ transformOrigin: 'center center' }}
      >
        <div className="max-w-4xl">
          {/* Small label */}
          <span
            ref={labelRef}
            className="inline-block text-[11px] sm:text-xs font-medium tracking-[0.25em] uppercase text-white/40 mb-6"
            style={{ opacity: 0 }}
          >
            Premier Commerce Coaching
          </span>

          {/* Main headline */}
          <h1
            className="font-heading leading-[0.9] tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            {/* "Commerce" — fade + slide */}
            <div
              ref={commerceWrapRef}
            >
              <span className="block text-white font-normal" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                Commerce
              </span>
            </div>

            {/* "Redefined." — italic, cyan */}
            <div
              ref={redefinedWrapRef}
            >
              <span
                className="block italic text-[#22D3EE]"
                style={{ opacity: 0, transform: 'translateY(40px)' }}
              >
                Redefined.
              </span>
            </div>
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="mt-6 sm:mt-8 text-base sm:text-lg text-white/40 max-w-lg leading-relaxed"
            style={{ opacity: 0 }}
          >
            Gandhidham&apos;s most trusted commerce academy. Small batches,
            real results, zero fluff.
          </p>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4"
          >
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-[#1A1A2E] bg-gradient-to-r from-[#0891B2] to-[#22D3EE] transition-all duration-300 hover:from-[#0E7490] hover:to-[#0891B2] active:scale-[0.97]"
              >
                Start Your Journey
                <span className="ml-2">&rarr;</span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white/80 border border-[#0891B2]/40 hover:border-[#22D3EE]/60 hover:text-white transition-all duration-300"
              >
                Explore Courses
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* ── Right side: decorative "IA" monogram ───────────── */}
        <div className="hidden lg:block absolute right-16 bottom-24 select-none pointer-events-none">
          <span
            className="text-[20vw] font-heading font-bold leading-none"
            style={{
              WebkitTextStroke: '1px rgba(8,145,178,0.08)',
              color: 'transparent',
            }}
          >
            IA
          </span>
        </div>
      </div>

      {/* ── Right side: Hero image placeholder ─────────────── */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
        <div className="relative h-full w-full overflow-hidden">
          {/* Gradient placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0E7490]/40 via-[#0891B2]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white/20">
              <Camera className="w-16 h-16 mx-auto mb-4" />
              <p className="text-sm tracking-widest uppercase">Hero Image</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats row at very bottom ─────────────────────────── */}
      <div
        ref={statsRef}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/[0.06] px-8 lg:px-16 py-5"
        style={{ opacity: 0 }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          {heroStats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="font-heading font-bold text-white/80 text-lg">
                <CountUp target={stat.numericValue} suffix={stat.suffix} duration={2} />
              </span>
              <span className="text-white/30">{stat.label}</span>
              {i < heroStats.length - 1 && (
                <span className="ml-6 text-white/10 hidden sm:inline">|</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────── */}
      <div
        ref={scrollRef}
        className="absolute bottom-28 right-8 lg:right-16 z-20 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="text-[10px] text-white/20 tracking-[0.2em] uppercase font-medium">
          Scroll
        </span>
        <div
          ref={scrollLineRef}
          className="w-px h-10 bg-gradient-to-b from-[#22D3EE]/40 to-transparent origin-top"
          style={{
            transformOrigin: 'top',
            animation: 'heroScrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── CSS Keyframes ────────────────────────────────────── */}
      <style jsx global>{`
        @keyframes heroScrollPulse {
          0% {
            opacity: 0.4;
            transform: scaleY(0.6);
          }
          50% {
            opacity: 1;
            transform: scaleY(1);
          }
          100% {
            opacity: 0.4;
            transform: scaleY(0.6);
          }
        }
      `}</style>
    </section>
  );
}
