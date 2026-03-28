import type { Metadata } from "next";
import { academy as ACADEMY } from "@/data/academy";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch",
  description:
    "Reach out to Innovative Academy, Gandhidham. Call +91 90815 55505, WhatsApp us, or visit our center. Enquire about 11th/12th Commerce, CA Foundation, CS & CMA coaching.",
  keywords: [
    "contact Innovative Academy",
    "commerce coaching enquiry Gandhidham",
    "Innovative Academy phone number",
    "coaching classes near me Gandhidham",
    "admission enquiry Gandhidham",
  ],
  openGraph: {
    title: "Contact Innovative Academy - Let's Connect",
    description:
      "Get in touch with Gandhidham's premier commerce coaching institute. Call, WhatsApp, or visit us today.",
    url: `${ACADEMY.url}/contact`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Innovative Academy Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Innovative Academy",
    description:
      "Reach out to Gandhidham's most trusted commerce coaching institute.",
  },
  alternates: {
    canonical: `${ACADEMY.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
