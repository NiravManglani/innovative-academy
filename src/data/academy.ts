/* ============================================================
   INNOVATIVE ACADEMY — Central Data Store
   All academy content, courses, testimonials, and config
   ============================================================ */

// ── Academy Info ───────────────────────────────────────────────

export const academy = {
  name: "Innovative Academy",
  tagline: "Where Commerce Meets Excellence",
  shortDescription:
    "Premier commerce coaching institute in Gandhidham, empowering students to ace 11th, 12th Commerce, and CA Foundation with expert faculty and proven results.",
  phone: {
    primary: "+91 90815 55505",
    secondary: "+91 93289 66099",
    primaryRaw: "+919081555505",
    secondaryRaw: "+919328966099",
  },
  whatsapp: "919081555505",
  whatsappMessage:
    "Hi! I'm interested in learning more about Innovative Academy's courses. Could you share details?",
  email: "info@innovativeacademy.in",
  address: {
    line1: "Innovative Academy",
    line2: "Near Bus Station, Plot No. 45",
    city: "Gandhidham",
    district: "Kutch",
    state: "Gujarat",
    pincode: "370201",
    country: "India",
    full: "Near Bus Station, Plot No. 45, Gandhidham, Kutch, Gujarat 370201",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.5!2d70.1337!3d23.0753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGandhidham!5e0!3m2!1sen!2sin!4v1700000000000",
  timings: {
    weekdays: "7:00 AM - 9:00 PM",
    weekends: "8:00 AM - 6:00 PM",
  },
  founded: 2018,
  url: "https://innovativeacademy.in",
} as const;

// ── Social Links ──────────────────────────────────────────────

export const socialLinks = [
  { platform: "instagram", url: "https://instagram.com/innovativeacademy", label: "Follow us on Instagram" },
  { platform: "youtube", url: "https://youtube.com/@innovativeacademy", label: "Watch on YouTube" },
  { platform: "whatsapp", url: "https://wa.me/919081555505", label: "Chat on WhatsApp" },
  { platform: "facebook", url: "https://facebook.com/innovativeacademy", label: "Like us on Facebook" },
  { platform: "linkedin", url: "https://linkedin.com/company/innovativeacademy", label: "Connect on LinkedIn" },
] as const;

// ── Navigation Links ──────────────────────────────────────────

export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "11th Commerce", href: "/courses/11th-commerce" },
      { label: "12th Commerce", href: "/courses/12th-commerce" },
      { label: "CA Foundation", href: "/courses/ca-foundation" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  courses: [
    { label: "11th Commerce", href: "/courses/11th-commerce" },
    { label: "12th Commerce", href: "/courses/12th-commerce" },
    { label: "CA Foundation", href: "/courses/ca-foundation" },
    { label: "Accountancy", href: "/courses/accountancy" },
    { label: "Economics", href: "/courses/economics" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Results", href: "/results" },
    { label: "Testimonials", href: "/results#testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Study Material", href: "/resources" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ],
} as const;

// ── Stats ─────────────────────────────────────────────────────

export const stats = {
  students: "500+",
  years: "8+",
  score: "100%",
  rating: "4.9",
} as const;

export const statsDetailed = [
  { value: "500+", label: "Students Coached", icon: "Users" },
  { value: "8+", label: "Years of Excellence", icon: "Award" },
  { value: "100%", label: "Result Rate", icon: "TrendingUp" },
  { value: "4.9", label: "Student Rating", icon: "Star" },
] as const;

// ── Courses ───────────────────────────────────────────────────

export interface Course {
  id: string;
  slug: string;
  title: string;
  genZTitle: string;
  description: string;
  icon: string;
  boardType: "GSEB" | "CBSE" | "Both" | "Professional";
  subjects: string[];
  features: string[];
  duration: string;
  ideal: string;
}

export const courses: Course[] = [
  {
    id: "11th-commerce",
    slug: "11th-commerce",
    title: "11th Commerce",
    genZTitle: "Commerce Starter Pack",
    description:
      "Build a rock-solid foundation in commerce with expert guidance on Accounts, Economics, and Business Studies. The launchpad for your commerce career.",
    icon: "BookOpen",
    boardType: "Both",
    subjects: ["Accountancy", "Economics", "Business Studies", "Statistics", "English"],
    features: [
      "Concept-first teaching approach",
      "Weekly chapter tests",
      "Doubt-clearing sessions every Saturday",
      "NCERT + reference book coverage",
      "Board exam pattern practice",
    ],
    duration: "Full Academic Year",
    ideal: "Students entering 11th Commerce stream",
  },
  {
    id: "12th-commerce",
    slug: "12th-commerce",
    title: "12th Commerce",
    genZTitle: "Board Exam Boss Mode",
    description:
      "Master every chapter, every concept, every mark. Intensive board exam preparation with a track record of students scoring 90%+ consistently.",
    icon: "GraduationCap",
    boardType: "Both",
    subjects: ["Accountancy", "Economics", "Business Studies", "Statistics", "English"],
    features: [
      "Complete syllabus coverage by December",
      "3 months dedicated revision + mock tests",
      "Previous year paper analysis",
      "One-on-one performance reviews",
      "Guaranteed doubt resolution within 24 hours",
    ],
    duration: "Full Academic Year",
    ideal: "Students in 12th Commerce aiming for top scores",
  },
  {
    id: "ca-foundation",
    slug: "ca-foundation",
    title: "CA Foundation",
    genZTitle: "Future CA Loading...",
    description:
      "Structured coaching for all four CA Foundation papers. From Accounting Principles to Business Law, we cover it all with exam-focused strategy.",
    icon: "Calculator",
    boardType: "Professional",
    subjects: [
      "Principles and Practices of Accounting",
      "Business Law & Business Correspondence",
      "Business Mathematics & Statistics",
      "Business Economics",
    ],
    features: [
      "ICAI study material based teaching",
      "RTP and MTP practice sessions",
      "MCQ marathon sessions before exams",
      "Experienced CA faculty",
      "Flexible batch timings for college students",
    ],
    duration: "4-6 Months",
    ideal: "Commerce graduates pursuing Chartered Accountancy",
  },
  {
    id: "accountancy",
    slug: "accountancy",
    title: "Accountancy",
    genZTitle: "Debit Credit Decoded",
    description:
      "Deep-dive into the backbone of commerce. From journal entries to final accounts, company accounts to partnership - we make Accounts your strongest subject.",
    icon: "FileSpreadsheet",
    boardType: "Both",
    subjects: [
      "Journal Entries & Ledger",
      "Final Accounts",
      "Partnership Accounts",
      "Company Accounts",
      "Cash Flow Statement",
      "Ratio Analysis",
    ],
    features: [
      "Step-by-step problem solving",
      "200+ practice problems per chapter",
      "Board-pattern formatted answers",
      "Common mistake analysis",
      "Regular speed-building tests",
    ],
    duration: "Subject-wise Enrollment",
    ideal: "Students needing focused Accountancy coaching",
  },
  {
    id: "economics",
    slug: "economics",
    title: "Economics",
    genZTitle: "Economy Explained, No Cap",
    description:
      "Make sense of Micro and Macro economics with real-world examples. Diagrams, theory, and numericals covered with exam-winning techniques.",
    icon: "BarChart3",
    boardType: "Both",
    subjects: [
      "Microeconomics",
      "Macroeconomics",
      "Indian Economic Development",
      "Statistics for Economics",
      "National Income",
      "Money and Banking",
    ],
    features: [
      "Diagram-based teaching for visual learners",
      "Real-world case studies and examples",
      "Theory + numerical balanced approach",
      "Chapter-wise HOTS question practice",
      "Economics in the news discussions",
    ],
    duration: "Subject-wise Enrollment",
    ideal: "Students wanting to master Economics concepts",
  },
  {
    id: "business-studies",
    slug: "business-studies",
    title: "Business Studies",
    genZTitle: "Business Brain Unlock",
    description:
      "Learn Business Studies the smart way. Case studies, real business examples, and structured answers that score full marks in board exams.",
    icon: "Briefcase",
    boardType: "Both",
    subjects: [
      "Nature and Purpose of Business",
      "Forms of Business Organisation",
      "Management Principles",
      "Marketing Management",
      "Financial Management",
      "Consumer Protection",
    ],
    features: [
      "Case study based learning",
      "Answer writing workshops",
      "Mind maps for every chapter",
      "Previous 10-year question bank",
      "Distinction-level answer templates",
    ],
    duration: "Subject-wise Enrollment",
    ideal: "Students who want top marks in Business Studies",
  },
  {
    id: "statistics",
    slug: "statistics",
    title: "Statistics",
    genZTitle: "Stats Without the Stress",
    description:
      "Conquer Statistics with clarity. From measures of central tendency to probability, learn every formula and its application with confidence.",
    icon: "PieChart",
    boardType: "Both",
    subjects: [
      "Measures of Central Tendency",
      "Measures of Dispersion",
      "Correlation & Regression",
      "Index Numbers",
      "Probability",
      "Time Series Analysis",
    ],
    features: [
      "Formula mastery sessions",
      "Calculator shortcut techniques",
      "Graphical interpretation practice",
      "Timed problem-solving drills",
      "Exam-pattern numericals bank",
    ],
    duration: "Subject-wise Enrollment",
    ideal: "Students who want full marks in Statistics",
  },
];

// ── Testimonials ──────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  year: string;
  rating: number;
  text: string;
  achievement?: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "jenil-jethwani",
    name: "Jenil Jethwani",
    course: "12th Commerce",
    year: "2024",
    rating: 5,
    text: "Innovative Academy completely changed my approach to Commerce. The teachers don't just teach - they make you understand WHY things work the way they do. Scored way better than I expected in my boards. The doubt-solving sessions on Saturdays were a game-changer for me.",
    achievement: "Scored 92% in Board Exams",
  },
  {
    id: "priya-mehta",
    name: "Priya Mehta",
    course: "CA Foundation",
    year: "2024",
    rating: 5,
    text: "I was struggling with Accounting Principles and Business Law before joining here. The CA faculty broke down complex topics into bite-sized concepts. The mock test series was exactly like the real exam. Cleared CA Foundation in my first attempt!",
    achievement: "Cleared CA Foundation - First Attempt",
  },
  {
    id: "arjun-patel",
    name: "Arjun Patel",
    course: "11th Commerce",
    year: "2025",
    rating: 5,
    text: "Coming from a science background family, I was nervous about choosing Commerce. Innovative Academy made the transition smooth. The small batch size means teachers actually know your name and your weak points. My Accountancy went from average to top of the class.",
    achievement: "Class Topper in Accountancy",
  },
  {
    id: "nisha-shah",
    name: "Nisha Shah",
    course: "12th Commerce",
    year: "2025",
    rating: 5,
    text: "The weekly tests kept me on track throughout the year. No chance to procrastinate when you know a test is coming every week! The revision strategy they taught me for the last 3 months before boards was brilliant. Every mark was accounted for.",
    achievement: "Scored 95% in Board Exams",
  },
  {
    id: "rohan-desai",
    name: "Rohan Desai",
    course: "12th Commerce",
    year: "2024",
    rating: 4,
    text: "What I liked most is that they don't just focus on toppers. Even when I was struggling with Economics, the teachers gave me extra time after class. The real-world examples they use to explain Macro concepts actually made me interested in the subject. Solid coaching institute.",
    achievement: "Scored 88% in Board Exams",
  },
];

// ── FAQ ───────────────────────────────────────────────────────

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "faq-batch-size",
    question: "How big are the batches? Will I actually get attention?",
    answer:
      "We keep our batches small - typically 25-30 students max. This is not a 200-student lecture hall situation. Our teachers know every student by name, track individual progress, and adjust teaching pace based on batch performance. You are not just a roll number here.",
  },
  {
    id: "faq-boards",
    question: "Do you cover GSEB, CBSE, or both?",
    answer:
      "We cover both GSEB and CBSE boards. The core concepts are the same, but we tailor our exam preparation, answer-writing practice, and paper patterns based on your specific board. Many of our strategies work across both boards since the fundamentals don't change.",
  },
  {
    id: "faq-doubts",
    question: "What if I don't understand something? Is there extra help?",
    answer:
      "Absolutely. We run dedicated doubt-clearing sessions every Saturday. But honestly, most doubts get resolved in class itself because of our small batch size. If you need more help, teachers are available before and after regular class hours. We also have a WhatsApp group for quick doubt resolution.",
  },
  {
    id: "faq-results",
    question: "What kind of results do your students get?",
    answer:
      "Our students consistently score 85%+ in board exams, with many crossing the 90% mark. We have a 100% pass rate and our CA Foundation students have an excellent first-attempt clearance rate. But we don't just chase numbers - we build understanding that lasts beyond exams.",
  },
  {
    id: "faq-fees",
    question: "Are the fees affordable? Any payment plans?",
    answer:
      "We believe quality education should be accessible. Our fees are competitive for the quality of coaching we provide. We offer flexible payment plans - monthly, quarterly, or annual. We also have merit-based fee concessions for deserving students. Contact us for the current fee structure.",
  },
  {
    id: "faq-timing",
    question: "What are the class timings? Can I manage school + coaching?",
    answer:
      "We offer multiple batch timings - morning, afternoon, and evening - specifically designed so students can attend school and coaching without burning out. Most students find a rhythm within the first two weeks. We also adjust timings during exam season to give you maximum study time.",
  },
  {
    id: "faq-ca-foundation",
    question: "Is your CA Foundation course enough or do I need other coaching too?",
    answer:
      "Our CA Foundation course is comprehensive and self-sufficient. We cover all four papers using ICAI study material, RTPs, and MTPs. Our CA faculty are practicing professionals who understand what the exam demands. Many of our students have cleared in their first attempt without any additional coaching.",
  },
  {
    id: "faq-join-mid-year",
    question: "Can I join mid-year or do I have to wait for a new batch?",
    answer:
      "While we recommend joining at the start of the academic year for best results, we do accommodate mid-year admissions. We will assess where you stand, provide catch-up material, and ensure you are on track with the rest of the batch within a few weeks. Reach out and we will figure out the best plan for you.",
  },
];

// ── USPs / Features ───────────────────────────────────────────

export interface Feature {
  id: string;
  title: string;
  genZTitle: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    id: "small-batches",
    title: "Small Batch Sizes",
    genZTitle: "No Lost-in-the-Crowd Vibes",
    description:
      "25-30 students per batch means every student gets personal attention. Teachers know your strengths, weaknesses, and exactly where you need to improve.",
    icon: "UsersRound",
  },
  {
    id: "proven-results",
    title: "Proven Track Record",
    genZTitle: "Results That Hit Different",
    description:
      "100% pass rate with students consistently scoring 85%+ in boards. Our methods are battle-tested across 8+ years and 500+ students.",
    icon: "Trophy",
  },
  {
    id: "doubt-solving",
    title: "Unlimited Doubt Solving",
    genZTitle: "Ask Anything, Anytime",
    description:
      "Dedicated Saturday doubt sessions, before/after class help, and a WhatsApp group for quick questions. No doubt goes unanswered here.",
    icon: "MessageCircleQuestion",
  },
  {
    id: "teaching-style",
    title: "Concept-First Teaching",
    genZTitle: "Learn It, Don't Just Mug It",
    description:
      "We focus on making you understand the 'why' behind every concept. Real-world examples, case studies, and practical applications over rote memorization.",
    icon: "Lightbulb",
  },
  {
    id: "affordable-fees",
    title: "Accessible Fee Structure",
    genZTitle: "Quality Without the Price Tag",
    description:
      "Competitive fees with flexible payment plans. Merit-based concessions available. Premium coaching should not mean premium prices.",
    icon: "BadgeIndianRupee",
  },
  {
    id: "weekly-tests",
    title: "Weekly Assessments",
    genZTitle: "Stay on Track, No Cap",
    description:
      "Regular chapter tests every week keep you accountable and exam-ready. Detailed performance analytics help you track your growth over time.",
    icon: "ClipboardCheck",
  },
];
