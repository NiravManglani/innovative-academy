import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx for conditional class names.
 * Handles conflicts automatically via tailwind-merge.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a phone number for display.
 * Converts "+919081555505" to "+91 90815 55505".
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\s+/g, "");

  if (cleaned.startsWith("+91") && cleaned.length === 13) {
    const number = cleaned.slice(3);
    return `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
  }

  return phone;
}

/**
 * Smooth scroll to a section by its element ID.
 * Accounts for a fixed header offset.
 */
export function scrollToSection(
  sectionId: string,
  offset: number = 80
): void {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
}
