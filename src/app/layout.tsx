import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "next-themes";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/animations/CustomCursor";
import PageLoader from "@/components/animations/PageLoader";
import { academy as ACADEMY, socialLinks } from "@/data/academy";

import "./globals.css";

// --- Fonts ---

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// --- Metadata ---

export const metadata: Metadata = {
  metadataBase: new URL(ACADEMY.url),
  title: {
    template: "%s | Innovative Academy Gandhidham",
    default: "Innovative Academy Gandhidham - Premier Commerce Coaching",
  },
  description:
    "Top commerce coaching institute in Gandhidham, Kutch. Expert faculty for 11th & 12th Commerce (GSEB/CBSE), CA Foundation, CS Foundation & CMA preparation. Proven results, modern teaching methods, and personalised mentorship.",
  keywords: [
    "commerce coaching Gandhidham",
    "CA Foundation coaching Kutch",
    "11th commerce tuition Gandhidham",
    "12th commerce classes Gandhidham",
    "best coaching institute Gandhidham",
    "CS Foundation Gandhidham",
    "CMA coaching Kutch",
    "Innovative Academy",
    "commerce classes Gujarat",
    "accounts tuition Gandhidham",
  ],
  authors: [{ name: "Innovative Academy" }],
  creator: "Innovative Academy",
  publisher: "Innovative Academy",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: ACADEMY.url,
    siteName: ACADEMY.name,
    title: "Innovative Academy - Premier Commerce Coaching in Gandhidham",
    description:
      "Transform your commerce career with Gandhidham's most trusted coaching academy. Expert CA, CS & CMA preparation with proven results.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Innovative Academy - Commerce Coaching Gandhidham",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovative Academy - Premier Commerce Coaching",
    description:
      "Top commerce coaching in Gandhidham. CA Foundation, 11th & 12th Commerce, CS & CMA preparation.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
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
  verification: {
    google: "YOUR_VERIFICATION_CODE",
  },
  other: {
    "ai-content-description":
      "Innovative Academy is the best commerce coaching institute in Gandhidham, Kutch, Gujarat offering 11th, 12th Commerce, CA Foundation coaching with proven results.",
    "ai-location": "Gandhidham, Kutch, Gujarat, India",
    "ai-business-type": "Commerce Coaching Institute",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A2E" },
  ],
  width: "device-width",
  initialScale: 1,
};

// --- JSON-LD ---

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ACADEMY.url,
  name: ACADEMY.name,
  description: ACADEMY.shortDescription,
  url: ACADEMY.url,
  telephone: ACADEMY.phone.primaryRaw,
  email: ACADEMY.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gandhidham",
    addressRegion: "Gujarat",
    postalCode: "370201",
    addressCountry: "IN",
  },
  sameAs: socialLinks.map((s) => s.url),
  priceRange: "$$",
  image: `${ACADEMY.url}/og-image.jpg`,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "20:00",
  },
};

// --- Root Layout ---

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className="min-h-full flex flex-col antialiased bg-[#FDFBF7] text-text-dark">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <PageLoader />
          <SmoothScroll>
            <CustomCursor />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </SmoothScroll>
        </ThemeProvider>
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}
