"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Target,
  Users,
  Calendar,
  Star,
  Quote,
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Award,
  Sparkles,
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
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Toppers Data ───────────────────────────────────────────────────────────

const allToppers = [
  {
    name: "Kavya Joshi",
    score: "98%",
    board: "GSEB",
    year: "2024",
    subject: "Accounts",
    quote:
      "The way concepts are taught here made even the toughest topics feel easy. Forever grateful!",
  },
  {
    name: "Priya Sharma",
    score: "97%",
    board: "GSEB",
    year: "2024",
    subject: "Commerce",
    quote:
      "Weekly tests were game-changers. I walked into my board exam with zero fear.",
  },
  {
    name: "Arjun Patel",
    score: "95%",
    board: "CBSE",
    year: "2024",
    subject: "Commerce",
    quote:
      "Switching to Innovative was the best decision. My conceptual clarity improved dramatically.",
  },
  {
    name: "Meera Thakkar",
    score: "96%",
    board: "GSEB",
    year: "2024",
    subject: "Accounts",
    quote:
      "Small batches meant all my doubts got solved on the spot. That personal attention matters.",
  },
  {
    name: "Sneha Mehta",
    score: "96%",
    board: "GSEB",
    year: "2023",
    subject: "Commerce",
    quote:
      "From average to topper -- Innovative Academy made it happen with consistent guidance.",
  },
  {
    name: "Rohan Desai",
    score: "94%",
    board: "CBSE",
    year: "2023",
    subject: "Commerce",
    quote:
      "The teaching approach here is truly different. They teach you to think, not memorize.",
  },
  {
    name: "Ananya Vyas",
    score: "95%",
    board: "GSEB",
    year: "2023",
    subject: "Accounts",
    quote:
      "I was struggling with Accounts before joining. Now it is my strongest subject!",
  },
  {
    name: "Harsh Modi",
    score: "93%",
    board: "GSEB",
    year: "2023",
    subject: "Commerce",
    quote:
      "Fantastic faculty and amazing environment. Could not have done it without them.",
  },
  {
    name: "Aditya Shah",
    score: "93%",
    board: "CBSE",
    year: "2022",
    subject: "Commerce",
    quote:
      "The structured weekly testing kept me on track the entire year. Highly recommend.",
  },
  {
    name: "Diya Parikh",
    score: "92%",
    board: "GSEB",
    year: "2022",
    subject: "Commerce",
    quote:
      "What makes Innovative special is they care about each student individually.",
  },
  {
    name: "Raj Kothari",
    score: "91%",
    board: "GSEB",
    year: "2022",
    subject: "Accounts",
    quote:
      "I went from barely passing to 91%. This academy genuinely transforms students.",
  },
  {
    name: "Nisha Chauhan",
    score: "94%",
    board: "CBSE",
    year: "2022",
    subject: "Commerce",
    quote:
      "Real-world examples made everything click. Commerce suddenly became my favourite.",
  },
];

const years = ["All", "2024", "2023", "2022"];
const boards = ["All", "GSEB", "CBSE"];

// ─── Score Distribution Data ────────────────────────────────────────────────

const scoreDistribution = [
  { range: "95-100%", percentage: 25, count: 32 },
  { range: "90-95%", percentage: 40, count: 51 },
  { range: "85-90%", percentage: 22, count: 28 },
  { range: "80-85%", percentage: 10, count: 13 },
  { range: "Below 80%", percentage: 3, count: 4 },
];

// ─── Success Stories ────────────────────────────────────────────────────────

const successStories = [
  {
    name: "Karan Joshi",
    before: "72%",
    after: "91%",
    story:
      "Switched from a large coaching center where he was just a number. With personalized attention and structured practice, he jumped 19 percentage points.",
    year: "2023",
  },
  {
    name: "Priti Agarwal",
    before: "65%",
    after: "88%",
    story:
      "Had almost given up on Accounts. Our concept-first approach reignited her interest and completely transformed her understanding.",
    year: "2024",
  },
  {
    name: "Vivek Pandey",
    before: "78%",
    after: "95%",
    story:
      "Was scoring well but lacked exam strategy. Weekly mock tests and time management training pushed him into the topper bracket.",
    year: "2024",
  },
];

// ─── Animated Counter ───────────────────────────────────────────────────────

function AnimatedStat({
  value,
  suffix,
  label,
  icon: Icon,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="text-center"
    >
      <div className="mx-auto mb-3 inline-flex rounded-2xl bg-[var(--color-gold)]/10 p-3">
        <Icon className="h-6 w-6 text-[var(--color-gold)]" />
      </div>
      <motion.div
        className="font-heading text-3xl font-bold text-[var(--color-gold)] sm:text-4xl"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        {isInView ? value : 0}
        {suffix}
      </motion.div>
      <span className="mt-1 block text-sm text-white/50">{label}</span>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function ResultsClient() {
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedBoard, setSelectedBoard] = useState("All");

  const filteredToppers = allToppers.filter((t) => {
    if (selectedYear !== "All" && t.year !== selectedYear) return false;
    if (selectedBoard !== "All" && t.board !== selectedBoard) return false;
    return true;
  });

  return (
    <div className="relative overflow-hidden">
      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy)] via-[var(--color-navy-light)] to-[var(--color-navy)]" />
          <div className="absolute top-1/4 right-1/3 h-80 w-80 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 h-64 w-64 rounded-full bg-[var(--color-gold)]/8 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
              Proven Track Record
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              The{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Scoreboard
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl">
              Numbers don&apos;t lie. Here&apos;s the proof that our teaching
              methodology consistently delivers outstanding results.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Results' }]} />

      {/* ── Stats Banner ─────────────────────────────────────────── */}
      <section className="bg-navy-light border-y border-white/5 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            <AnimatedStat
              value={100}
              suffix="%"
              label="Top Scorer"
              icon={Trophy}
            />
            <AnimatedStat
              value={500}
              suffix="+"
              label="Students Coached"
              icon={Users}
            />
            <AnimatedStat
              value={95}
              suffix="%+"
              label="Average Score"
              icon={Target}
            />
            <AnimatedStat
              value={8}
              suffix="+"
              label="Years of Results"
              icon={Calendar}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Toppers Section ──────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Our Toppers
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Star Performers
            </h2>
            <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
              Meet the students who aced their exams with Innovative Academy&apos;s guidance.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex flex-wrap items-center justify-center gap-6"
          >
            {/* Year tabs */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mr-2">
                Year:
              </span>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                    selectedYear === year
                      ? "bg-[var(--color-gold)] text-[var(--color-navy)]"
                      : "border border-border text-text-secondary hover:border-[var(--color-gold)]/30 hover:text-[var(--color-gold)]"
                  )}
                >
                  {year}
                </button>
              ))}
            </div>

            {/* Board tabs */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mr-2">
                Board:
              </span>
              {boards.map((board) => (
                <button
                  key={board}
                  onClick={() => setSelectedBoard(board)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                    selectedBoard === board
                      ? "bg-[var(--color-gold)] text-[var(--color-navy)]"
                      : "border border-border text-text-secondary hover:border-[var(--color-gold)]/30 hover:text-[var(--color-gold)]"
                  )}
                >
                  {board}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Topper Cards */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredToppers.map((topper, i) => (
                <motion.div
                  key={`${topper.name}-${topper.year}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-xl hover:shadow-[var(--color-gold)]/5"
                >
                  {/* Score badge */}
                  <div className="absolute -top-3 -right-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-gold-dark)] shadow-lg">
                    <span className="text-xs font-bold text-[var(--color-navy)]">
                      {topper.score}
                    </span>
                  </div>

                  {/* Avatar placeholder */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-gold)]/10">
                    <GradCapIcon className="h-6 w-6 text-[var(--color-gold)]" />
                  </div>

                  <h3 className="font-heading text-lg font-bold">
                    {topper.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                    <span className="rounded-full bg-surface-muted px-2 py-0.5">
                      {topper.board}
                    </span>
                    <span>{topper.year}</span>
                    <span>|</span>
                    <span>{topper.subject}</span>
                  </div>

                  {topper.quote && (
                    <div className="mt-4 flex gap-2">
                      <Quote className="h-4 w-4 shrink-0 text-[var(--color-gold)]/50 mt-0.5" />
                      <p className="text-sm text-text-secondary italic leading-relaxed">
                        {topper.quote}
                      </p>
                    </div>
                  )}

                  {/* Stars */}
                  <div className="mt-4 flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="h-3.5 w-3.5 fill-[var(--color-gold)] text-[var(--color-gold)]"
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredToppers.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center"
            >
              <p className="text-text-muted">
                No toppers found for the selected filters. Try adjusting your
                selection.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Score Distribution ───────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-surface-muted">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Distribution
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Score Distribution
            </h2>
            <p className="mt-4 text-text-secondary">
              Where our students land across the scoring spectrum (2024 batch).
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            {scoreDistribution.map((item, i) => (
              <motion.div
                key={item.range}
                variants={fadeUp}
                custom={i}
                className="flex items-center gap-4"
              >
                <span className="w-24 text-right text-sm font-medium text-text-secondary shrink-0">
                  {item.range}
                </span>
                <div className="flex-1 h-10 rounded-full bg-surface border border-border overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] flex items-center justify-end pr-3"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: i * 0.15,
                      ease: [0.22, 1, 0.36, 1] as const,
                    }}
                  >
                    <span className="text-xs font-bold text-[var(--color-navy)]">
                      {item.count}
                    </span>
                  </motion.div>
                </div>
                <span className="w-12 text-sm font-semibold text-[var(--color-gold)]">
                  {item.percentage}%
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Success Stories ──────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
              Transformations
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Success Stories
            </h2>
            <p className="mt-4 text-white/50 max-w-2xl mx-auto">
              Real transformations. Real students. Real results.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-8 md:grid-cols-3"
          >
            {successStories.map((story, i) => (
              <motion.div
                key={story.name}
                variants={fadeUp}
                custom={i}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 glass transition-all duration-300 hover:border-[var(--color-gold)]/30"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-white/40 uppercase tracking-wider">
                      Before
                    </span>
                    <span className="font-heading text-2xl font-bold text-red-400">
                      {story.before}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-[var(--color-gold)]" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-white/40 uppercase tracking-wider">
                      After
                    </span>
                    <span className="font-heading text-2xl font-bold text-green-400">
                      {story.after}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold mb-1">
                  {story.name}
                </h3>
                <span className="text-xs text-white/40">Batch of {story.year}</span>
                <p className="mt-4 text-sm text-white/60 leading-relaxed">
                  {story.story}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp}>
              <Sparkles className="mx-auto h-10 w-10 text-[var(--color-gold)] mb-6" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Your Name Could Be{" "}
              <span className="text-[var(--color-gold)]">Next</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg text-text-secondary"
            >
              Join the academy that has been producing toppers and
              transforming commerce students in Gandhidham since 2016.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
              >
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(ACADEMY.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-semibold transition-all hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-600"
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

// ─── Simple Graduation Cap Icon (inline) ────────────────────────────────────

function GradCapIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
    </svg>
  );
}
