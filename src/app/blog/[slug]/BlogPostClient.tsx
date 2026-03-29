"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Tag,
  ArrowRight,
  Share2,
  MessageCircle,
  Link2,
  CheckCircle2,
} from "lucide-react";
import { academy as ACADEMY } from "@/data/academy";
import type { BlogPost } from "@/data/blog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="font-heading text-xl font-bold mt-10 mb-4 text-foreground"
        >
          {trimmed.slice(4)}
        </h3>
      );
    } else if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={key++}
          className="font-heading text-2xl font-bold mt-12 mb-5 text-foreground sm:text-3xl"
        >
          {trimmed.slice(3)}
        </h2>
      );
    } else if (trimmed.startsWith("- **")) {
      const match = trimmed.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/);
      if (match) {
        elements.push(
          <li key={key++} className="ml-6 mb-2 text-text-secondary leading-relaxed list-disc">
            <strong className="text-foreground">{match[1]}</strong>
            {match[2] ? `: ${match[2]}` : ""}
          </li>
        );
      } else {
        elements.push(
          <li key={key++} className="ml-6 mb-2 text-text-secondary leading-relaxed list-disc">
            {trimmed.slice(2)}
          </li>
        );
      }
    } else if (trimmed.startsWith("- ")) {
      elements.push(
        <li key={key++} className="ml-6 mb-2 text-text-secondary leading-relaxed list-disc">
          {trimmed.slice(2)}
        </li>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      const text = trimmed.replace(/^\d+\.\s/, "");
      const boldMatch = text.match(/^\*\*(.+?)\*\*\s*[-:]+\s*(.*)$/);
      if (boldMatch) {
        elements.push(
          <li key={key++} className="ml-6 mb-2 text-text-secondary leading-relaxed list-decimal">
            <strong className="text-foreground">{boldMatch[1]}</strong> -- {boldMatch[2]}
          </li>
        );
      } else {
        elements.push(
          <li key={key++} className="ml-6 mb-2 text-text-secondary leading-relaxed list-decimal">
            {text}
          </li>
        );
      }
    } else {
      // Handle inline bold
      const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
      const rendered = parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      elements.push(
        <p key={key++} className="mb-4 text-text-secondary leading-relaxed">
          {rendered}
        </p>
      );
    }
  }

  return elements;
}

export function BlogPostClient({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const shareOnWhatsApp = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post.title);
    window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
  };

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/10 to-orange/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/10 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold text-[var(--color-gold)] mb-6">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-white/50">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      {/* Article Content */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="prose-custom"
          >
            {renderContent(post.content)}
          </motion.article>

          {/* Share Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex items-center gap-4 border-t border-border pt-8"
          >
            <span className="flex items-center gap-2 text-sm font-semibold text-text-muted">
              <Share2 className="h-4 w-4" />
              Share:
            </span>
            <button
              onClick={shareOnWhatsApp}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm font-medium transition-all hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm font-medium transition-all hover:border-[var(--color-gold)]/50 hover:bg-[var(--color-gold)]/10 hover:text-[var(--color-gold)]"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Copied!
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  Copy Link
                </>
              )}
            </button>
          </motion.div>

          {/* Keywords */}
          <div className="mt-8 flex flex-wrap gap-2">
            {post.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full bg-surface-muted px-3 py-1 text-xs text-text-muted"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-muted py-16 border-y border-border">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Want Expert Guidance?{" "}
            <span className="text-[var(--color-gold)]">Join Innovative Academy</span>
          </h2>
          <p className="mt-4 text-text-muted">
            Our blog is just a taste of what we teach. Get personalized coaching,
            weekly tests, and mentorship from experienced faculty in Gandhidham.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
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
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-semibold transition-all hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-heading text-2xl font-bold mb-10 text-center sm:text-3xl">
              More Articles You Might Like
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-lg"
                >
                  <div className="bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-navy-light)] px-5 py-2.5">
                    <span className="text-xs font-medium text-[var(--color-gold)]">
                      {related.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center gap-3 text-xs text-text-muted">
                      <span>
                        {new Date(related.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span>{related.readTime}</span>
                    </div>
                    <h3 className="font-heading text-base font-bold leading-snug group-hover:text-[var(--color-gold)] transition-colors">
                      {related.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-text-muted leading-relaxed line-clamp-2">
                      {related.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-gold)]">
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
