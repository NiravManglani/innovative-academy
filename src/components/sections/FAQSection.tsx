'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { faqItems } from '@/data/academy';
import { cn } from '@/lib/cn';

gsap.registerPlugin(ScrollTrigger);

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        'border-b border-[#1A1A2E]/10 transition-all duration-300',
        isOpen ? 'border-l-2 border-l-[#D4622B]' : 'border-l-2 border-l-transparent'
      )}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 sm:py-6 px-5 sm:px-6 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className={cn(
            'text-base sm:text-lg font-semibold pr-4 transition-colors duration-300',
            isOpen
              ? 'text-[#D4622B]'
              : 'text-[#1A1A2E] group-hover:text-[#D4622B]'
          )}
        >
          {faq.question}
        </span>
        <span
          className={cn(
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
            isOpen
              ? 'bg-[#D4622B]/10'
              : 'bg-[#1A1A2E]/5 group-hover:bg-[#D4622B]/10'
          )}
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <ChevronDown
              className={cn(
                'w-4 h-4 transition-colors duration-300',
                isOpen ? 'text-[#D4622B]' : 'text-[#1A1A2E]/40'
              )}
            />
          </motion.div>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="pb-6 px-5 sm:px-6 text-sm sm:text-base text-[#1A1A2E]/55 leading-relaxed max-w-2xl"
            >
              {faq.answer}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = itemsRef.current.filter(Boolean) as HTMLDivElement[];
      gsap.set(items, { opacity: 0, x: 30 });

      gsap.to(items, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: items[0]?.parentElement,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      data-theme="light"
      className="relative py-24 sm:py-32 bg-[#F5F0EB]"
    >
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left: Title */}
          <div className="lg:col-span-2 lg:sticky lg:top-32">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-[#1A1A2E] leading-tight">
              Got Questions?
              <br />
              <span className="italic text-[#D4622B]">
                We Got Answers.
              </span>
            </h2>
            <p className="mt-5 text-[#1A1A2E]/45 text-base leading-relaxed">
              Everything you need to know about Innovative Academy.
              Can&apos;t find what you&apos;re looking for? Reach out to us
              directly.
            </p>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#1A1A2E]/5">
              {faqItems.map((faq, idx) => (
                <div
                  key={faq.id}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                >
                  <FAQItem
                    faq={faq}
                    isOpen={openIndex === idx}
                    onToggle={() =>
                      setOpenIndex(openIndex === idx ? null : idx)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
