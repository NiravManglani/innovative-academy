import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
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
import { academy as ACADEMY, footerLinks as FOOTER_LINKS, socialLinks } from "@/data/academy";

// ─── Footer Column ───────────────────────────────────────────────────────────

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ readonly label: string; readonly href: string }>;
}) {
  return (
    <div>
      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/50 transition-colors hover:text-gold hover:translate-x-1 inline-block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Social Icon ─────────────────────────────────────────────────────────────

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-gold hover:text-gold hover:scale-110"
    >
      {children}
    </a>
  );
}

// ─── Main Footer ─────────────────────────────────────────────────────────────

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#1A1A2E] text-white" role="contentinfo">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Innovative Academy home">
              <Image
                src="/logo.png"
                alt="Innovative Academy"
                width={160}
                height={78}
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>

            <p className="mt-2 font-heading text-sm tracking-[0.2em] uppercase text-gold">
              {ACADEMY.tagline}
            </p>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              {ACADEMY.shortDescription}
            </p>

            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((s) => (
                <SocialLink key={s.platform} href={s.url} label={s.label}>
                  {s.platform === "instagram" && <InstagramIcon className="h-4 w-4" />}
                  {s.platform === "youtube" && <YoutubeIcon className="h-4 w-4" />}
                  {s.platform === "whatsapp" && <MessageCircle className="h-4 w-4" />}
                  {s.platform === "facebook" && <FacebookIcon className="h-4 w-4" />}
                </SocialLink>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterColumn title="Courses" links={FOOTER_LINKS.courses} />
            <FooterColumn title="Company" links={FOOTER_LINKS.company} />
            <FooterColumn title="Resources" links={FOOTER_LINKS.resources} />
          </div>

          {/* Contact + Map column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Get in Touch
            </h3>

            <div className="space-y-3">
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="flex items-start gap-3 text-sm text-white/50 transition-colors hover:text-gold"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                {ACADEMY.phone.primary}
              </a>
              <a
                href={`mailto:${ACADEMY.email}`}
                className="flex items-start gap-3 text-sm text-white/50 transition-colors hover:text-gold"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                {ACADEMY.email}
              </a>
              <div className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{ACADEMY.address.full}</span>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
              <iframe
                title="Innovative Academy Location"
                src={ACADEMY.mapEmbedUrl}
                width="100%"
                height="160"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; {currentYear} {ACADEMY.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Made with passion in Gandhidham
          </p>
        </div>
      </div>
    </footer>
  );
}
