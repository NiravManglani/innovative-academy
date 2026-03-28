import type { Metadata } from "next";
import { CoursesPageClient } from "./CoursesPageClient";

export const metadata: Metadata = {
  title: "Commerce Courses in Gandhidham",
  description:
    "Explore all commerce courses at Innovative Academy Gandhidham. 11th & 12th Commerce, CA Foundation, Accountancy, Economics, Business Studies & Statistics coaching with proven results.",
  keywords: [
    "commerce courses in Gandhidham",
    "commerce coaching classes Kutch",
    "11th commerce Gandhidham",
    "12th commerce Gandhidham",
    "CA Foundation coaching Gandhidham",
    "accountancy classes Gandhidham",
    "economics tuition Gandhidham",
    "business studies coaching Kutch",
    "statistics classes Gandhidham",
    "Innovative Academy courses",
  ],
  openGraph: {
    title: "Commerce Courses | Innovative Academy Gandhidham",
    description:
      "7 expert-led commerce courses: Class 11, 12, CA Foundation, Accountancy, Economics, Business Studies & Statistics. Small batches, big results.",
    url: "https://innovativeacademy.in/courses",
  },
  alternates: {
    canonical: "https://innovativeacademy.in/courses",
  },
};

export default function CoursesPage() {
  return <CoursesPageClient />;
}
