import type { Metadata } from "next";
import { academy as ACADEMY } from "@/data/academy";
import { ResultsClient } from "./ResultsClient";

export const metadata: Metadata = {
  title: "Results & Toppers - The Scoreboard",
  description:
    "See the outstanding results of Innovative Academy students. 100% scorers, 95%+ averages, and consistent board toppers in GSEB & CBSE Commerce across Gandhidham, Kutch.",
  keywords: [
    "Innovative Academy results",
    "commerce toppers Gandhidham",
    "12th commerce results Kutch",
    "best results commerce coaching",
    "GSEB commerce toppers",
    "CBSE commerce results Gandhidham",
    "board exam results",
  ],
  openGraph: {
    title: "Results & Toppers - Innovative Academy",
    description:
      "100% scorers, 95%+ averages, and consistent toppers every year. See the proof behind Gandhidham's most trusted commerce coaching.",
    url: `${ACADEMY.url}/results`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Innovative Academy Results - Commerce Toppers Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Results & Toppers - Innovative Academy",
    description:
      "Outstanding commerce results from Gandhidham's premier coaching institute.",
  },
  alternates: {
    canonical: `${ACADEMY.url}/results`,
  },
};

export default function ResultsPage() {
  return <ResultsClient />;
}
