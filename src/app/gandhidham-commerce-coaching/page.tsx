import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Star,
  Users,
  Award,
  TrendingUp,
  BookOpen,
  Target,
  ChevronDown,
} from "lucide-react";
import { academy as ACADEMY } from "@/data/academy";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Best Commerce Coaching in Gandhidham, Kutch | Innovative Academy",
  description:
    "Looking for the best commerce coaching in Gandhidham? Innovative Academy offers expert coaching for 11th, 12th Commerce, CA Foundation with 95%+ average scores. Small batches, proven results.",
  keywords: [
    "commerce coaching Gandhidham",
    "best coaching in Gandhidham",
    "tuition classes Gandhidham Kutch",
    "commerce classes Gandhidham",
    "11th 12th commerce coaching Gandhidham",
    "CA Foundation coaching Gandhidham",
    "best tuition in Gandhidham",
    "coaching institute Gandhidham Kutch",
  ],
  openGraph: {
    title: "Best Commerce Coaching in Gandhidham | Innovative Academy",
    description:
      "Gandhidham's top-rated commerce coaching institute. Expert CA Foundation, 11th & 12th Commerce coaching with 95%+ average scores.",
    type: "website",
    url: "https://innovativeacademy.in/gandhidham-commerce-coaching",
  },
  alternates: {
    canonical: "https://innovativeacademy.in/gandhidham-commerce-coaching",
  },
};

const localFaqs = [
  {
    question: "Where is Innovative Academy located in Gandhidham?",
    answer:
      "Innovative Academy is located near Bus Station, Plot No. 45, Gandhidham, Kutch, Gujarat 370201. We are easily accessible from all areas of Gandhidham and Adipur.",
  },
  {
    question: "What courses do you offer for commerce students in Gandhidham?",
    answer:
      "We offer comprehensive coaching for 11th Commerce, 12th Commerce (both GSEB and CBSE), CA Foundation, and individual subjects like Accountancy, Economics, Business Studies, and Statistics.",
  },
  {
    question: "What are the batch sizes at Innovative Academy Gandhidham?",
    answer:
      "We maintain small batch sizes of 15-20 students to ensure every student receives personal attention. This is one of our key differentiators from larger coaching centers.",
  },
  {
    question: "What are the class timings?",
    answer:
      "We offer multiple batch timings including morning and evening batches. Classes run Monday to Saturday. Contact us for the latest batch schedule.",
  },
  {
    question: "Do students from Adipur also attend Innovative Academy?",
    answer:
      "Yes, many of our students come from Adipur, Anjar, and surrounding areas of Kutch. Our location in Gandhidham is conveniently accessible from these nearby towns.",
  },
  {
    question: "What results have Gandhidham students achieved at Innovative Academy?",
    answer:
      "Our students consistently score 90%+ in board exams. We have produced multiple district toppers, and our CA Foundation students have an excellent first-attempt clearance rate.",
  },
];

const advantages = [
  {
    icon: Users,
    title: "Small Batches of 15-20 Students",
    description:
      "Unlike large coaching factories, we keep batches small so every student gets noticed. Your doubts matter, and they get resolved in real time.",
  },
  {
    icon: Award,
    title: "Proven Results Since 2016",
    description:
      "8+ years of consistent results with 95%+ average scores. Our students do not just pass -- they top their boards.",
  },
  {
    icon: BookOpen,
    title: "Concept-First Teaching",
    description:
      "We teach the 'why' before the 'how'. Understanding beats memorization every time, especially in commerce subjects.",
  },
  {
    icon: Target,
    title: "Weekly Testing System",
    description:
      "40+ chapter tests per year keep students sharp and exam-ready. No surprises when board exams arrive.",
  },
  {
    icon: TrendingUp,
    title: "CA Foundation Integration",
    description:
      "For students aiming at CA, we build the foundation during 11th-12th itself, giving them a significant head start.",
  },
  {
    icon: Star,
    title: "4.9 Google Rating",
    description:
      "Our students and parents trust us. A 4.9 rating from real reviews reflects the genuine impact we create.",
  },
];

const successStories = [
  {
    name: "Kavya J.",
    score: "98%",
    text: "Scored 98% in GSEB board exams. Now pursuing CA Foundation with a strong base built at Innovative Academy.",
  },
  {
    name: "Arjun P.",
    score: "95%",
    text: "Switched from a large coaching center and improved from 78% to 95% in just one year.",
  },
  {
    name: "Priya M.",
    score: "CA Foundation Cleared",
    text: "Cleared CA Foundation in first attempt. The structured approach at Innovative Academy made the difference.",
  },
];

export default function GandhidhamCommerceCoachingPage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://innovativeacademy.in/gandhidham-commerce-coaching",
    name: "Innovative Academy - Commerce Coaching Gandhidham",
    description:
      "Best commerce coaching institute in Gandhidham, Kutch offering expert coaching for 11th, 12th Commerce (GSEB/CBSE) and CA Foundation with proven results.",
    url: "https://innovativeacademy.in",
    telephone: ACADEMY.phone.primaryRaw,
    email: ACADEMY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Bus Station, Plot No. 45",
      addressLocality: "Gandhidham",
      addressRegion: "Gujarat",
      postalCode: "370201",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.0753",
      longitude: "70.1337",
    },
    areaServed: [
      { "@type": "City", name: "Gandhidham" },
      { "@type": "City", name: "Adipur" },
      { "@type": "City", name: "Anjar" },
      {
        "@type": "AdministrativeArea",
        name: "Kutch District",
      },
    ],
    priceRange: "$$",
    image: "https://innovativeacademy.in/og-image.jpg",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      ratingCount: "120",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />

      <div className="relative overflow-hidden">
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-gold/10 to-orange/5 blur-3xl" />
            <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue/10 to-transparent blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
              <MapPin className="h-3.5 w-3.5" />
              Gandhidham, Kutch
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Commerce Coaching in{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Gandhidham
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
              The most trusted commerce coaching institute in Gandhidham and Kutch.
              Expert faculty, small batches, and results that speak for themselves.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent("Hi! I'm looking for commerce coaching in Gandhidham. Can you share details?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-green-400/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Commerce Coaching in Gandhidham" },
          ]}
        />

        {/* Commerce Education Landscape */}
        <section className="bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="font-heading text-3xl font-bold mb-6 sm:text-4xl text-center">
              Commerce Education in Gandhidham
            </h2>
            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>
                Gandhidham, the commercial hub of Kutch district, has a growing demand
                for quality commerce education. With thousands of students choosing the
                commerce stream each year, the need for specialized coaching that goes
                beyond textbook teaching has never been greater.
              </p>
              <p>
                For years, students from Gandhidham and surrounding areas like Adipur
                and Anjar had to travel to larger cities like Rajkot or Ahmedabad for
                quality commerce coaching. Innovative Academy was founded to change
                that -- bringing expert-level commerce education right here to
                Gandhidham.
              </p>
              <p>
                Since 2016, we have coached over 500 students, with a consistent
                average score above 95% in board examinations. Our approach combines
                concept-first teaching with rigorous weekly testing, creating
                students who do not just score well but truly understand their
                subjects.
              </p>
            </div>
          </div>
        </section>

        {/* Why Innovative Academy */}
        <section className="bg-surface-muted py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
                Why Choose Us
              </span>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Why Innovative Academy is Gandhidham&apos;s Top Choice
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {advantages.map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-[var(--color-gold)]/30 hover:shadow-lg"
                  >
                    <div className="mb-5 inline-flex rounded-xl bg-[var(--color-gold)]/10 p-3">
                      <Icon className="h-6 w-6 text-[var(--color-gold)]" />
                    </div>
                    <h3 className="font-heading text-lg font-bold mb-2">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {adv.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* What Sets Us Apart (Generic Comparison) */}
        <section className="bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="font-heading text-3xl font-bold mb-10 text-center sm:text-4xl">
              How We Compare to Other Coaching Options
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-4 text-left font-heading font-semibold text-text-muted">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center font-heading font-semibold text-[var(--color-gold)]">
                      Innovative Academy
                    </th>
                    <th className="px-6 py-4 text-center font-heading font-semibold text-text-muted">
                      Typical Large Centers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {[
                    ["Batch Size", "15-20 Students", "50-100+ Students"],
                    ["Weekly Tests", "40+ per year", "5-10 per year"],
                    ["Doubt Resolution", "Same-day in class", "Limited or separate session"],
                    ["Board Coverage", "GSEB + CBSE", "Usually one board"],
                    ["CA Foundation Prep", "Integrated", "Separate enrollment required"],
                    ["Progress Tracking", "Individual monthly reports", "Rare or generic"],
                    ["Faculty Experience", "8+ years specialized", "Varies widely"],
                  ].map(([feature, us, them]) => (
                    <tr key={feature} className="hover:bg-surface-muted transition-colors">
                      <td className="px-6 py-4 text-text-secondary">{feature}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                          <CheckCircle2 className="h-4 w-4" />
                          {us}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-text-muted">
                        {them}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Student Success Stories */}
        <section className="bg-navy py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
                Success Stories
              </span>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Gandhidham Students Who Excelled
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {successStories.map((story) => (
                <div
                  key={story.name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-8"
                >
                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[var(--color-gold)] text-[var(--color-gold)]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed mb-4">
                    {story.text}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold">{story.name}</span>
                    <span className="rounded-full bg-[var(--color-gold)]/20 px-3 py-1 text-xs font-bold text-[var(--color-gold)]">
                      {story.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local FAQs */}
        <section className="bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center mb-12">
              <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
                FAQs
              </span>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Questions About Coaching in Gandhidham
              </h2>
            </div>

            <div className="space-y-4">
              {localFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-border bg-surface-elevated overflow-hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between p-5 font-medium hover:bg-surface-muted transition-colors">
                    <span className="pr-4">{faq.question}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-border px-5 pb-5 pt-4">
                    <p className="text-sm text-text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Google Maps */}
        <section className="bg-surface-muted">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
            <div className="text-center mb-10">
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Find Us in Gandhidham
              </h2>
              <p className="mt-4 text-text-muted">
                Conveniently located near Gandhidham Bus Station, easily accessible
                from all parts of Gandhidham and Adipur.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src={ACADEMY.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Innovative Academy Location - Gandhidham, Kutch"
                className="w-full"
              />
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                <MapPin className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-xs text-text-muted">{ACADEMY.address.full}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                <Phone className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-xs text-text-muted">{ACADEMY.phone.primary}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                <Clock className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
                <div>
                  <p className="text-sm font-medium">Hours</p>
                  <p className="text-xs text-text-muted">Mon-Sat: {ACADEMY.timings.weekdays}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-navy py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Join Gandhidham&apos;s{" "}
              <span className="text-[var(--color-gold)]">Best Commerce Coaching?</span>
            </h2>
            <p className="mt-4 text-lg text-white/60">
              Take the first step toward academic excellence. Enquire about our
              courses, batch timings, and fee structure today.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-[var(--color-gold)]/50 hover:text-[var(--color-gold)]"
              >
                <Phone className="h-4 w-4" />
                Call {ACADEMY.phone.primary}
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
