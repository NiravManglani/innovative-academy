'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '@/components/animations/MagneticButton';
import { academy } from '@/data/academy';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const whatsappUrl = `https://wa.me/${academy.whatsapp}?text=${encodeURIComponent(
    academy.whatsappMessage
  )}`;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // GSAP scale-to-fill animation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const cta = ctaRef.current;
    const content = contentRef.current;
    if (!section || !cta || !content) return;

    const startScale = isMobile ? 0.92 : 0.85;

    const ctx = gsap.context(() => {
      // Scale container from small to full
      gsap.fromTo(
        cta,
        {
          scale: startScale,
          borderRadius: '40px',
        },
        {
          scale: 1,
          borderRadius: '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      // Content fades in after container reaches ~0.95 scale
      gsap.fromTo(
        content,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 40%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative px-4 lg:px-8 py-8"
    >
      <div
        ref={ctaRef}
        className="relative overflow-hidden bg-[#1A1A2E]"
        style={{
          borderRadius: '40px',
        }}
      >
        <div className="min-h-[80vh] flex items-center justify-center px-6 sm:px-8 text-center">
          <div ref={contentRef}>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-8xl text-white">
              Ready to{' '}
              <span className="italic text-[#0891B2]">Level Up?</span>
            </h2>
            <p className="mt-6 text-white/50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Join the academy that&apos;s rewriting the rules of commerce
              education.
            </p>

            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              {/* WhatsApp Button */}
              <MagneticButton strength={0.25}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-black transition-all duration-300 hover:scale-105 active:scale-[0.98]"
                  style={{
                    background: 'linear-gradient(135deg, #4ade80, #22c55e)',
                    boxShadow: '0 8px 30px -5px rgba(34,197,94,0.25)',
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </MagneticButton>

              {/* Call Now Button */}
              <MagneticButton strength={0.25}>
                <a
                  href={`tel:${academy.phone.primaryRaw}`}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-white transition-all duration-300 hover:scale-105 active:scale-[0.98]"
                  style={{
                    border: '1.5px solid rgba(8,145,178,0.4)',
                    background: 'rgba(8,145,178,0.08)',
                    boxShadow: '0 0 25px -5px rgba(8,145,178,0.15)',
                  }}
                >
                  <Phone className="w-5 h-5 text-[#0891B2]" />
                  <span>Call Now</span>
                </a>
              </MagneticButton>

              {/* Enquire Button */}
              <MagneticButton strength={0.25}>
                <a
                  href="/contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-black transition-all duration-300 hover:scale-105 active:scale-[0.98]"
                  style={{
                    background: 'linear-gradient(135deg, #D97706, #D4622B)',
                    boxShadow: '0 8px 30px -5px rgba(212,98,43,0.3)',
                  }}
                >
                  <Mail className="w-5 h-5" />
                  Enquire Now
                </a>
              </MagneticButton>
            </div>

            <p className="mt-10 text-sm text-white/20">
              {academy.phone.primary} &middot; {academy.address.full}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
