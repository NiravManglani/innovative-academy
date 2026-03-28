import type { Metadata } from "next";
import { academy as ACADEMY } from "@/data/academy";
import { FeesClient } from "./FeesClient";

export const metadata: Metadata = {
  title: "Fees & Pricing - Invest in Your Future",
  description:
    "Affordable fee structure for 11th Commerce, 12th Commerce, and CA Foundation coaching at Innovative Academy, Gandhidham. Premium education at honest prices. EMI options available.",
  keywords: [
    "Innovative Academy fees",
    "commerce coaching fees Gandhidham",
    "11th commerce tuition fees",
    "12th commerce coaching price",
    "CA Foundation coaching fees Kutch",
    "affordable coaching Gandhidham",
  ],
  openGraph: {
    title: "Fees & Pricing - Innovative Academy",
    description:
      "Premium commerce coaching at honest prices. Explore our fee structure for 11th, 12th Commerce, and CA Foundation in Gandhidham.",
    url: `${ACADEMY.url}/fees`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Innovative Academy Fees - Commerce Coaching Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fees & Pricing - Innovative Academy",
    description:
      "Affordable, transparent fee structure for Gandhidham's premier commerce coaching.",
  },
  alternates: {
    canonical: `${ACADEMY.url}/fees`,
  },
};

export default function FeesPage() {
  return <FeesClient />;
}
