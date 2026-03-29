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
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { academy as ACADEMY } from "@/data/academy";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ─── Icon Map ────────────────────────────────────────────────────────────────

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  GraduationCap,
  Award,
  Calculator,
  TrendingUp,
  PieChart,
  Briefcase,
};

// ─── Courses Data ────────────────────────────────────────────────────────────

const allCourses = [
  {
    slug: "11th-commerce",
    title: "11th Commerce",
    subtitle: "Foundation arc begins",
    description:
      "Build your commerce foundation the right way. Accounts, Economics, and Business Studies taught with clarity that sticks.",
    icon: "BookOpen",
    gradient: "from-teal-500 to-teal-600",
    category: "class-11-12",
  },
  {
    slug: "12th-commerce",
    title: "12th Commerce",
    subtitle: "Board-ready, stress-free",
    description:
      "Board prep that actually works. Master every concept, ace every paper, walk in confident.",
    icon: "GraduationCap",
    gradient: "from-teal-400 to-teal-500",
    category: "class-11-12",
  },
  {
    slug: "ca-foundation",
    title: "CA Foundation",
    subtitle: "The grind starts here",
    description:
      "Your CA journey starts here. Rigorous, structured prep for India's toughest professional exam.",
    icon: "Award",
    gradient: "from-emerald-400 to-teal-600",
    category: "professional",
  },
  {
    slug: "accountancy",
    title: "Accountancy Mastery",
    subtitle: "Numbers don't lie",
    description:
      "From journal entries to final accounts - master accountancy with real-world examples and practice.",
    icon: "Calculator",
    gradient: "from-blue-400 to-indigo-600",
    category: "subjects",
  },
  {
    slug: "economics",
    title: "Economics Deep Dive",
    subtitle: "Supply meets demand",
    description:
      "Micro and Macro economics explained so well, you'll actually enjoy studying them. No cap.",
    icon: "TrendingUp",
    gradient: "from-purple-400 to-violet-600",
    category: "subjects",
  },
  {
    slug: "business-studies",
    title: "Business Studies",
    subtitle: "Think like a CEO",
    description:
      "Management principles, marketing, finance - understand business the way it actually works.",
    icon: "Briefcase",
    gradient: "from-rose-400 to-pink-600",
    category: "subjects",
  },
  {
    slug: "statistics",
    title: "Statistics & Maths",
    subtitle: "Data goes brr",
    description:
      "Probability, correlation, index numbers - we make stats click, not confuse.",
    icon: "PieChart",
    gradient: "from-teal-400 to-blue-600",
    category: "subjects",
  },
];

const categories = [
  { key: "all", label: "All Courses" },
  { key: "class-11-12", label: "Class 11-12" },
  { key: "professional", label: "Professional" },
  { key: "subjects", label: "Subjects" },
];

// ─── Client Component ────────────────────────────────────────────────────────

export function CoursesPageClient() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? allCourses
      : allCourses.filter((c) => c.category === activeCategory);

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
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold mb-6">
              <Sparkles className="h-4 w-4" />
              7 Courses. Infinite Possibilities.
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Pick Your{" "}
              <span className="text-gradient">Path</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
              Whether you&apos;re starting 11th Commerce or gunning for CA Foundation,
              we&apos;ve got the roadmap. Expert faculty, small batches, and results
              that speak louder than promises.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Courses' }]} />

      {/* ── Filter Tabs + Grid ──────────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filter Tabs */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  activeCategory === cat.key
                    ? "bg-gold text-navy shadow-gold"
                    : "border border-border bg-surface-elevated text-text-muted hover:border-gold/50 hover:text-gold"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((course, i) => {
                const Icon = iconMap[course.icon] || BookOpen;
                return (
                  <motion.div
                    key={course.slug}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <Link
                      href={`/courses/${course.slug}`}
                      className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-surface-elevated p-1 transition-all duration-300 hover:border-gold/40 hover:shadow-xl"
                    >
                      {/* Gradient border glow on hover */}
                      <div
                        className={cn(
                          "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 blur-sm",
                          course.gradient
                        )}
                      />

                      <div className="relative flex h-full flex-col rounded-xl bg-surface-elevated p-6 sm:p-8">
                        {/* Icon */}
                        <div
                          className={cn(
                            "mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg",
                            course.gradient
                          )}
                        >
                          <Icon className="h-7 w-7" />
                        </div>

                        {/* Title & Subtitle */}
                        <h3 className="text-xl font-bold text-text">
                          {course.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-gold">
                          {course.subtitle}
                        </p>

                        {/* Description */}
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                          {course.description}
                        </p>

                        {/* Explore Link */}
                        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-gold transition-colors group-hover:text-gold-light">
                          Explore Course
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center text-text-muted"
            >
              No courses found in this category.
            </motion.p>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ──────────────────────────────────────────── */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Not sure which course is right?
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Talk to us. We&apos;ll help you figure out the best path based on your
            goals, board, and timeline.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(ACADEMY.whatsappMessage)}`}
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
              Call {ACADEMY.phone.primary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
