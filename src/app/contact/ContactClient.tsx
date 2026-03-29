"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1.5"/>
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.9 31.9 0 0 0 0 12a31.9 31.9 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.9 31.9 0 0 0 24 12a31.9 31.9 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.1c0-6.6-5.4-12-12-12S0 5.5 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.7c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.3l-.5 3.5h-2.8v8.4C19.6 23.1 24 18 24 12.1z"/>
  </svg>
);
import { academy as ACADEMY, courses } from "@/data/academy";
import { cn } from "@/lib/cn";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

// ─── Form Schema ────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  courseInterest: z.string().min(1, "Please select a course"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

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
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Contact Info Data ──────────────────────────────────────────────────────

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    items: [
      { text: "+91 90815 55505", href: "tel:+919081555505" },
      { text: "+91 93289 66099", href: "tel:+919328966099" },
    ],
  },
  {
    icon: Mail,
    label: "Email Us",
    items: [
      {
        text: "contact@innovativeacademy.in",
        href: "mailto:contact@innovativeacademy.in",
      },
    ],
  },
  {
    icon: MapPin,
    label: "Visit Us",
    items: [
      {
        text: "Innovative Academy, Gandhidham, Kutch, Gujarat 370201",
        href: "#map",
      },
    ],
  },
  {
    icon: Clock,
    label: "Office Hours",
    items: [{ text: "Mon - Sat, 8:00 AM - 8:00 PM", href: "" }],
  },
];

const contactSocialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/innovativeacademy" },
  { icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com/@innovativeacademy" },
  { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com/innovativeacademy" },
];

// ─── Main Component ─────────────────────────────────────────────────────────

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="relative overflow-hidden">
      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy)] via-[var(--color-navy-light)] to-[var(--color-navy)]" />
          <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 h-64 w-64 rounded-full bg-[var(--color-gold)]/8 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-6">
              Get In Touch
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
                Connect
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl">
              Have questions about our courses? Want to enroll? We&apos;re here
              to help. Reach out through any channel.
            </p>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      {/* ── WhatsApp Banner ──────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-green-600 py-4"
      >
        <div className="mx-auto max-w-7xl px-6">
          <a
            href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(ACADEMY.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 text-white font-semibold transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Quick Response? WhatsApp us now for instant replies!</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </motion.section>

      {/* ── Main Content: Form + Info ────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-5">
            {/* ── Contact Form (Left) ──────────────────────────── */}
            <div className="lg:col-span-3">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <span className="inline-block rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-gold)] mb-4">
                  Send a Message
                </span>
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl mb-8">
                  Drop Us a Line
                </h2>
              </motion.div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/5 p-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                        delay: 0.2,
                      }}
                    >
                      <CheckCircle2 className="h-16 w-16 text-green-500 mb-6" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-bold mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary max-w-md">
                      Thank you for reaching out. Our team will get back to you
                      within 24 hours. For faster response, WhatsApp us directly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)]"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Your full name"
                          {...register("name", {
                            required: "Name is required",
                            minLength: {
                              value: 2,
                              message: "Name must be at least 2 characters",
                            },
                          })}
                          className={cn(
                            "w-full rounded-xl border bg-surface px-4 py-3 text-sm transition-colors placeholder:text-text-muted focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20",
                            errors.name
                              ? "border-red-500"
                              : "border-border"
                          )}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium"
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Please enter a valid email",
                            },
                          })}
                          className={cn(
                            "w-full rounded-xl border bg-surface px-4 py-3 text-sm transition-colors placeholder:text-text-muted focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20",
                            errors.email
                              ? "border-red-500"
                              : "border-border"
                          )}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-medium"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          {...register("phone", {
                            required: "Phone number is required",
                            minLength: {
                              value: 10,
                              message: "Enter a valid phone number",
                            },
                          })}
                          className={cn(
                            "w-full rounded-xl border bg-surface px-4 py-3 text-sm transition-colors placeholder:text-text-muted focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20",
                            errors.phone
                              ? "border-red-500"
                              : "border-border"
                          )}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>

                      {/* Course Interest */}
                      <div>
                        <label
                          htmlFor="courseInterest"
                          className="mb-2 block text-sm font-medium"
                        >
                          Course Interest *
                        </label>
                        <select
                          id="courseInterest"
                          {...register("courseInterest", {
                            required: "Please select a course",
                          })}
                          className={cn(
                            "w-full rounded-xl border bg-surface px-4 py-3 text-sm transition-colors focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20",
                            errors.courseInterest
                              ? "border-red-500"
                              : "border-border"
                          )}
                        >
                          <option value="">Select a course</option>
                          {courses.map((course) => (
                            <option key={course.slug} value={course.title}>
                              {course.title}
                            </option>
                          ))}
                          <option value="Other">Other</option>
                        </select>
                        {errors.courseInterest && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.courseInterest.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us what you're looking for..."
                        {...register("message", {
                          required: "Message is required",
                          minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters",
                          },
                        })}
                        className={cn(
                          "w-full resize-none rounded-xl border bg-surface px-4 py-3 text-sm transition-colors placeholder:text-text-muted focus:border-[var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20",
                          errors.message
                            ? "border-red-500"
                            : "border-border"
                        )}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition-all hover:bg-[var(--color-gold-light)] hover:shadow-lg hover:shadow-[var(--color-gold)]/20 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* ── Contact Info (Right) ─────────────────────────── */}
            <div className="lg:col-span-2">
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="space-y-6"
              >
                {contactInfo.map((info, i) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={info.label}
                      variants={fadeUp}
                      custom={i}
                      className="rounded-2xl border border-border bg-surface/60 p-6 glass transition-all duration-300 hover:border-[var(--color-gold)]/30"
                    >
                      <div className="flex items-start gap-4">
                        <div className="rounded-xl bg-[var(--color-gold)]/10 p-3">
                          <Icon className="h-5 w-5 text-[var(--color-gold)]" />
                        </div>
                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-text-muted mb-2">
                            {info.label}
                          </h3>
                          {info.items.map((item) =>
                            item.href ? (
                              <a
                                key={item.text}
                                href={item.href}
                                className="block text-sm text-text-secondary transition-colors hover:text-[var(--color-gold)]"
                              >
                                {item.text}
                              </a>
                            ) : (
                              <span
                                key={item.text}
                                className="block text-sm text-text-secondary"
                              >
                                {item.text}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* WhatsApp CTA */}
                <motion.a
                  variants={fadeUp}
                  custom={4}
                  href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(ACADEMY.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-2xl bg-green-600 px-6 py-4 text-white font-semibold transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </motion.a>

                {/* Social Links */}
                <motion.div
                  variants={fadeUp}
                  custom={5}
                  className="rounded-2xl border border-border bg-surface/60 p-6 glass"
                >
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-3">
                    {contactSocialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface transition-all hover:border-[var(--color-gold)]/30 hover:bg-[var(--color-gold)]/10 hover:text-[var(--color-gold)]"
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Google Maps ──────────────────────────────────────────── */}
      <section id="map" className="bg-surface-muted">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe
            src={ACADEMY.mapEmbedUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Innovative Academy Location - Gandhidham, Kutch"
            className="w-full"
          />
        </motion.div>
      </section>
    </div>
  );
}
