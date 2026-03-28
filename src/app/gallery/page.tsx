import type { Metadata } from "next";
import { GalleryPageClient } from "./GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery - Life at Innovative Academy",
  description:
    "See life at Innovative Academy Gandhidham. Browse photos of our classrooms, events, results day celebrations, and campus.",
  keywords: [
    "Innovative Academy gallery",
    "Gandhidham coaching photos",
    "commerce coaching Gandhidham images",
    "Innovative Academy campus",
    "coaching institute gallery Kutch",
  ],
  openGraph: {
    title: "Gallery | Innovative Academy Gandhidham",
    description:
      "Explore life at Innovative Academy through our photo gallery. Classrooms, events, celebrations, and more.",
    url: "https://innovativeacademy.in/gallery",
  },
  alternates: {
    canonical: "https://innovativeacademy.in/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
