"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  Gem,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
  Users,
  BookOpen,
  Target,
  Clock,
  Award,
  HeartHandshake,
  ArrowRight,
  MessageCircle,
  Sparkles,
  GraduationCap,
  CheckCircle2,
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

function SectionHeading({
  label,
  title,
  description,
  center = true,
}: {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn("mb-16", center && "text-center")}
    >
      <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
        {label}
      </span>
      <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-lg text-text-secondary mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}

// ─── Timeline Data ──────────────────────────────────────────────────────────

const milestones = [
  {
    year: "2016",
    title: "The Beginning",
    description:
      "Founded with a single classroom and a vision to make quality commerce education accessible in Gandhidham.",
  },
  {
    year: "2017",
    title: "First Batch Graduates",
    description:
      "Our inaugural batch achieves outstanding board results, setting the tone for years to come.",
  },
  {
    year: "2019",
    title: "First 100% Scorer",
    description:
      "A landmark moment as our student scores 100% in Accounts, proving our methodology works.",
  },
  {
    year: "2022",
    title: "500+ Students Milestone",
    description:
      "Crossed 500 students coached with consistently high averages across all batches.",
  },
  {
    year: "2024",
    title: "CA Foundation & Expansion",
    description:
      "Expanded into CA Foundation, CS, and CMA coaching. New state-of-the-art classroom facility opened.",
  },
];

// ─── Values Data ────────────────────────────────────────────────────────────

const values = [
  {
    icon: Gem,
    title: "Quality",
    description:
      "No shortcuts. Every concept taught with depth, clarity, and real-world context.",
    gradient: "from-teal-500 to-teal-400",
  },
  {
    icon: ShieldCheck,
    title: "Honesty",
    description:
      "Transparent results, honest feedback, and genuine care for every student's progress.",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    icon: TrendingUp,
    title: "Results",
    description:
      "Consistent 90%+ averages and board toppers every single year since inception.",
    gradient: "from-blue-500 to-teal-400",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Modern teaching methods, engaging content, and tech-enabled learning experiences.",
    gradient: "from-purple-500 to-pink-400",
  },
];

// ─── Why Choose Us Data ─────────────────────────────────────────────────────

const whyChooseUs = [
  {
    icon: Users,
    title: "Small Batches",
    description: "15-20 students max. Every doubt gets resolved, every student gets noticed.",
  },
  {
    icon: BookOpen,
    title: "Concept-First Teaching",
    description: "We teach the 'why' before the 'how'. Understanding beats memorization.",
  },
  {
    icon: Target,
    title: "Weekly Assessments",
    description: "Regular testing keeps you sharp and exam-ready throughout the year.",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Morning and evening batches to fit your school schedule perfectly.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "8+ years of consistent results with 95%+ average scores.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Mentorship",
    description: "One-on-one guidance for career planning, study strategies, and beyond.",
  },
];

// ─── Animated Counter ───────────────────────────────────────────────────────

function AnimatedCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="text-center"
    >
      <motion.span
        className="block font-heading text-4xl font-bold text-[var(--color-gold)] sm:text-5xl"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        {isInView ? value : 0}
        {suffix}
      </motion.span>
      <span className="mt-1 block text-sm text-text-secondary">{label}</span>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function AboutClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-100px" });

  return (
    <div className="relative overflow-hidden">
      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-navy overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy)] via-[var(--color-navy-light)] to-[var(--color-navy)]" />
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-[var(--color-gold)]/8 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-navy)_70%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
              Est. 2016
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              The Origin{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Story
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
              How a passion for teaching commerce turned into Gandhidham&apos;s
              most trusted coaching academy.
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="mt-12"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="mx-auto h-14 w-8 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
              <motion.div
                className="h-2 w-2 rounded-full bg-[var(--color-gold)]"
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />

      {/* ── Founder / Story Section ──────────────────────────────── */}
      <section className="relative py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            {/* Image placeholder */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-navy-light)] overflow-hidden border border-border">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                  <div className="rounded-full bg-[var(--color-gold)]/10 p-6">
                    <GraduationCap className="h-16 w-16 text-[var(--color-gold)]" />
                  </div>
                  <span className="font-heading text-lg font-semibold text-white/80">
                    Innovative Academy
                  </span>
                  <span className="text-sm text-white/40">Gandhidham, Kutch</span>
                </div>
              </div>
              {/* Decorative gold corner */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-2xl border-2 border-[var(--color-gold)]/20" />
              <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-2xl border-2 border-[var(--color-gold)]/20" />
            </motion.div>

            {/* Story content */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.span
                variants={fadeUp}
                className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4"
              >
                Our Story
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Born from a{" "}
                <span className="text-[var(--color-gold)]">Simple Belief</span>
              </motion.h2>
              <motion.div variants={fadeUp} className="mt-6 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  In 2016, in a small classroom in Gandhidham, Innovative Academy
                  was born from a conviction that commerce education in Kutch
                  deserved better. Students were traveling hours to Rajkot and
                  Ahmedabad for quality coaching. We asked ourselves: why
                  can&apos;t world-class commerce education exist right here?
                </p>
                <p>
                  Starting with just a handful of students and a whiteboard,
                  we built something different. Not a factory that churns out rote
                  learners, but a place where concepts click, doubts are welcome,
                  and every student is seen. Where Accounts isn&apos;t scary,
                  Economics is fascinating, and Business Studies feels relevant.
                </p>
                <p>
                  Eight years and 500+ students later, that small classroom has
                  grown into Gandhidham&apos;s most trusted commerce coaching
                  institute. Our students don&apos;t just score well -- they
                  understand their subjects deeply enough to build careers on
                  that foundation.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
                >
                  Join the Academy
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ─────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-surface-muted">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Purpose"
            title="Mission & Vision"
            description="The north star that guides everything we do at Innovative Academy."
          />

          <div className="grid gap-8 md:grid-cols-2">
            {/* Mission Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="group relative rounded-2xl border border-border bg-surface/60 p-8 lg:p-10 glass transition-all duration-500 hover:border-[var(--color-gold)]/30 hover:shadow-xl hover:shadow-[var(--color-gold)]/5"
            >
              <div className="mb-6 inline-flex rounded-xl bg-gradient-to-br from-[var(--color-gold)]/20 to-[var(--color-gold)]/5 p-3">
                <Target className="h-7 w-7 text-[var(--color-gold)]" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                To deliver commerce education that is conceptually deep,
                practically relevant, and genuinely enjoyable. We aim to make
                every student in Gandhidham and Kutch confident enough to
                compete at any level -- be it board exams, CA Foundation, or
                beyond.
              </p>
              {/* Corner accent */}
              <div className="absolute top-0 right-0 h-16 w-16 border-t-2 border-r-2 border-[var(--color-gold)]/20 rounded-tr-2xl transition-colors group-hover:border-[var(--color-gold)]/40" />
            </motion.div>

            {/* Vision Card */}
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="group relative rounded-2xl border border-border bg-surface/60 p-8 lg:p-10 glass transition-all duration-500 hover:border-[var(--color-gold)]/30 hover:shadow-xl hover:shadow-[var(--color-gold)]/5"
            >
              <div className="mb-6 inline-flex rounded-xl bg-gradient-to-br from-[var(--color-gold)]/20 to-[var(--color-gold)]/5 p-3">
                <Sparkles className="h-7 w-7 text-[var(--color-gold)]" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                To become the benchmark for commerce coaching in Gujarat --
                an institution where students from across the region come not
                just for results, but for a transformative learning experience
                that shapes their thinking, career, and confidence for life.
              </p>
              {/* Corner accent */}
              <div className="absolute bottom-0 left-0 h-16 w-16 border-b-2 border-l-2 border-[var(--color-gold)]/20 rounded-bl-2xl transition-colors group-hover:border-[var(--color-gold)]/40" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Academy Values ───────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="What We Stand For"
            title="Our Core Values"
            description="Four pillars that define every decision, every class, every interaction."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative rounded-2xl border border-border bg-surface p-8 text-center transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-xl hover:shadow-[var(--color-gold)]/5"
                >
                  <div
                    className={cn(
                      "mx-auto mb-6 inline-flex rounded-2xl bg-gradient-to-br p-4",
                      value.gradient,
                      "opacity-90"
                    )}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-navy text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Milestones
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Our Journey So Far
            </h2>
          </motion.div>

          <div ref={timelineRef} className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-px">
              <motion.div
                className="w-full bg-gradient-to-b from-[var(--color-gold)] to-[var(--color-gold)]/30 origin-top"
                initial={{ scaleY: 0 }}
                animate={timelineInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] as const }}
                style={{ height: "100%" }}
              />
            </div>

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className={cn(
                    "relative flex items-start gap-8 md:gap-0",
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--color-gold)] bg-navy">
                      <div className="h-3 w-3 rounded-full bg-[var(--color-gold)]" />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={cn(
                      "ml-16 md:ml-0 md:w-1/2",
                      i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    )}
                  >
                    <span className="font-heading text-sm font-bold text-[var(--color-gold)]">
                      {milestone.year}
                    </span>
                    <h3 className="mt-1 font-heading text-xl font-bold">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Banner ─────────────────────────────────────────── */}
      <section className="py-16 bg-surface-muted border-y border-border">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            <AnimatedCounter value={500} suffix="+" label="Students Coached" />
            <AnimatedCounter value={8} suffix="+" label="Years of Excellence" />
            <AnimatedCounter value={95} suffix="%+" label="Average Score" />
            <AnimatedCounter value={4.9} suffix="/5" label="Google Rating" />
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="The Advantage"
            title="Why Choose Innovative?"
            description="Here's what makes us different from every other coaching class."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whyChooseUs.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[var(--color-gold)]/10 p-3 transition-colors group-hover:bg-[var(--color-gold)]/20">
                    <Icon className="h-6 w-6 text-[var(--color-gold)]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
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
              Ready to Write{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Your Story?
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg text-white/60"
            >
              Join the academy that has been transforming commerce students in
              Gandhidham since 2016. Your success story starts here.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(ACADEMY.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
