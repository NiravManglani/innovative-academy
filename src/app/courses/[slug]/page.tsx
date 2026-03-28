import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { academy as ACADEMY } from "@/data/academy";
import { CoursePageClient } from "./CoursePageClient";

// ─── Course Detail Data ──────────────────────────────────────────────────────

export interface CourseDetail {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  icon: string;
  gradient: string;
  boardType: string;
  duration: string;
  batchSize: string;
  syllabus: { topic: string; subtopics: string[] }[];
  batches: { name: string; time: string; days: string }[];
  features: { icon: string; title: string; description: string }[];
  methodology: { step: number; icon: string; title: string; description: string }[];
  learningOutcomes: string[];
  whoShouldJoin: string[];
  faqs: { question: string; answer: string }[];
  testimonial: { name: string; quote: string; score: string; year: string };
  seoKeywords: string[];
}

const courseDetails: Record<string, CourseDetail> = {
  "11th-commerce": {
    slug: "11th-commerce",
    title: "11th Commerce",
    subtitle: "Foundation arc begins - lay the groundwork for your commerce career",
    description: "Build your commerce foundation the right way. Accounts, Economics, and Business Studies taught with clarity that sticks.",
    fullDescription: "Class 11 Commerce is where your journey begins. At Innovative Academy, we don't just teach you the syllabus - we build the thinking patterns that will carry you through 12th boards, CA Foundation, and beyond. Our approach focuses on conceptual clarity from day one, ensuring you never have to 're-learn' anything later.",
    icon: "BookOpen",
    gradient: "from-teal-500 to-teal-600",
    boardType: "GSEB / CBSE",
    duration: "Full Academic Year",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Accountancy", subtopics: ["Introduction to Accounting", "Theory Base of Accounting", "Recording of Transactions", "Ledger & Trial Balance", "Bank Reconciliation Statement", "Depreciation, Provisions & Reserves"] },
      { topic: "Business Studies", subtopics: ["Nature & Purpose of Business", "Forms of Business Organisation", "Public, Private & Global Enterprises", "Business Services", "Emerging Modes of Business", "Social Responsibility of Business"] },
      { topic: "Economics", subtopics: ["Introduction to Micro Economics", "Consumer Equilibrium & Demand", "Producer Behaviour & Supply", "Forms of Market", "Simple Applications of Demand & Supply"] },
      { topic: "Statistics", subtopics: ["Collection & Organisation of Data", "Measures of Central Tendency", "Measures of Dispersion", "Correlation", "Index Numbers"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 9:00 AM", days: "Mon - Sat" },
      { name: "Evening Batch", time: "5:00 PM - 7:00 PM", days: "Mon - Sat" },
    ],
    features: [
      { icon: "Users", title: "Small Batches", description: "15-20 students max for personalized attention" },
      { icon: "ClipboardCheck", title: "Weekly Tests", description: "Regular assessments to track your progress" },
      { icon: "MessageCircle", title: "Doubt Sessions", description: "Dedicated doubt-solving every week" },
      { icon: "BookOpen", title: "Study Material", description: "Comprehensive notes and practice sets" },
      { icon: "FileText", title: "Practice Papers", description: "Board-pattern papers for exam readiness" },
      { icon: "Heart", title: "Personal Attention", description: "Individual progress tracking for each student" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Concept First", description: "Crystal-clear explanations with real-world examples. We teach the 'why' before the 'how'." },
      { step: 2, icon: "PenTool", title: "Practice Deep", description: "Targeted problem sets from basic to board-level. Build muscle memory through progressive difficulty." },
      { step: 3, icon: "FileCheck", title: "Test Weekly", description: "Board-pattern weekly tests with detailed analysis. Know exactly where you stand." },
      { step: 4, icon: "Trophy", title: "Master It", description: "Revision cycles and exam strategy. Walk into the exam hall owning every concept." },
    ],
    learningOutcomes: [
      "Strong foundation in all core commerce subjects",
      "Ability to solve accounting problems with speed and accuracy",
      "Clear understanding of micro-economic principles",
      "Confidence in business studies concepts and frameworks",
      "Exam-ready preparation from the very first month",
    ],
    whoShouldJoin: [
      "Students entering 11th Commerce (GSEB or CBSE)",
      "Students who want strong fundamentals for CA/CS prep later",
      "Anyone looking for focused, small-batch coaching in Gandhidham",
    ],
    faqs: [
      { question: "Do you cover both GSEB and CBSE syllabus?", answer: "Yes, we offer batches for both GSEB and CBSE boards. The core concepts remain the same, but we customize our practice papers and exam prep to match your specific board pattern." },
      { question: "Can I join if I'm weak in maths?", answer: "Absolutely. Commerce maths is different from science maths. We start from basics and build up gradually. Many of our top scorers were initially anxious about numbers - they just needed the right teaching approach." },
      { question: "What if I miss a class?", answer: "We provide recorded session summaries and extra doubt-solving support for students who miss classes. We also offer catch-up sessions to ensure you don't fall behind." },
      { question: "How are the weekly tests conducted?", answer: "Every Saturday, we conduct a test covering that week's topics. Results are shared within 2 days along with detailed analysis of your strengths and weak areas." },
    ],
    testimonial: { name: "Dev Sharma", quote: "The teaching style is genuinely different. Sir makes even the most boring topics feel interesting. My CA Foundation prep started right from 11th because of the clarity I got here.", score: "92%", year: "2023" },
    seoKeywords: ["11th commerce coaching in Gandhidham", "class 11 commerce tuition Kutch", "11th commerce classes Gujarat", "GSEB 11th commerce coaching"],
  },

  "12th-commerce": {
    slug: "12th-commerce",
    title: "12th Commerce",
    subtitle: "Board-ready, stress-free - ace your boards with confidence",
    description: "Board prep that actually works. Master every concept, ace every paper, walk in confident.",
    fullDescription: "12th Commerce boards can feel overwhelming, but not when you have the right preparation. At Innovative Academy, we have a proven system that has produced consistent 90%+ scorers year after year. Our board prep is systematic, thorough, and designed to eliminate surprises on exam day.",
    icon: "GraduationCap",
    gradient: "from-teal-400 to-teal-500",
    boardType: "GSEB / CBSE",
    duration: "Full Academic Year",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Accountancy", subtopics: ["Accounting for Partnership", "Reconstitution of Partnership", "Dissolution of Partnership Firm", "Accounting for Share Capital", "Issue & Redemption of Debentures", "Financial Statement Analysis", "Cash Flow Statement"] },
      { topic: "Business Studies", subtopics: ["Nature & Significance of Management", "Principles of Management", "Business Environment", "Planning & Organising", "Staffing, Directing & Controlling", "Financial & Marketing Management", "Consumer Protection"] },
      { topic: "Economics", subtopics: ["National Income & Related Aggregates", "Money & Banking", "Government Budget", "Balance of Payments", "Determination of Income & Employment"] },
      { topic: "Statistics", subtopics: ["Time Series", "Index Numbers", "Probability", "Correlation & Regression", "Statistical Quality Control"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 9:30 AM", days: "Mon - Sat" },
      { name: "Evening Batch", time: "4:30 PM - 7:00 PM", days: "Mon - Sat" },
    ],
    features: [
      { icon: "Users", title: "Small Batches", description: "15-20 students max for focused board prep" },
      { icon: "ClipboardCheck", title: "Weekly Tests", description: "Board-pattern tests every single week" },
      { icon: "MessageCircle", title: "Doubt Sessions", description: "Extra doubt-solving before board exams" },
      { icon: "BookOpen", title: "Complete Material", description: "Notes, solved examples, and revision sheets" },
      { icon: "FileText", title: "Board Papers", description: "15+ years of past papers with solutions" },
      { icon: "Heart", title: "Exam Strategy", description: "Time management and presentation coaching" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Concept Clarity", description: "Every chapter taught with depth and real-world relevance. No rote learning allowed." },
      { step: 2, icon: "PenTool", title: "Intensive Practice", description: "Board-pattern questions from day one. By exam day, you've seen every question type." },
      { step: 3, icon: "FileCheck", title: "Mock Boards", description: "Full-length board simulations under exam conditions. Build confidence before the real thing." },
      { step: 4, icon: "Trophy", title: "Score Maximisation", description: "Presentation tips, step-marking strategy, and time management for those extra marks." },
    ],
    learningOutcomes: [
      "Complete mastery of the 12th Commerce syllabus",
      "Board exam confidence with mock test experience",
      "Strong accounting skills including partnership and company accounts",
      "Macroeconomic understanding for real-world application",
      "90%+ board score potential with consistent preparation",
    ],
    whoShouldJoin: [
      "Students in 12th Commerce (GSEB or CBSE)",
      "Students aiming for 90%+ in board exams",
      "Anyone preparing for competitive exams alongside boards",
    ],
    faqs: [
      { question: "What's your track record for board results?", answer: "Our students have consistently scored 90%+ in boards. Multiple toppers from Gandhidham have come from our coaching, including students who scored 97% and 98% in recent years." },
      { question: "Do you provide board exam tips and strategies?", answer: "Absolutely. We don't just teach the subject - we teach you how to present answers, manage time, and maximize marks through step-wise solutions and board-specific formatting." },
      { question: "How early should I start preparing for boards?", answer: "The earlier the better. Ideally, join at the start of 12th. We also accept mid-session admissions with catch-up support, but starting early gives you the best advantage." },
      { question: "Do you help with competitive exam prep alongside boards?", answer: "Yes. Our teaching approach builds the conceptual foundation needed for CA Foundation, CS Foundation, and other competitive exams. Many of our 12th Commerce students transition smoothly into professional courses." },
    ],
    testimonial: { name: "Kavya Joshi", quote: "Weekly tests were annoying at first but they literally saved my boards. I knew exactly where I stood every single week. No surprises in the exam hall.", score: "98%", year: "2024" },
    seoKeywords: ["12th commerce coaching in Gandhidham", "board exam preparation Kutch", "12th commerce classes Gujarat", "GSEB 12th commerce tuition"],
  },

  "ca-foundation": {
    slug: "ca-foundation",
    title: "CA Foundation",
    subtitle: "The grind starts here - first step to becoming a Chartered Accountant",
    description: "Your CA journey starts here. Rigorous, structured prep for India's toughest professional exam.",
    fullDescription: "CA Foundation is the gateway to one of India's most prestigious professional qualifications. At Innovative Academy, we provide structured, exam-focused coaching that covers all four papers with the depth and rigor required to clear in the first attempt. Our approach combines concept building with intensive practice under exam conditions.",
    icon: "Award",
    gradient: "from-emerald-400 to-teal-600",
    boardType: "Professional",
    duration: "4-6 Months Intensive",
    batchSize: "12-15 Students",
    syllabus: [
      { topic: "Paper 1: Accounting", subtopics: ["Accounting Standards", "Partnership Accounts", "Company Accounts", "Financial Statements of NFP", "Accounting from Incomplete Records", "Cash Flow Statement"] },
      { topic: "Paper 2: Business Laws & BCR", subtopics: ["Indian Contract Act", "Sale of Goods Act", "Indian Partnership Act", "Limited Liability Partnership", "Business Correspondence", "Communication Skills"] },
      { topic: "Paper 3: Business Mathematics & Statistics", subtopics: ["Ratios & Proportions", "Equations", "Sequences & Series", "Measures of Central Tendency", "Measures of Dispersion", "Probability", "Correlation & Regression"] },
      { topic: "Paper 4: Business Economics", subtopics: ["Introduction to Business Economics", "Theory of Demand & Supply", "Production & Cost Theory", "Price Determination", "Indian Economy", "Money & Banking"] },
    ],
    batches: [
      { name: "Morning Batch", time: "6:30 AM - 9:30 AM", days: "Mon - Sat" },
      { name: "Evening Batch", time: "5:00 PM - 8:00 PM", days: "Mon - Sat" },
    ],
    features: [
      { icon: "Users", title: "Micro Batches", description: "12-15 students only for CA-level focus" },
      { icon: "ClipboardCheck", title: "Mock Tests", description: "Full-length ICAI-pattern mocks regularly" },
      { icon: "MessageCircle", title: "Daily Doubts", description: "Doubt sessions available every single day" },
      { icon: "BookOpen", title: "ICAI Material", description: "Study material aligned with ICAI standards" },
      { icon: "FileText", title: "Past Papers", description: "10+ years of past CA Foundation papers solved" },
      { icon: "Heart", title: "Mentorship", description: "One-on-one guidance for CA career planning" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Foundation Build", description: "Core concepts taught with exam-oriented depth. Every topic covered as ICAI expects." },
      { step: 2, icon: "PenTool", title: "Problem Solving", description: "Hundreds of MCQs and descriptive problems practiced. Speed and accuracy both developed." },
      { step: 3, icon: "FileCheck", title: "Mock Exams", description: "ICAI-pattern full-length mocks. Experience the real exam before the real exam." },
      { step: 4, icon: "Trophy", title: "Final Push", description: "Last-month revision bootcamp with revision notes, quick reference sheets, and exam strategy." },
    ],
    learningOutcomes: [
      "Complete readiness for all 4 CA Foundation papers",
      "MCQ solving speed for objective papers",
      "Descriptive answer writing skills for subjective papers",
      "ICAI exam pattern familiarity through mock tests",
      "Confidence to attempt CA Foundation in first sitting",
    ],
    whoShouldJoin: [
      "Students who have cleared or are appearing for 12th Commerce",
      "Commerce graduates looking to start their CA journey",
      "Anyone registered for ICAI CA Foundation course",
    ],
    faqs: [
      { question: "Can I start CA Foundation while in 12th?", answer: "You can register with ICAI after passing 10th, but you can only appear for the exam after completing 12th. We recommend starting preparation alongside 12th for the best results." },
      { question: "What's your CA Foundation pass rate?", answer: "Our students have a significantly higher pass rate than the national average. We focus on quality over quantity, which is why we keep batch sizes small and coaching intensive." },
      { question: "Do you cover all 4 papers?", answer: "Yes, we provide comprehensive coaching for all 4 papers: Accounting, Business Laws & BCR, Business Mathematics & Statistics, and Business Economics. Each paper gets dedicated time and practice." },
      { question: "Is online doubt support available?", answer: "Yes, we have a WhatsApp group for quick doubt resolution and scheduled online sessions for detailed problem-solving outside class hours." },
    ],
    testimonial: { name: "Nisha Desai", quote: "The doubt-solving sessions are unmatched. No matter how silly my question was, it always got answered. That kind of environment builds real confidence.", score: "Cleared", year: "2024" },
    seoKeywords: ["CA Foundation coaching in Gandhidham", "CA Foundation classes Kutch", "ICAI coaching Gandhidham", "chartered accountant coaching Gujarat"],
  },

  "accountancy": {
    slug: "accountancy",
    title: "Accountancy Mastery",
    subtitle: "Numbers don't lie - become fluent in the language of business",
    description: "From journal entries to final accounts - master accountancy with real-world examples and practice.",
    fullDescription: "Accountancy is the backbone of commerce. Whether you're in 11th, 12th, or preparing for professional exams, your accountancy skills determine your success. At Innovative Academy, we teach accountancy as a skill, not just a subject. Our students don't just pass - they master every concept with speed and precision.",
    icon: "Calculator",
    gradient: "from-blue-400 to-indigo-600",
    boardType: "All Levels",
    duration: "Flexible (Subject-wise)",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Foundation Level", subtopics: ["Introduction to Accounting", "Accounting Equation", "Journal Entries", "Ledger Posting", "Trial Balance", "Bank Reconciliation Statement"] },
      { topic: "Intermediate Level", subtopics: ["Depreciation Methods", "Provisions & Reserves", "Bills of Exchange", "Rectification of Errors", "Final Accounts (Sole Trader)"] },
      { topic: "Advanced Level", subtopics: ["Partnership Accounts", "Company Accounts", "Analysis of Financial Statements", "Cash Flow Statement", "Accounting Ratios"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 8:30 AM", days: "Mon, Wed, Fri" },
      { name: "Evening Batch", time: "5:00 PM - 6:30 PM", days: "Tue, Thu, Sat" },
    ],
    features: [
      { icon: "Users", title: "Focused Groups", description: "Small groups for intensive practice" },
      { icon: "ClipboardCheck", title: "Daily Practice", description: "Solve problems every single day" },
      { icon: "MessageCircle", title: "Instant Doubts", description: "Get your doubts cleared on the spot" },
      { icon: "BookOpen", title: "Practice Sets", description: "Hundreds of graded problems to solve" },
      { icon: "FileText", title: "Solved Examples", description: "Step-by-step solved examples library" },
      { icon: "Heart", title: "Speed Building", description: "Timed practice for exam speed" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Understand", description: "Every accounting principle explained with logic and real-life business scenarios." },
      { step: 2, icon: "PenTool", title: "Practice", description: "Daily problem-solving with increasing difficulty. Build speed and accuracy together." },
      { step: 3, icon: "FileCheck", title: "Test", description: "Regular tests to ensure retention and identify gaps before they become problems." },
      { step: 4, icon: "Trophy", title: "Excel", description: "Advanced problem-solving and exam tricks that separate good scores from great ones." },
    ],
    learningOutcomes: [
      "Flawless journal entries and ledger posting",
      "Speed in solving final accounts and balance sheets",
      "Mastery of partnership and company accounts",
      "Ability to analyze financial statements",
      "Exam-ready accountancy skills for any board or exam",
    ],
    whoShouldJoin: [
      "11th or 12th Commerce students needing accountancy support",
      "Students preparing for CA/CS/CMA Foundation",
      "Anyone who finds accountancy challenging and wants expert guidance",
    ],
    faqs: [
      { question: "Is this a separate course or part of 11th/12th coaching?", answer: "Both options are available. You can join our subject-specific accountancy batch if you only need help with this subject, or it's included in our comprehensive 11th/12th Commerce coaching." },
      { question: "I'm really weak in accounts. Can I still join?", answer: "That's exactly why this course exists. We start from the absolute basics and build up. Many of our best accountancy students started with zero confidence and ended with distinction scores." },
      { question: "How much practice is involved?", answer: "A lot. Accountancy is a practice-heavy subject. We assign daily problems and conduct regular timed tests. The more you practice, the better you get - there are no shortcuts." },
    ],
    testimonial: { name: "Riya Patel", quote: "Innovative Academy completely changed how I looked at commerce. The small batch size meant I could actually ask doubts without feeling awkward. Scored 95% in boards!", score: "95%", year: "2024" },
    seoKeywords: ["accountancy classes in Gandhidham", "accountancy coaching Kutch", "accounts tuition Gandhidham", "accountancy tutor Gujarat"],
  },

  "economics": {
    slug: "economics",
    title: "Economics Deep Dive",
    subtitle: "Supply meets demand - understand the forces that shape the world",
    description: "Micro and Macro economics explained so well, you'll actually enjoy studying them.",
    fullDescription: "Economics isn't just graphs and formulas - it's understanding how the world works. At Innovative Academy, we bring economics alive with real-world examples, current events, and interactive discussions. Whether it's microeconomics or macroeconomics, our students develop genuine understanding that helps them both in exams and in life.",
    icon: "TrendingUp",
    gradient: "from-purple-400 to-violet-600",
    boardType: "All Levels",
    duration: "Flexible (Subject-wise)",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Microeconomics", subtopics: ["Introduction to Economics", "Consumer Equilibrium (Utility & Indifference Curve)", "Demand & Law of Demand", "Elasticity of Demand", "Production & Returns to Factor", "Cost & Revenue", "Supply & Market Equilibrium"] },
      { topic: "Macroeconomics", subtopics: ["National Income Concepts", "Circular Flow of Income", "Money & Banking", "Government Budget & Economy", "Balance of Payments", "Determination of Income & Employment", "AD-AS Model"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 8:30 AM", days: "Tue, Thu, Sat" },
      { name: "Evening Batch", time: "5:00 PM - 6:30 PM", days: "Mon, Wed, Fri" },
    ],
    features: [
      { icon: "Users", title: "Interactive Classes", description: "Discussion-based learning with real examples" },
      { icon: "ClipboardCheck", title: "Concept Tests", description: "Quick tests after every major topic" },
      { icon: "MessageCircle", title: "Current Affairs", description: "Economics linked to current events" },
      { icon: "BookOpen", title: "Diagram Mastery", description: "Perfect your economic diagrams" },
      { icon: "FileText", title: "Numerical Practice", description: "Board-pattern numericals solved daily" },
      { icon: "Heart", title: "Answer Writing", description: "HOTS and value-based answer training" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Real-World Connect", description: "Every concept taught with current real-world examples. Economics becomes interesting, not boring." },
      { step: 2, icon: "PenTool", title: "Diagram Drill", description: "Master every economic diagram. Clear labeling, accurate curves, perfect presentation." },
      { step: 3, icon: "FileCheck", title: "Application Test", description: "HOTS and application-based questions to build analytical thinking." },
      { step: 4, icon: "Trophy", title: "Exam Mastery", description: "Answer writing practice, mark distribution strategy, and time management for the exam." },
    ],
    learningOutcomes: [
      "Clear understanding of micro and macro economic theories",
      "Perfect economic diagrams for board exams",
      "Ability to analyze economic policies and current events",
      "Numerical problem-solving in national income and other topics",
      "High-scoring answer writing for economics board papers",
    ],
    whoShouldJoin: [
      "11th or 12th Commerce students needing economics coaching",
      "Students who find economics confusing or boring",
      "Anyone preparing for competitive exams with economics component",
    ],
    faqs: [
      { question: "Is economics mostly theory or numerical?", answer: "It's a mix of both. Micro has more diagrams and theory, while Macro has important numericals (like national income). We ensure you master both aspects." },
      { question: "How do you make economics interesting?", answer: "We connect every concept to real-world examples and current events. When you understand why prices rise or how RBI policies affect your life, economics stops being boring." },
      { question: "Are diagrams really that important?", answer: "Extremely important. A well-drawn, properly labeled diagram can earn you full marks on its own. We drill diagram practice until it becomes second nature." },
    ],
    testimonial: { name: "Arjun Patel", quote: "Economics went from my weakest subject to my highest scorer. The way concepts are connected to real life made everything click.", score: "95%", year: "2024" },
    seoKeywords: ["economics classes in Gandhidham", "economics coaching Kutch", "economics tuition Gandhidham", "micro macro economics coaching Gujarat"],
  },

  "business-studies": {
    slug: "business-studies",
    title: "Business Studies",
    subtitle: "Think like a CEO - understand how businesses really work",
    description: "Management principles, marketing, finance - understand business the way it actually works.",
    fullDescription: "Business Studies is often underestimated, but it's one of the most scoring subjects in commerce if taught right. At Innovative Academy, we go beyond textbook definitions. We teach management principles through case studies, real business examples, and interactive discussions that make concepts memorable and easy to write in exams.",
    icon: "Briefcase",
    gradient: "from-rose-400 to-pink-600",
    boardType: "All Levels",
    duration: "Flexible (Subject-wise)",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Management & Organisation", subtopics: ["Nature & Significance of Management", "Principles of Management (Fayol & Taylor)", "Business Environment", "Planning", "Organising", "Staffing", "Directing", "Controlling"] },
      { topic: "Business Finance & Marketing", subtopics: ["Financial Management", "Financial Markets", "Marketing Management", "Consumer Protection", "Entrepreneurship Development"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 8:30 AM", days: "Mon, Wed, Fri" },
      { name: "Evening Batch", time: "5:00 PM - 6:30 PM", days: "Tue, Thu, Sat" },
    ],
    features: [
      { icon: "Users", title: "Case Study Method", description: "Learn through real business case studies" },
      { icon: "ClipboardCheck", title: "Answer Practice", description: "Practice board-style answers weekly" },
      { icon: "MessageCircle", title: "Group Discussions", description: "Build understanding through discussion" },
      { icon: "BookOpen", title: "Smart Notes", description: "Concise notes for quick revision" },
      { icon: "FileText", title: "MCQ Practice", description: "Objective question bank for practice" },
      { icon: "Heart", title: "Scoring Strategy", description: "How to score full marks in BST" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Concept + Case", description: "Every theory taught with a real business case study. Fayol's principles through actual companies." },
      { step: 2, icon: "PenTool", title: "Write It Out", description: "Answer writing practice from week one. Learn the format, length, and style that scores." },
      { step: 3, icon: "FileCheck", title: "Test & Review", description: "Regular tests with detailed feedback on your answer quality and content." },
      { step: 4, icon: "Trophy", title: "Score Max", description: "Revision techniques, memory aids, and exam-day strategy for maximum marks." },
    ],
    learningOutcomes: [
      "Deep understanding of management functions and principles",
      "Ability to analyze business scenarios and apply concepts",
      "High-scoring answer writing for board exams",
      "Knowledge of financial markets and marketing concepts",
      "Case study analysis skills for competitive exams",
    ],
    whoShouldJoin: [
      "11th or 12th Commerce students studying Business Studies",
      "Students who struggle with long-answer questions in BST",
      "Anyone who wants to score 90%+ in Business Studies",
    ],
    faqs: [
      { question: "Is Business Studies just mugging up definitions?", answer: "Not at all - that's the wrong approach. We teach through understanding and case studies. When you understand the 'why' behind each principle, you can write your own answers instead of memorising." },
      { question: "How do I score full marks in BST?", answer: "Three things: understand the concept, write in proper format (definition + explanation + example), and practice enough past papers. We train you on all three." },
      { question: "Is BST important for CA/CS preparation?", answer: "Yes. Business Studies concepts directly feed into CA IPCC and CS Executive papers. A strong BST foundation in 11th-12th gives you a significant advantage later." },
    ],
    testimonial: { name: "Sneha Mehta", quote: "Business Studies went from a subject I dreaded to one I aced. The case study approach made every concept stick in my mind.", score: "96%", year: "2023" },
    seoKeywords: ["business studies classes in Gandhidham", "BST coaching Kutch", "business studies tuition Gandhidham", "management coaching Gujarat"],
  },

  "statistics": {
    slug: "statistics",
    title: "Statistics & Maths",
    subtitle: "Data goes brr - conquer numbers with confidence",
    description: "Probability, correlation, index numbers - we make stats click, not confuse.",
    fullDescription: "Statistics and Business Mathematics can be intimidating for commerce students, but they don't have to be. At Innovative Academy, we break down complex statistical concepts into simple, step-by-step processes. With enough practice and the right guidance, statistics becomes one of the easiest subjects to score in.",
    icon: "PieChart",
    gradient: "from-teal-400 to-blue-600",
    boardType: "All Levels",
    duration: "Flexible (Subject-wise)",
    batchSize: "15-20 Students",
    syllabus: [
      { topic: "Statistics", subtopics: ["Collection & Presentation of Data", "Measures of Central Tendency", "Measures of Dispersion", "Correlation Analysis", "Regression Analysis", "Index Numbers", "Time Series Analysis", "Probability"] },
      { topic: "Business Mathematics", subtopics: ["Ratios & Proportions", "Simple & Compound Interest", "Equations (Linear & Quadratic)", "Sequences & Series (AP, GP, HP)", "Sets, Functions & Relations", "Permutations & Combinations", "Logarithms"] },
    ],
    batches: [
      { name: "Morning Batch", time: "7:00 AM - 8:30 AM", days: "Tue, Thu, Sat" },
      { name: "Evening Batch", time: "5:00 PM - 6:30 PM", days: "Mon, Wed, Fri" },
    ],
    features: [
      { icon: "Users", title: "Step-by-Step", description: "Every formula broken down into simple steps" },
      { icon: "ClipboardCheck", title: "Formula Drills", description: "Regular formula recall and application tests" },
      { icon: "MessageCircle", title: "Problem Solving", description: "Live problem-solving in every class" },
      { icon: "BookOpen", title: "Formula Sheets", description: "Quick-reference formula sheets provided" },
      { icon: "FileText", title: "Graded Problems", description: "Problems from basic to advanced level" },
      { icon: "Heart", title: "Calculator Tips", description: "Efficient calculator usage for speed" },
    ],
    methodology: [
      { step: 1, icon: "Lightbulb", title: "Formula Logic", description: "Understand why each formula works, not just how. Logic prevents forgetting." },
      { step: 2, icon: "PenTool", title: "Solve Daily", description: "At least 10 problems per day. There's no substitute for practice in maths." },
      { step: 3, icon: "FileCheck", title: "Speed Tests", description: "Timed problem-solving to build exam-day speed and confidence." },
      { step: 4, icon: "Trophy", title: "Full Marks", description: "Step-marking awareness and presentation tips to ensure zero marks lost." },
    ],
    learningOutcomes: [
      "Confidence in solving all types of statistical problems",
      "Speed and accuracy in calculations",
      "Mastery of all important formulas and their applications",
      "Ability to interpret data and draw conclusions",
      "Full marks potential in statistics and maths papers",
    ],
    whoShouldJoin: [
      "Commerce students who struggle with statistics or maths",
      "Students preparing for CA Foundation Paper 3",
      "Anyone who wants to turn maths from weakness to strength",
    ],
    faqs: [
      { question: "I'm terrible at maths. Can I still do well?", answer: "Commerce maths is formula-based and procedural. If you can follow steps and practice regularly, you can score very well. We've helped many 'maths-phobic' students score above 90% in statistics." },
      { question: "How many formulas do I need to remember?", answer: "There are about 30-40 key formulas across statistics and business maths. We provide formula sheets and teach memory techniques to make retention easy." },
      { question: "Is a calculator allowed in exams?", answer: "It depends on your board and exam. We teach both calculator-efficient and manual methods so you're prepared either way." },
    ],
    testimonial: { name: "Rohan Desai", quote: "Statistics was my nightmare subject until I joined here. The step-by-step approach made everything so logical. Scored 94% - never thought I'd say that about maths!", score: "94%", year: "2023" },
    seoKeywords: ["statistics classes in Gandhidham", "business maths coaching Kutch", "statistics tuition Gandhidham", "commerce maths coaching Gujarat"],
  },
};

// ─── generateStaticParams ────────────────────────────────────────────────────

export async function generateStaticParams() {
  return Object.keys(courseDetails).map((slug) => ({ slug }));
}

// ─── generateMetadata ────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courseDetails[slug];

  if (!course) {
    return { title: "Course Not Found" };
  }

  const title = `${course.title} Coaching in Gandhidham`;
  const description = `${course.fullDescription.slice(0, 155)}...`;

  return {
    title,
    description,
    keywords: course.seoKeywords,
    openGraph: {
      title: `${title} | Innovative Academy`,
      description,
      url: `https://innovativeacademy.in/courses/${course.slug}`,
      images: [
        {
          url: "https://innovativeacademy.in/og-image.jpg",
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
      canonical: `https://innovativeacademy.in/courses/${course.slug}`,
    },
  };
}

// ─── Page Component ──────────────────────────────────────────────────────────

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courseDetails[slug];

  if (!course) {
    notFound();
  }

  // JSON-LD Course Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.fullDescription,
    url: `https://innovativeacademy.in/courses/${course.slug}`,
    provider: {
      "@type": "EducationalOrganization",
      name: ACADEMY.name,
      url: "https://innovativeacademy.in",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: course.duration,
      instructor: {
        "@type": "Organization",
        name: ACADEMY.name,
      },
    },
    educationalLevel:
      course.boardType === "Professional" ? "Professional" : "Secondary",
    inLanguage: ["en", "hi", "gu"],
  };

  // Breadcrumb Schema
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://innovativeacademy.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: "https://innovativeacademy.in/courses",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: course.title,
        item: `https://innovativeacademy.in/courses/${course.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="bg-navy-dark border-b border-white/5"
      >
        <div className="mx-auto max-w-7xl px-6 py-3">
          <ol className="flex items-center gap-2 text-sm text-white/40">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/courses" className="hover:text-gold transition-colors">
                Courses
              </Link>
            </li>
            <li>/</li>
            <li className="text-gold">{course.title}</li>
          </ol>
        </div>
      </nav>

      <CoursePageClient course={course} />
    </>
  );
}
