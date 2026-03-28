import type { Metadata } from "next";
import { academy as ACADEMY } from "@/data/academy";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us - Our Story & Mission",
  description:
    "Learn about Innovative Academy's journey from a small classroom in Gandhidham to becoming Kutch's most trusted commerce coaching institute. Discover our mission, values, and the story behind 500+ successful students.",
  keywords: [
    "about Innovative Academy",
    "commerce coaching story Gandhidham",
    "best coaching institute Kutch",
    "Innovative Academy founder",
    "commerce education Gandhidham",
    "academy mission vision",
  ],
  openGraph: {
    title: "About Innovative Academy - Our Story & Mission",
    description:
      "From a single classroom to Kutch's premier commerce coaching institute. Discover how Innovative Academy is redefining commerce education in Gandhidham.",
    url: `${ACADEMY.url}/about`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "About Innovative Academy Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Innovative Academy",
    description:
      "The story behind Gandhidham's most trusted commerce coaching institute.",
  },
  alternates: {
    canonical: `${ACADEMY.url}/about`,
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
