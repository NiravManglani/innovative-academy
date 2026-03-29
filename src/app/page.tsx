import { Metadata } from 'next';
import SmoothScroll from '@/components/animations/SmoothScroll';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import WhyInnovative from '@/components/sections/WhyInnovative';
import CoursesSection from '@/components/sections/CoursesSection';
import ResultsSection from '@/components/sections/ResultsSection';
import TeachingApproach from '@/components/sections/TeachingApproach';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';
import { testimonials } from '@/data/academy';
import { generateReviewSchemas, generateAggregateRatingSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Innovative Academy | Commerce Coaching in Gandhidham, Kutch',
  description:
    "Gandhidham's premier commerce coaching academy. Expert coaching for 11th, 12th Commerce, CA Foundation, CS & CMA. Small batches, real results, zero fluff.",
  keywords: [
    'commerce coaching Gandhidham',
    'CA Foundation coaching Kutch',
    '11th commerce tuition',
    '12th commerce coaching',
    'best commerce academy Gandhidham',
    'Innovative Academy',
  ],
  openGraph: {
    title: 'Innovative Academy | Commerce. Redefined.',
    description:
      "Gandhidham's premier commerce coaching academy. Small batches, real results, zero fluff.",
    type: 'website',
    locale: 'en_IN',
    siteName: 'Innovative Academy',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Innovative Academy',
  description:
    "Premier commerce coaching institute in Gandhidham offering expert CA Foundation, 11th & 12th Commerce, and competitive exam preparation.",
  url: 'https://innovativeacademy.in',
  telephone: '+919081555505',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gandhidham',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
    postalCode: '370201',
  },
  areaServed: {
    '@type': 'City',
    name: 'Gandhidham',
  },
  sameAs: [
    'https://instagram.com/innovativeacademy',
    'https://youtube.com/@innovativeacademy',
    'https://facebook.com/innovativeacademy',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    ratingCount: '500',
  },
};

const aggregateRatingSchema = generateAggregateRatingSchema();
const reviewSchemas = generateReviewSchemas(testimonials);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchemas) }}
      />
      <SmoothScroll>
        {/* 1. Hero (dark) */}
        <Hero />
        {/* 2. TrustBar (light) */}
        <TrustBar />
        {/* 3. WhyInnovative (dark, pinned) */}
        <WhyInnovative />
        {/* 4. Courses (light) */}
        <CoursesSection />
        {/* 5. Results (dark) */}
        <ResultsSection />
        {/* 6. Teaching (light) */}
        <TeachingApproach />
        {/* 7. Testimonials (dark, pinned) */}
        <TestimonialsSection />
        {/* 8. FAQ (light) */}
        <FAQSection />
        {/* 9. CTA (dark, scale-to-fill) */}
        <CTASection />
      </SmoothScroll>
    </>
  );
}
