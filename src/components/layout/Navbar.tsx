"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Phone,
} from "lucide-react";
import { navLinks as NAV_LINKS, academy as ACADEMY } from "@/data/academy";
import { cn } from "@/lib/cn";

// ─── Sub-components ──────────────────────────────────────────────────────────

function Logo({ scrolled }: { scrolled: boolean }) {
  return (
    <Link href="/" className="flex items-center group" aria-label="Innovative Academy home">
      <Image
        src="/logo.png"
        alt="Innovative Academy"
        width={215}
        height={105}
        className={cn(
          "h-11 w-auto sm:h-13 rounded-md transition-all duration-500",
          scrolled ? "brightness-100" : "brightness-100"
        )}
        priority
      />
    </Link>
  );
}

function ThemeToggle({ scrolled, overDark = true }: { scrolled: boolean; overDark?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-9" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
        scrolled
          ? overDark
            ? "border-white/20 bg-white/10 hover:border-teal-400"
            : "border-[#1A1A2E]/10 bg-[#1A1A2E]/5 hover:border-teal-500/40"
          : "border-white/20 bg-white/10 hover:border-white/40 hover:bg-white/20"
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {isDark ? (
            <Moon className={cn("h-4 w-4", scrolled ? "text-teal-400" : "text-teal-300")} />
          ) : (
            <Sun className={cn("h-4 w-4", scrolled ? "text-amber-500" : "text-yellow-300")} />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}

// ─── Nav Link with underline animation ────────────────────────────────────────

function NavItem({
  href,
  label,
  isActive,
  scrolled,
  overDark = true,
}: {
  href: string;
  label: string;
  isActive: boolean;
  scrolled: boolean;
  overDark?: boolean;
}) {
  // When scrolled, text color depends on whether we're over a dark or light section
  const textColor = scrolled
    ? overDark
      ? isActive
        ? "text-teal-400"
        : "text-white/80 hover:text-white"
      : isActive
        ? "text-teal-600"
        : "text-[#1A1A2E]/80 hover:text-[#1A1A2E]"
    : isActive
      ? "text-white"
      : "text-white/80 hover:text-white";

  const underlineColor = scrolled
    ? overDark ? "bg-teal-400" : "bg-teal-600"
    : "bg-white";

  return (
    <Link
      href={href}
      className={cn(
        "relative py-2 text-sm font-medium tracking-wide transition-colors duration-300 group",
        textColor
      )}
    >
      {label}
      {/* Hover underline - draws from left */}
      <span
        className={cn(
          "absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ease-out",
          underlineColor,
          isActive ? "w-full" : "w-0 group-hover:w-full"
        )}
      />
      {/* Active indicator with layoutId for smooth sliding */}
      {isActive && (
        <motion.span
          layoutId="active-nav-underline"
          className={cn(
            "absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full",
            underlineColor
          )}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

// ─── Desktop Dropdown ────────────────────────────────────────────────────────

function DesktopDropdown({
  link,
  isActive,
  scrolled,
  overDark = true,
}: {
  link: (typeof NAV_LINKS)[1];
  isActive: boolean;
  scrolled: boolean;
  overDark?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const textColor = scrolled
    ? overDark
      ? isActive
        ? "text-teal-400"
        : "text-white/80 hover:text-white"
      : isActive
        ? "text-teal-600"
        : "text-[#1A1A2E]/80 hover:text-[#1A1A2E]"
    : isActive
      ? "text-white"
      : "text-white/80 hover:text-white";

  const underlineColor = scrolled
    ? overDark ? "bg-teal-400" : "bg-teal-600"
    : "bg-white";

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={cn(
          "flex items-center gap-1 py-2 text-sm font-medium tracking-wide transition-colors duration-300 group relative",
          textColor
        )}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {link.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180"
          )}
        />
        {/* Underline */}
        <span
          className={cn(
            "absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ease-out",
            underlineColor,
            isActive ? "w-full" : "w-0 group-hover:w-full"
          )}
        />
        {isActive && (
          <motion.span
            layoutId="active-nav-underline"
            className={cn(
              "absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full",
              underlineColor
            )}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/10"
          >
            {"children" in link &&
              link.children?.map((child, i) => (
                <motion.div
                  key={child.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25, ease: "easeOut" }}
                >
                  <Link
                    href={child.href}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-teal-50 dark:hover:bg-teal-950/30 hover:text-teal-700 dark:hover:text-teal-400 hover:pl-5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400/60" />
                    {child.label}
                  </Link>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Mobile Menu ─────────────────────────────────────────────────────────────

function MobileMenu({
  isOpen,
  onClose,
  pathname,
}: {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const [expandedCourse, setExpandedCourse] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 lg:hidden"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Full-screen overlay panel */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5">
              <Link href="/" onClick={onClose} aria-label="Innovative Academy home">
                <Image
                  src="/logo.png"
                  alt="Innovative Academy"
                  width={215}
                  height={105}
                  className="h-11 w-auto rounded-md"
                  priority
                />
              </Link>
              <motion.button
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:border-teal-400/50 hover:bg-teal-400/10 transition-all duration-300"
                aria-label="Close menu"
                whileTap={{ rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Divider */}
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Links */}
            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="space-y-1">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                  const hasChildren = "children" in link && link.children;

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 60 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    >
                      {hasChildren ? (
                        <div>
                          <button
                            onClick={() => setExpandedCourse(!expandedCourse)}
                            className={cn(
                              "flex w-full items-center justify-between rounded-xl px-4 py-4 text-xl font-medium transition-all duration-300",
                              isActive
                                ? "text-teal-400"
                                : "text-white/70 hover:text-white hover:bg-white/5"
                            )}
                          >
                            {link.label}
                            <motion.div
                              animate={{ rotate: expandedCourse ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <ChevronDown className="h-5 w-5" />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {expandedCourse && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 space-y-1 border-l border-teal-400/20 pl-4 py-2">
                                  {link.children?.map((child, ci) => (
                                    <motion.div
                                      key={child.href}
                                      initial={{ opacity: 0, x: 20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: ci * 0.05, duration: 0.25 }}
                                    >
                                      <Link
                                        href={child.href}
                                        onClick={onClose}
                                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base text-white/50 transition-all duration-200 hover:text-teal-400 hover:bg-white/5"
                                      >
                                        <span className="h-1 w-1 rounded-full bg-teal-400/50" />
                                        {child.label}
                                      </Link>
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className={cn(
                            "block rounded-xl px-4 py-4 text-xl font-medium transition-all duration-300",
                            isActive
                              ? "text-teal-400 bg-teal-400/5"
                              : "text-white/70 hover:text-white hover:bg-white/5"
                          )}
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* CTA + Phone */}
            <motion.div
              className="p-6 space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center justify-center w-full rounded-2xl bg-gradient-to-r from-teal-500 to-blue-500 px-6 py-4 text-base font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/25 active:scale-[0.97]"
              >
                Enquire Now
              </Link>
              <a
                href={`tel:${ACADEMY.phone.primaryRaw}`}
                className="flex items-center justify-center gap-2 py-3 text-sm text-white/50 hover:text-teal-400 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {ACADEMY.phone.primary}
              </a>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Navbar ─────────────────────────────────────────────────────────────

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDarkSection, setOverDarkSection] = useState(true);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);

    // Detect if navbar is over a dark or light section
    const navHeight = 80;
    const sections = document.querySelectorAll('[data-theme]');
    let isDark = true; // default to dark (hero)

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navHeight && rect.bottom > navHeight) {
        isDark = section.getAttribute('data-theme') === 'dark';
      }
    });

    setOverDarkSection(isDark);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // check on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* ── Top Info Bar ─────────────────────────────────────────── */}
      <div className="hidden lg:block bg-gray-950 text-white/60 text-xs relative z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <span className="tracking-wide">Premier Commerce Coaching in Gandhidham</span>
          <a
            href={`tel:${ACADEMY.phone.primaryRaw}`}
            className="flex items-center gap-2 hover:text-teal-400 transition-colors duration-300"
          >
            <Phone className="h-3 w-3" />
            <span>{ACADEMY.phone.primary}</span>
          </a>
        </div>
      </div>

      {/* ── Main Navbar ──────────────────────────────────────────── */}
      <motion.header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-500",
          scrolled
            ? overDarkSection
              ? "bg-[#1A1A2E]/90 backdrop-blur-2xl shadow-lg shadow-black/20 border-b border-white/5"
              : "bg-[#FDFBF7]/90 backdrop-blur-2xl shadow-lg shadow-black/[0.03] border-b border-gray-200/50"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          {/* Logo */}
          <Logo scrolled={scrolled} />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(link.href + "/");

              if ("children" in link && link.children) {
                return (
                  <DesktopDropdown
                    key={link.href}
                    link={link}
                    isActive={isActive}
                    scrolled={scrolled}
                    overDark={overDarkSection}
                  />
                );
              }

              return (
                <NavItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                  scrolled={scrolled}
                  overDark={overDarkSection}
                />
              );
            })}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <ThemeToggle scrolled={scrolled} overDark={overDarkSection} />

            {/* Desktop CTA - Cyan to Amber gradient */}
            <Link
              href="/contact"
              className={cn(
                "hidden lg:inline-flex items-center rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300",
                "bg-gradient-to-r from-[#0891B2] to-[#0E7490]",
                "hover:shadow-lg hover:shadow-teal-500/20 hover:brightness-110",
                "active:scale-[0.96]"
              )}
            >
              Enquire Now
            </Link>

            {/* Mobile: Phone icon */}
            <a
              href={`tel:${ACADEMY.phone.primaryRaw}`}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 lg:hidden",
                scrolled
                  ? overDarkSection
                    ? "border-white/20 bg-white/10 hover:border-teal-400 text-white"
                    : "border-[#1A1A2E]/10 bg-[#1A1A2E]/5 hover:border-teal-500/40 text-[#1A1A2E]"
                  : "border-white/20 bg-white/10 hover:border-white/40 text-white"
              )}
              aria-label="Call us"
            >
              <Phone className="h-4 w-4" />
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border lg:hidden transition-all duration-300",
                scrolled
                  ? overDarkSection
                    ? "border-white/20 bg-white/10 hover:border-teal-400 text-white"
                    : "border-[#1A1A2E]/10 bg-[#1A1A2E]/5 hover:border-teal-500/40 text-[#1A1A2E]"
                  : "border-white/20 bg-white/10 hover:border-white/40 hover:bg-white/20 text-white"
              )}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}
