import type { Metadata } from "next";
import { FAQPageClient } from "./FAQPageClient";
import { academy as ACADEMY } from "@/data/academy";

// ─── FAQ Data ────────────────────────────────────────────────────────────────

const faqGroups = [
  {
    category: "About Academy",
    faqs: [
      { question: "What is Innovative Academy?", answer: "Innovative Academy is a premier commerce coaching institute in Gandhidham, Kutch, Gujarat. We specialize in 11th & 12th Commerce (GSEB/CBSE), CA Foundation, and individual subject coaching including Accountancy, Economics, Business Studies, and Statistics." },
      { question: "Where is the academy located?", answer: "We are located in Gandhidham, Kutch, Gujarat 370201. Our center is easily accessible and provides a focused, distraction-free learning environment." },
      { question: "How experienced are the faculty members?", answer: "Our faculty has 8+ years of teaching experience in commerce education. We combine academic expertise with a modern, student-friendly teaching approach that focuses on conceptual clarity over rote learning." },
      { question: "What makes Innovative Academy different from other coaching?", answer: "Three things set us apart: small batch sizes (15-20 students max), weekly testing with detailed analysis, and a teaching style that prioritizes understanding over memorization. Our consistent 90%+ results speak for themselves." },
      { question: "Is there a demo class available?", answer: "Yes, we offer a free demo class for all courses. Contact us via WhatsApp or phone to schedule one. Experience our teaching style before committing." },
    ],
  },
  {
    category: "Courses & Batches",
    faqs: [
      { question: "What courses do you offer?", answer: "We offer coaching for 11th Commerce, 12th Commerce, CA Foundation, and individual subject courses for Accountancy, Economics, Business Studies, and Statistics. All courses are available for both GSEB and CBSE boards." },
      { question: "How small are the batch sizes?", answer: "We keep our batches intentionally small - typically 15-20 students per batch (12-15 for CA Foundation). This ensures every student gets personalized attention and no doubt goes unaddressed." },
      { question: "What are the batch timings?", answer: "We offer both Morning and Evening batches for all courses. Morning batches typically run from 7:00 AM, and evening batches from 5:00 PM. Exact timings vary by course - contact us for specific details." },
      { question: "Can I join mid-session?", answer: "Yes, we accommodate mid-session joins with additional catch-up support. We'll provide extra sessions and materials to help you get up to speed with the ongoing batch." },
      { question: "Do you cover both GSEB and CBSE syllabus?", answer: "Yes, we offer batches for both GSEB and CBSE boards. The core conceptual teaching remains the same, but we customize practice papers and exam preparation to match your specific board pattern." },
    ],
  },
  {
    category: "Fees & Payment",
    faqs: [
      { question: "What are the course fees?", answer: "Our fees are designed to be affordable without compromising on quality. We believe premium education shouldn't require a premium price tag. Contact us for the detailed fee structure for your chosen course." },
      { question: "Do you offer installment payment options?", answer: "Yes, we offer flexible payment options including installments. We understand that education is an investment, and we want to make it accessible to every deserving student." },
      { question: "Is the study material included in the fees?", answer: "Yes, comprehensive study material, practice papers, and question banks are included in the course fee. There are no hidden charges for materials." },
      { question: "Is there a registration or admission fee?", answer: "Contact us for current admission details. We keep our fee structure transparent and straightforward with no surprise charges." },
    ],
  },
  {
    category: "Results & Outcomes",
    faqs: [
      { question: "What are your recent board results?", answer: "Our students have consistently scored 90%+ in board exams. We have produced multiple toppers from Gandhidham, including students scoring 97% and 98% in recent years. Check our Results page for detailed information." },
      { question: "How do weekly tests help in exam preparation?", answer: "Every week, students take a structured test covering that week's topics. Results are analyzed, weak areas identified, and targeted revision follows. This eliminates last-minute cramming and ensures consistent preparation throughout the year." },
      { question: "Do you provide exam strategy guidance?", answer: "Absolutely. Beyond subject knowledge, we coach students on time management, answer presentation, step-marking strategy, and stress management for exam day. These soft skills often make the difference between good and great scores." },
      { question: "How do your students perform in competitive exams?", answer: "Many of our students transition successfully to CA Foundation, CS Foundation, and other professional courses. Our conceptual teaching approach builds the strong foundation needed for competitive exams beyond board preparation." },
      { question: "Do you track individual student progress?", answer: "Yes. Every student's weekly test results are tracked and analyzed individually. We identify patterns, flag areas of concern early, and provide targeted support. Parents receive regular updates on their child's progress." },
    ],
  },
];

// Flatten all FAQs for JSON-LD
const allFaqs = faqGroups.flatMap((g) => g.faqs);

// ─── JSON-LD Schema ──────────────────────────────────────────────────────────

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

// ─── SEO Metadata ────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "FAQ - Frequently Asked Questions",
  description:
    "Find answers to common questions about Innovative Academy Gandhidham. Courses, batch timings, fees, admission process, results, and more.",
  keywords: [
    "Innovative Academy FAQ",
    "commerce coaching questions Gandhidham",
    "coaching fees Gandhidham",
    "batch timings commerce coaching",
    "admission process Gandhidham coaching",
    "CA Foundation FAQ",
    "commerce classes FAQ",
  ],
  openGraph: {
    title: "FAQ | Innovative Academy Gandhidham",
    description:
      "Got questions about our commerce coaching? Find all your answers here.",
    url: "https://innovativeacademy.in/faq",
  },
  alternates: {
    canonical: "https://innovativeacademy.in/faq",
  },
};

// ─── Page Component ──────────────────────────────────────────────────────────

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FAQPageClient faqGroups={faqGroups} />
    </>
  );
}
