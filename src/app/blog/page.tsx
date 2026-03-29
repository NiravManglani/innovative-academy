import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Blog - Commerce Education Tips & Career Guidance",
  description:
    "Expert articles on commerce education, board exam preparation, career guidance after 12th commerce, CA Foundation tips, and more from Innovative Academy Gandhidham.",
  keywords: [
    "commerce education blog Gandhidham",
    "12th commerce tips",
    "CA Foundation preparation blog",
    "commerce career guidance",
    "board exam tips commerce",
  ],
  openGraph: {
    title: "Blog | Innovative Academy Gandhidham",
    description:
      "Expert articles on commerce education, exam tips, and career guidance from Gandhidham's top coaching institute.",
    type: "website",
    url: "https://innovativeacademy.in/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/10 to-orange/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/10 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
            Insights & Guides
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Commerce{" "}
            <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
              Blog
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            Expert tips on board exam preparation, career guidance, and everything
            commerce students need to succeed.
          </p>
        </div>
      </section>

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      {/* Blog Grid */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-xl hover:shadow-[var(--color-gold)]/5"
              >
                {/* Category bar */}
                <div className="bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-navy-light)] px-6 py-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-gold)]">
                    <Tag className="h-3 w-3" />
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Meta */}
                  <div className="mb-3 flex items-center gap-4 text-xs text-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-heading text-lg font-bold leading-snug mb-3 group-hover:text-[var(--color-gold)] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {/* Description */}
                  <p className="flex-1 text-sm text-text-muted leading-relaxed line-clamp-3">
                    {post.description}
                  </p>

                  {/* Read More */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold)] transition-colors hover:text-[var(--color-gold-light)]"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Want Expert Guidance?
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Our blog shares a fraction of what we teach. Join Innovative Academy
            for the full experience.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
