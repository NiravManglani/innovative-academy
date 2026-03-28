"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Award,
  Calculator,
  TrendingUp,
  PieChart,
  Briefcase,
  Users,
  ClipboardCheck,
  MessageCircle,
  FileText,
  Heart,
  Lightbulb,
  PenTool,
  FileCheck,
  Trophy,
  ChevronDown,
  Clock,
  Calendar,
  Star,
  Phone,
  ArrowRight,
  CheckCircle2,
  Quote,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { academy as ACADEMY } from "@/data/academy";
import type { CourseDetail } from "./page";

// ─── Icon Map ────────────────────────────────────────────────────────────────

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  GraduationCap,
  Award,
  Calculator,
  TrendingUp,
  PieChart,
  Briefcase,
  Users,
  ClipboardCheck,
  MessageCircle,
  FileText,
  Heart,
  Lightbulb,
  PenTool,
  FileCheck,
  Trophy,
};

// ─── Accordion Item ──────────────────────────────────────────────────────────

function SyllabusAccordion({
  topic,
  subtopics,
  index,
}: {
  topic: string;
  subtopics: string[];
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="overflow-hidden rounded-xl border border-border bg-surface-elevated"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-surface-muted"
      >
        <span className="text-lg font-semibold text-text">{topic}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-gold transition-transform duration-300",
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
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 pb-5 pt-4">
              <ul className="space-y-2.5">
                {subtopics.map((sub) => (
                  <li key={sub} className="flex items-start gap-3 text-sm text-text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Course FAQ Accordion ────────────────────────────────────────────────────

function CourseFAQ({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="overflow-hidden rounded-xl border border-border bg-surface-elevated"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-surface-muted"
      >
        <span className="font-medium text-text pr-4">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-gold transition-transform duration-300",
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
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 pb-5 pt-4">
              <p className="text-sm leading-relaxed text-text-muted">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Main Client Component ───────────────────────────────────────────────────

export function CoursePageClient({ course }: { course: CourseDetail }) {
  const CourseIcon = iconMap[course.icon] || BookOpen;

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/8 to-orange/5 blur-3xl" />
          <div className="absolute -bottom-1/3 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/8 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            {/* Board Type Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold">
              <Sparkles className="h-4 w-4" />
              {course.boardType}
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {course.title}
            </h1>
            <p className="mt-4 text-lg text-gold/80">{course.subtitle}</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60">
              {course.fullDescription}
            </p>

            {/* Quick Stats */}
            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Clock className="h-4 w-4 text-gold" />
                {course.duration}
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Users className="h-4 w-4 text-gold" />
                {course.batchSize}
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Calendar className="h-4 w-4 text-gold" />
                {course.batches[0].days}
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the ${course.title} course at Innovative Academy. Could you share details?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-gold-light hover:shadow-gold"
              >
                Join This Course
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-all hover:border-gold/50 hover:text-gold"
              >
                <Phone className="h-4 w-4" />
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Syllabus Section ────────────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-text sm:text-4xl">
              What You&apos;ll{" "}
              <span className="text-gradient">Learn</span>
            </h2>
            <p className="mt-3 text-text-muted">
              Complete syllabus breakdown - every topic covered with depth and clarity
            </p>
          </motion.div>

          <div className="space-y-4">
            {course.syllabus.map((item, i) => (
              <SyllabusAccordion
                key={item.topic}
                topic={item.topic}
                subtopics={item.subtopics}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Batch Timings ───────────────────────────────────────── */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Batch Timings
            </h2>
            <p className="mt-3 text-white/50">
              Choose the batch that fits your schedule
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {course.batches.map((batch, i) => (
              <motion.div
                key={batch.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-gold">{batch.name}</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 text-white/70">
                    <Clock className="h-4 w-4 text-gold/60" />
                    <span>{batch.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <Calendar className="h-4 w-4 text-gold/60" />
                    <span>{batch.days}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Features Bento Grid ─────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-text sm:text-4xl">
              Why This Course{" "}
              <span className="text-gradient">Hits Different</span>
            </h2>
            <p className="mt-3 text-text-muted">
              Everything you need, nothing you don&apos;t
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {course.features.map((feature, i) => {
              const FeatureIcon = iconMap[feature.icon] || BookOpen;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group rounded-2xl border border-border bg-surface-elevated p-6 transition-all hover:border-gold/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
                    <FeatureIcon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-text">{feature.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Teaching Methodology ────────────────────────────────── */}
      <section className="bg-navy-light py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Our Teaching{" "}
              <span className="text-gradient">Method</span>
            </h2>
            <p className="mt-3 text-white/50">
              A proven 4-step approach that delivers results every time
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {course.methodology.map((step, i) => {
              const StepIcon = iconMap[step.icon] || Lightbulb;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
                    <StepIcon className="h-7 w-7 text-gold" />
                  </div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-widest text-gold/60">
                    Step {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/50">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Learning Outcomes + Who Should Join ─────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Learning Outcomes */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-text sm:text-3xl">
                Learning Outcomes
              </h2>
              <ul className="mt-6 space-y-4">
                {course.learningOutcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span className="text-text-muted">{outcome}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Who Should Join */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-text sm:text-3xl">
                Who Should Join?
              </h2>
              <ul className="mt-6 space-y-4">
                {course.whoShouldJoin.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span className="text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Testimonial Card */}
              <div className="mt-10 rounded-2xl border border-gold/20 bg-gold/5 p-6">
                <Quote className="mb-3 h-8 w-8 text-gold/40" />
                <p className="text-sm italic leading-relaxed text-text-light">
                  &ldquo;{course.testimonial.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-sm font-bold text-gold">
                    {course.testimonial.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text">
                      {course.testimonial.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <span>{course.testimonial.score}</span>
                      <span>|</span>
                      <span>{course.testimonial.year}</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            className="h-3 w-3 fill-gold text-gold"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Course FAQ ──────────────────────────────────────────── */}
      <section className="bg-surface-muted py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-text sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-text-muted">
              Got questions about {course.title}? We&apos;ve got answers.
            </p>
          </motion.div>

          <div className="space-y-4">
            {course.faqs.map((faq, i) => (
              <CourseFAQ
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ─────────────────────────────────────────── */}
      <section className="bg-navy py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Join{" "}
              <span className="text-gradient">{course.title}</span>?
            </h2>
            <p className="mt-4 text-lg text-white/60">
              Take the first step towards your commerce success. Enquire now and
              secure your seat in the next batch.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(`Hi! I want to join the ${course.title} course at Innovative Academy. Please share the details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-gold-light hover:shadow-gold"
              >
                WhatsApp to Enroll
              </a>
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-all hover:border-gold/50 hover:text-gold"
              >
                <Phone className="h-4 w-4" />
                {ACADEMY.phone.primary}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-all hover:border-gold/50 hover:text-gold"
              >
                Fill Enquiry Form
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
