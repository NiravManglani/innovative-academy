import type { Metadata } from "next";
import { academy, stats } from "@/data/academy";
import type { Course } from "@/data/academy";

/* ============================================================
   INNOVATIVE ACADEMY — SEO Utilities
   Metadata generators, JSON-LD schemas, keyword optimization
   ============================================================ */

const SITE_URL = "https://innovativeacademy.in";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// ── Default Metadata ──────────────────────────────────────────

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Innovative Academy | Best Commerce Coaching in Gandhidham, Kutch",
    template: "%s | Innovative Academy - Commerce Coaching Gandhidham",
  },
  description:
    "Top commerce coaching institute in Gandhidham, Gujarat. Expert coaching for 11th, 12th Commerce (GSEB & CBSE), CA Foundation, Accountancy, Economics & Business Studies. 500+ students, 100% results.",
  keywords: [
    "commerce coaching in Gandhidham",
    "best commerce classes Gandhidham",
    "11th commerce coaching Kutch",
    "12th commerce tuition Gandhidham",
    "CA Foundation coaching Gandhidham",
    "Accountancy classes Gandhidham",
    "Economics tuition Gandhidham",
    "Business Studies coaching Kutch",
    "commerce coaching classes Gujarat",
    "GSEB commerce coaching",
    "CBSE commerce coaching Gandhidham",
    "best coaching institute Gandhidham",
    "Innovative Academy Gandhidham",
    "commerce tuition near me",
    "board exam preparation Gandhidham",
  ],
  authors: [{ name: "Innovative Academy" }],
  creator: "Innovative Academy",
  publisher: "Innovative Academy",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Innovative Academy",
    title: "Innovative Academy | Best Commerce Coaching in Gandhidham",
    description:
      "Premier commerce coaching in Gandhidham. 11th & 12th Commerce, CA Foundation coaching with 100% results and 500+ successful students.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Innovative Academy - Commerce Coaching in Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovative Academy | Commerce Coaching Gandhidham",
    description:
      "Top commerce coaching institute in Gandhidham, Gujarat. 11th, 12th Commerce & CA Foundation with proven results.",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "Education",
};

// ── Course Metadata Generator ─────────────────────────────────

export function generateCourseMetadata(course: Course): Metadata {
  const title = `${course.title} Coaching in Gandhidham`;
  const description = `${course.description} Expert ${course.title} coaching at Innovative Academy, Gandhidham. ${course.subjects.slice(0, 3).join(", ")} and more. Enroll now!`;

  return {
    title,
    description,
    keywords: [
      `${course.title.toLowerCase()} coaching Gandhidham`,
      `${course.title.toLowerCase()} tuition Kutch`,
      `best ${course.title.toLowerCase()} classes Gujarat`,
      ...course.subjects.map((s) => `${s.toLowerCase()} coaching Gandhidham`),
      "Innovative Academy",
    ],
    openGraph: {
      title: `${title} | Innovative Academy`,
      description,
      url: `${SITE_URL}/courses/${course.slug}`,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${course.title} at Innovative Academy Gandhidham`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `${SITE_URL}/courses/${course.slug}`,
    },
  };
}

// ── Blog Post Metadata Generator ──────────────────────────────

interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;
  author?: string;
  publishedAt?: string;
  tags?: string[];
}

export function generateBlogMetadata(post: BlogPost): Metadata {
  const title = post.title;
  const description = post.excerpt;

  return {
    title,
    description,
    keywords: [
      ...(post.tags ?? []),
      "commerce coaching blog",
      "Gandhidham education",
      "Innovative Academy blog",
    ],
    openGraph: {
      type: "article",
      title,
      description,
      url: `${SITE_URL}/blog/${post.slug}`,
      images: post.coverImage
        ? [{ url: post.coverImage, width: 1200, height: 630, alt: title }]
        : [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
      ...(post.publishedAt && {
        publishedTime: post.publishedAt,
      }),
      authors: post.author ? [post.author] : ["Innovative Academy"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

// ── JSON-LD Schema Generators ─────────────────────────────────

/**
 * LocalBusiness schema for the academy.
 * Place in the root layout or homepage.
 */
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: academy.name,
    description: academy.shortDescription,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: OG_IMAGE,
    telephone: academy.phone.primaryRaw,
    email: academy.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: academy.address.line2,
      addressLocality: academy.address.city,
      addressRegion: academy.address.state,
      postalCode: academy.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.0753,
      longitude: 70.1337,
    },
    areaServed: {
      "@type": "City",
      name: "Gandhidham",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stats.rating,
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      "https://instagram.com/innovativeacademy",
      "https://youtube.com/@innovativeacademy",
      "https://facebook.com/innovativeacademy",
      "https://linkedin.com/company/innovativeacademy",
    ],
    priceRange: "$$",
    foundingDate: String(academy.founded),
  };
}

/**
 * Course schema for individual course pages.
 */
export function generateCourseSchema(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: `${SITE_URL}/courses/${course.slug}`,
    provider: {
      "@type": "EducationalOrganization",
      name: academy.name,
      url: SITE_URL,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: course.duration,
      instructor: {
        "@type": "Organization",
        name: academy.name,
      },
      locationCreated: {
        "@type": "Place",
        name: academy.name,
        address: {
          "@type": "PostalAddress",
          addressLocality: academy.address.city,
          addressRegion: academy.address.state,
          addressCountry: "IN",
        },
      },
    },
    about: course.subjects.map((subject) => ({
      "@type": "Thing",
      name: subject,
    })),
    educationalLevel: course.boardType === "Professional" ? "Professional" : "Secondary",
    inLanguage: ["en", "hi", "gu"],
  };
}

/**
 * FAQ schema for structured FAQ pages.
 */
export function generateFAQSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Review schema for individual testimonials.
 */
export function generateReviewSchema(review: {
  name: string;
  rating: number;
  text: string;
  course: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: review.name,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: review.text,
    itemReviewed: {
      "@type": "EducationalOrganization",
      name: academy.name,
      url: SITE_URL,
    },
    about: {
      "@type": "Course",
      name: review.course,
    },
  };
}

/**
 * Review schemas for multiple testimonials.
 */
export function generateReviewSchemas(testimonials: any[]) {
  return testimonials.map((t) => ({
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.rating || 5,
      bestRating: 5,
    },
    author: {
      "@type": "Person",
      name: t.name,
    },
    reviewBody: t.text,
    itemReviewed: {
      "@type": "EducationalOrganization",
      name: "Innovative Academy",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gandhidham",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    },
  }));
}

/**
 * AggregateRating schema for the academy.
 */
export function generateAggregateRatingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Innovative Academy",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
      bestRating: "5",
    },
  };
}

/**
 * BreadcrumbList schema for navigation.
 */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; href: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
