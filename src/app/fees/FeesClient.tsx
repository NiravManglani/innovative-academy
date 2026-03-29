"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  ArrowRight,
  MessageCircle,
  Shield,
  BookOpen,
  Users,
  ClipboardCheck,
  Headphones,
  FileText,
  Award,
  ChevronDown,
  Sparkles,
  Crown,
  Star,
  Zap,
} from "lucide-react";
import { academy as ACADEMY } from "@/data/academy";
import { cn } from "@/lib/cn";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ─── Animation Variants ────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Pricing Tiers ──────────────────────────────────────────────────────────

const pricingTiers = [
  {
    name: "Standard",
    subtitle: "11th Commerce",
    price: 2500,
    period: "/month",
    badge: null,
    highlighted: false,
    icon: BookOpen,
    gradient: "from-blue-500 to-teal-500",
    features: [
      { text: "Accounts, Economics, B.St.", included: true },
      { text: "Small batch (15-20 students)", included: true },
      { text: "Weekly tests & analysis", included: true },
      { text: "Doubt-solving sessions", included: true },
      { text: "Study material included", included: true },
      { text: "Parent progress reports", included: true },
      { text: "Board exam crash course", included: false },
      { text: "CA Foundation prep", included: false },
    ],
  },
  {
    name: "Premium",
    subtitle: "12th Commerce + Board Prep",
    price: 3500,
    period: "/month",
    badge: "Recommended",
    highlighted: true,
    icon: Crown,
    gradient: "from-[var(--color-gold)] to-[var(--color-gold-light)]",
    features: [
      { text: "Accounts, Economics, B.St.", included: true },
      { text: "Small batch (15-20 students)", included: true },
      { text: "Weekly tests & analysis", included: true },
      { text: "Doubt-solving sessions", included: true },
      { text: "Study material included", included: true },
      { text: "Parent progress reports", included: true },
      { text: "Board exam crash course", included: true },
      { text: "CA Foundation prep", included: false },
    ],
  },
  {
    name: "Elite",
    subtitle: "CA Foundation + Commerce",
    price: 5000,
    period: "/month",
    badge: "Premium",
    highlighted: false,
    icon: Award,
    gradient: "from-purple-500 to-pink-500",
    features: [
      { text: "Accounts, Economics, B.St.", included: true },
      { text: "Small batch (15-20 students)", included: true },
      { text: "Weekly tests & analysis", included: true },
      { text: "Doubt-solving sessions", included: true },
      { text: "Study material included", included: true },
      { text: "Parent progress reports", included: true },
      { text: "Board exam crash course", included: true },
      { text: "CA Foundation prep", included: true },
    ],
  },
];

// ─── What's Included ───────────────────────────────────────────────────────

const inclusions = [
  {
    icon: BookOpen,
    title: "Study Material",
    description: "Comprehensive notes, practice papers, and question banks.",
  },
  {
    icon: ClipboardCheck,
    title: "Weekly Tests",
    description: "Regular assessments with detailed performance analysis.",
  },
  {
    icon: Users,
    title: "Small Batches",
    description: "15-20 students max for personalized attention.",
  },
  {
    icon: Headphones,
    title: "Doubt Sessions",
    description: "Dedicated time for clearing doubts, no question too small.",
  },
  {
    icon: FileText,
    title: "Progress Reports",
    description: "Monthly reports shared with parents on student performance.",
  },
  {
    icon: Award,
    title: "Exam Strategy",
    description: "Time management and paper presentation coaching.",
  },
];

// ─── Comparison Table ───────────────────────────────────────────────────────

const comparisonFeatures = [
  {
    feature: "Core Subjects (Accounts, Eco, B.St.)",
    standard: true,
    premium: true,
    elite: true,
  },
  {
    feature: "Small Batch Size (15-20)",
    standard: true,
    premium: true,
    elite: true,
  },
  {
    feature: "Weekly Tests & Reports",
    standard: true,
    premium: true,
    elite: true,
  },
  {
    feature: "Study Material & Notes",
    standard: true,
    premium: true,
    elite: true,
  },
  {
    feature: "Doubt-Solving Sessions",
    standard: true,
    premium: true,
    elite: true,
  },
  {
    feature: "Board Exam Crash Course",
    standard: false,
    premium: true,
    elite: true,
  },
  {
    feature: "Mock Board Papers",
    standard: false,
    premium: true,
    elite: true,
  },
  {
    feature: "CA Foundation Modules",
    standard: false,
    premium: false,
    elite: true,
  },
  {
    feature: "1-on-1 Mentorship",
    standard: false,
    premium: false,
    elite: true,
  },
  {
    feature: "Career Counselling",
    standard: false,
    premium: true,
    elite: true,
  },
];

// ─── FAQ Data ───────────────────────────────────────────────────────────────

const feesFaqs = [
  {
    question: "Are there any hidden charges?",
    answer:
      "Absolutely not. The fee you see includes everything -- study material, tests, and doubt sessions. No registration fee, no exam fee, no surprise charges.",
  },
  {
    question: "Do you offer EMI or installment options?",
    answer:
      "Yes, we understand that paying upfront may not be convenient for everyone. We offer flexible monthly and quarterly payment options. Speak with us for a plan that works for you.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "We offer a 15-day satisfaction guarantee. If you feel the coaching is not the right fit within the first 15 days, we will refund the remaining balance -- no questions asked.",
  },
  {
    question: "Are sibling discounts available?",
    answer:
      "Yes! We offer a special discount for siblings enrolling together. Contact us to learn more about our family pricing.",
  },
  {
    question: "When are fees due?",
    answer:
      "Fees are due at the beginning of each month. We accept bank transfers, UPI, and cash payments. Annual payment plans come with an additional discount.",
  },
  {
    question: "Can I switch between plans?",
    answer:
      "Yes, you can upgrade your plan at any time. The price difference will be adjusted on a pro-rata basis for the remaining period.",
  },
];

// ─── FAQ Item Component ─────────────────────────────────────────────────────

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="font-heading text-sm font-semibold sm:text-base pr-4">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-text-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-text-secondary leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function FeesClient() {
  return (
    <div className="relative overflow-hidden">
      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy)] via-[var(--color-navy-light)] to-[var(--color-navy)]" />
          <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 h-64 w-64 rounded-full bg-[var(--color-gold)]/8 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
              Transparent Pricing
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Invest in Your{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Future
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl">
              Premium education doesn&apos;t need a premium price tag. Choose
              the plan that fits your goals.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Fees & Pricing' }]} />

      {/* ── Pricing Cards ────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-8 md:grid-cols-3"
          >
            {pricingTiers.map((tier, i) => {
              const Icon = tier.icon;
              return (
                <motion.div
                  key={tier.name}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={cn(
                    "relative rounded-2xl border p-8 transition-all duration-300",
                    tier.highlighted
                      ? "border-[var(--color-gold)]/50 bg-surface shadow-xl shadow-[var(--color-gold)]/10 scale-[1.02] lg:scale-105"
                      : "border-border bg-surface hover:border-[var(--color-gold)]/30 hover:shadow-lg"
                  )}
                >
                  {/* Badge */}
                  {tier.badge && (
                    <div
                      className={cn(
                        "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold",
                        tier.highlighted
                          ? "bg-[var(--color-gold)] text-[var(--color-navy)]"
                          : "bg-purple-500 text-white"
                      )}
                    >
                      {tier.badge}
                    </div>
                  )}

                  {/* Header */}
                  <div className="mb-8">
                    <div
                      className={cn(
                        "mb-4 inline-flex rounded-2xl bg-gradient-to-br p-3",
                        tier.gradient
                      )}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-heading text-xl font-bold">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-text-muted">
                      {tier.subtitle}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm text-text-muted">Rs</span>
                      <span className="font-heading text-4xl font-bold">
                        {tier.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-text-muted">
                        {tier.period}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="mb-8 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start gap-3"
                      >
                        {feature.included ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        ) : (
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-text-muted/30" />
                        )}
                        <span
                          className={cn(
                            "text-sm",
                            feature.included
                              ? "text-text-secondary"
                              : "text-text-muted/50"
                          )}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href="/contact"
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
                      tier.highlighted
                        ? "bg-[var(--color-gold)] text-[var(--color-navy)] hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
                        : "border border-border bg-surface-muted text-foreground hover:border-[var(--color-gold)]/30 hover:text-[var(--color-gold)]"
                    )}
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* EMI note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm text-text-secondary">
              <Zap className="h-4 w-4 text-[var(--color-gold)]" />
              EMI & flexible installment options available. Annual plans get
              extra discount.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Comparison Table ─────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-surface-muted">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Compare
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Feature Comparison
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="overflow-x-auto rounded-2xl border border-border bg-surface"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left font-heading font-semibold text-text-muted">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">
                    Standard
                  </th>
                  <th className="px-6 py-4 text-center font-heading font-semibold text-[var(--color-gold)]">
                    Premium
                  </th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">
                    Elite
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={cn(
                      "border-b border-border/50 transition-colors hover:bg-surface-muted",
                      i === comparisonFeatures.length - 1 && "border-b-0"
                    )}
                  >
                    <td className="px-6 py-4 text-text-secondary">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.standard ? (
                        <Check className="mx-auto h-4 w-4 text-green-500" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-text-muted/30" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center bg-[var(--color-gold)]/5">
                      {row.premium ? (
                        <Check className="mx-auto h-4 w-4 text-green-500" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-text-muted/30" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.elite ? (
                        <Check className="mx-auto h-4 w-4 text-green-500" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-text-muted/30" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── What's Included ──────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              All Plans Include
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              What&apos;s Included
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {inclusions.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-[var(--color-gold)]/30"
                >
                  <div className="shrink-0 rounded-xl bg-[var(--color-gold)]/10 p-3 h-fit">
                    <Icon className="h-5 w-5 text-[var(--color-gold)]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Satisfaction Guarantee ────────────────────────────────── */}
      <section className="py-16 bg-surface-muted border-y border-border">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left"
          >
            <div className="shrink-0 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-5">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold mb-2">
                15-Day Satisfaction Guarantee
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                We are confident in our teaching. If you feel the coaching is not
                the right fit within 15 days, we will refund the remaining
                balance. No questions asked, no hassle.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQs about Fees ──────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Questions?
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Fee FAQs
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {feesFaqs.map((faq) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[var(--color-gold)]/8 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Still Have{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Questions?
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg text-white/60"
            >
              Chat with us on WhatsApp for instant fee details, batch timings,
              and enrollment information. We are happy to help.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent("Hi! I'd like to know more about the fee structure and available plans.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp for Fee Details
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-[var(--color-gold)]/50 hover:text-[var(--color-gold)]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
