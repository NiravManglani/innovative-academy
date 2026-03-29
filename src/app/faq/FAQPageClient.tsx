"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Search,
  HelpCircle,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { academy as ACADEMY } from "@/data/academy";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FAQ {
  question: string;
  answer: string;
}

interface FAQGroup {
  category: string;
  faqs: FAQ[];
}

// ─── FAQ Accordion Item ──────────────────────────────────────────────────────

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors hover:border-gold/20">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="pr-4 font-medium text-text">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-gold transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 pb-5 pt-4">
              <p className="text-sm leading-relaxed text-text-muted">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Client Component ───────────────────────────────────────────────────

export function FAQPageClient({ faqGroups }: { faqGroups: FAQGroup[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (key: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  // Filter FAQs based on search
  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) return faqGroups;

    const q = searchQuery.toLowerCase();
    return faqGroups
      .map((group) => ({
        ...group,
        faqs: group.faqs.filter(
          (faq) =>
            faq.question.toLowerCase().includes(q) ||
            faq.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.faqs.length > 0);
  }, [searchQuery, faqGroups]);

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/10 to-orange/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/10 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10">
              <HelpCircle className="h-8 w-8 text-gold" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Got Questions?{" "}
              <span className="text-gradient">We Got Answers.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
              Everything you need to know about Innovative Academy, our courses,
              batches, and more. Can&apos;t find your answer? Just WhatsApp us.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />

      {/* ── Search + FAQ Groups ─────────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Search your question..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface-elevated py-4 pl-12 pr-4 text-text placeholder:text-text-muted focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>
          </motion.div>

          {/* FAQ Groups */}
          {filteredGroups.length > 0 ? (
            <div className="space-y-12">
              {filteredGroups.map((group, gi) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.1 }}
                >
                  <h2 className="mb-6 text-2xl font-bold text-text">
                    {group.category}
                  </h2>
                  <div className="space-y-3">
                    {group.faqs.map((faq) => {
                      const key = `${group.category}-${faq.question}`;
                      return (
                        <FAQItem
                          key={key}
                          question={faq.question}
                          answer={faq.answer}
                          isOpen={openItems.has(key)}
                          onToggle={() => toggleItem(key)}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center"
            >
              <p className="text-lg text-text-muted">
                No questions match your search. Try different keywords or reach
                out to us directly.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Still Have Questions CTA ────────────────────────────── */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MessageCircle className="mx-auto mb-4 h-12 w-12 text-gold/60" />
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Still have questions?
            </h2>
            <p className="mt-4 text-lg text-white/60">
              Can&apos;t find what you&apos;re looking for? Reach out to us directly.
              We usually respond within minutes.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent("Hi! I have a question about Innovative Academy.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-gold-light hover:shadow-gold"
              >
                WhatsApp Us
              </a>
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-all hover:border-gold/50 hover:text-gold"
              >
                <Phone className="h-4 w-4" />
                {ACADEMY.phone.primary}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
