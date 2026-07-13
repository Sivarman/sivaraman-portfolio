import { Code2, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/icons";
import type {
  Achievement,
  Certification,
  ExperienceItem,
  NavLink,
  Project,
  SkillCategory,
  SocialLink,
  TimelineItem,
} from "@/types";

export const SITE_CONFIG = {
  name: "Sivaraman G",
  title: "Sivaraman G — Software Engineer & AI Developer",
  shortTitle: "Sivaraman G",
  description:
    "Computer Science Engineering student at Madras Institute of Technology, Anna University, building AI-powered, full-stack products with Next.js, FastAPI, LangGraph, and Gemini AI.",
  url: "https://sivaraman-portfolio.vercel.app",
  email: "ramangsiva2508@gmail.com",
  phone: "+91 6383944692",
  location: "Chennai, Tamil Nadu, India",
  keywords: [
    "Sivaraman G",
    "Software Engineer",
    "AI Developer",
    "Full Stack Developer",
    "Backend Engineer",
    "Next.js Developer",
    "FastAPI",
    "LangGraph",
    "Gemini AI",
    "Madras Institute of Technology",
    "Portfolio",
  ],
  resumeUrl: "/resume.pdf",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Sivarman",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sivaraman-g-469635326",
    icon: LinkedinIcon,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Siva_raman25",
    icon: Code2,
  },
  {
    label: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: Mail,
  },
];

export const ROTATING_TITLES: string[] = [
  "Software Engineer",
  "AI Developer",
  "Full Stack Developer",
  "Backend Engineer",
  "Problem Solver",
];

export const INTERESTS: string[] = [
  "Artificial Intelligence",
  "Full Stack Development",
  "Distributed Systems",
  "Backend Engineering",
  "Cloud Computing",
  "System Design",
];

export const ABOUT_BIO: string[] = [
  "I'm a Computer Science Engineering student at Madras Institute of Technology (MIT), Anna University, with a strong passion for Artificial Intelligence, Full Stack Development, Backend Engineering, and Distributed Systems.",
  "I build AI-powered applications using modern technologies including Next.js, FastAPI, LangGraph, Gemini AI, PostgreSQL, Docker, and TypeScript — turning ambitious ideas into scalable, production-ready software.",
  "I enjoy solving real-world problems through well-architected systems, and I continuously strive to build products that combine thoughtful design with robust engineering. My goal is to become a software engineer creating impactful AI-driven applications used by millions.",
];

export const EDUCATION = {
  degree: "B.E Computer Science Engineering",
  institution: "Madras Institute of Technology",
  university: "Anna University",
  duration: "2024 – 2028",
  cgpa: "7.28",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 78 },
      { name: "C", level: 75 },
      { name: "C++", level: 72 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 85 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout-grid",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "TailwindCSS", level: 90 },
      { name: "React Native", level: 75 },
      { name: "Expo", level: 72 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "FastAPI", level: 88 },
      { name: "REST APIs", level: 90 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "Redis", level: 75 },
      { name: "Prisma ORM", level: 80 },
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: "brain-circuit",
    skills: [
      { name: "LangGraph", level: 85 },
      { name: "Gemini API", level: 88 },
      { name: "OCR", level: 78 },
      { name: "RAG", level: 82 },
      { name: "Prompt Engineering", level: 90 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "wrench",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Docker", level: 80 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
      { name: "Linux", level: 78 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "sbi-mitra",
    slug: "sbi-mitra",
    title: "SBI Mitra",
    tagline: "AI-Powered Digital Banking Companion",
    description:
      "AI-powered Digital Banking Companion developed for the Global FinTech Fest 2026 SBI Hackathon.",
    overview:
      "SBI Mitra is a multi-agent AI companion designed to make digital banking accessible, safe, and engaging for every SBI customer. It combines a voice-first assistant, fraud awareness coaching, and a personalized Digital Inclusion Score to help users build healthy financial habits while navigating banking services confidently.",
    architecture:
      "A Next.js frontend communicates with a FastAPI backend that orchestrates a LangGraph multi-agent pipeline. Specialized agents handle intent classification, fraud detection, financial guidance, and voice interaction, backed by Gemini API for reasoning and PostgreSQL + Redis for persistence and low-latency session state — all containerized with Docker for reproducible deployment.",
    challenges: [
      "Coordinating multiple autonomous AI agents without conflicting responses",
      "Designing a Digital Inclusion Score that is fair, explainable, and multilingual",
      "Building a low-latency voice assistant pipeline suitable for hackathon demo constraints",
      "Structuring fraud-awareness nudges that inform without alarming users",
    ],
    features: [
      "Multi-Agent AI",
      "Voice Assistant",
      "Digital Inclusion Score",
      "Fraud Awareness",
      "Gamification",
      "Personalized Recommendations",
      "Multilingual Support",
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "LangGraph",
      "Gemini API",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    github: "https://github.com/Sivarman/sbi-mitra",
    status: "live",
    statusLabel: "Hackathon Build",
    featured: true,
    roadmap: [
      { label: "Multi-agent orchestration with LangGraph", done: true },
      { label: "Voice assistant integration", done: true },
      { label: "Digital Inclusion Score engine", done: true },
      { label: "Expanded regional language support", done: false },
    ],
    coverImage: "/projects/sbi-mitra/landing-page.png",
    screenshots: [
      "/projects/sbi-mitra/dashboard-overview.png",
      "/projects/sbi-mitra/ai-chat.png",
      "/projects/sbi-mitra/fraud-detection.png",
      "/projects/sbi-mitra/missions-overview.png",
    ],
    screenshotOrientation: "landscape",
    gradient: "from-blue-500 via-indigo-500 to-purple-600",
  },
  {
    id: "finpilot-ai",
    slug: "finpilot-ai",
    title: "FinPilot AI",
    tagline: "AI-Powered Personal Finance Assistant",
    description:
      "AI-powered Personal Finance Assistant for intelligent expense tracking and financial insights.",
    overview:
      "FinPilot AI helps people understand where their money goes without manual bookkeeping. Receipts are scanned and categorized automatically, income is tracked alongside spending, and a Gemini-backed insights engine surfaces personalized, RAG-grounded recommendations to help users stay within budget.",
    architecture:
      "A React Native + Expo mobile app talks to a Node.js/Express API backed by PostgreSQL via Prisma ORM. An OCR pipeline extracts structured data from receipt images, which is normalized and categorized before being indexed for retrieval-augmented generation, powering the Gemini AI insights and voice assistant features.",
    challenges: [
      "Achieving reliable OCR accuracy across varied receipt formats and lighting",
      "Designing a categorization model that adapts to individual spending habits",
      "Building a RAG pipeline that grounds financial advice in the user's real transaction history",
      "Supporting a responsive, offline-friendly voice assistant on mobile",
    ],
    features: [
      "OCR Receipt Scanning",
      "Expense Categorization",
      "Income Tracking",
      "Voice Assistant",
      "AI Insights",
      "Budget Tracking",
      "Multilingual Support",
    ],
    techStack: [
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "OCR",
      "Gemini AI",
      "RAG",
    ],
    github: "https://github.com/Sivarman/finpilot-",
    status: "live",
    featured: true,
    roadmap: [
      { label: "OCR receipt scanning pipeline", done: true },
      { label: "AI-powered budget insights", done: true },
      { label: "Voice assistant for expense logging", done: true },
      { label: "Shared/family budgeting mode", done: false },
    ],
    coverImage: "/projects/finpilot/assistant.png",
    screenshots: [
      "/projects/finpilot/dashboard.png",
      "/projects/finpilot/assistant.png",
      "/projects/finpilot/analytics.png",
      "/projects/finpilot/reports.png",
    ],
    screenshotOrientation: "portrait",
    gradient: "from-emerald-500 via-teal-500 to-blue-600",
  },
  {
    id: "archmind-ai",
    slug: "archmind-ai",
    title: "ArchMind AI",
    tagline: "Interactive System Design Simulator",
    description:
      "AI-powered Interactive System Design Simulator for learning and designing scalable distributed systems.",
    overview:
      "ArchMind AI is a visual playground for learning system design — drag-and-drop architecture diagrams, get real-time critiques from an AI copilot, and work through structured system design challenges that mirror real-world distributed systems tradeoffs.",
    architecture:
      "A canvas-based visual architecture builder renders interactive node graphs in the browser, with an AI copilot service evaluating designs against scalability, reliability, and cost heuristics, then returning structured feedback and suggested refinements.",
    challenges: [
      "Modeling a flexible node/edge graph that represents real distributed system components",
      "Designing an AI evaluation rubric that gives consistent, actionable architecture feedback",
      "Visualizing distributed systems concepts like sharding, replication, and consensus interactively",
    ],
    features: [
      "Visual Architecture Builder",
      "AI Copilot",
      "Architecture Evaluation",
      "System Design Challenges",
      "Distributed Systems Visualization",
    ],
    techStack: ["Next.js", "TypeScript", "Gemini API", "LangGraph"],
    status: "in-progress",
    statusLabel: "Currently Building",
    featured: true,
    roadmap: [
      { label: "Visual architecture builder canvas", done: true },
      { label: "AI copilot design feedback", done: false },
      { label: "System design challenge library", done: false },
      { label: "Public beta release", done: false },
    ],
    screenshots: ["placeholder-1", "placeholder-2"],
    gradient: "from-fuchsia-500 via-purple-500 to-indigo-600",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI & Backend Engineer",
    organization: "Global FinTech Fest 2026 — SBI Hackathon",
    date: "2026",
    location: "Remote / On-site",
    summary:
      "Built SBI Mitra, an AI-powered digital banking companion, as part of a hackathon team competing at the Global FinTech Fest 2026 SBI Hackathon.",
    contributions: [
      "Designed and implemented the FastAPI backend powering the assistant's core services",
      "Integrated LangGraph to orchestrate a multi-agent system for intent handling and fraud awareness",
      "Connected Gemini AI for natural-language reasoning, recommendations, and the voice assistant",
      "Designed the PostgreSQL schema and Redis caching layer for session and inclusion-score data",
      "Contributed to the multi-agent architecture spanning banking guidance, fraud detection, and gamification",
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "timeline-education-start",
    date: "2024",
    title: "Started B.E. Computer Science Engineering",
    subtitle: "Madras Institute of Technology, Anna University",
    description:
      "Began undergraduate studies in Computer Science Engineering, building a foundation in data structures, algorithms, and systems programming.",
    type: "education",
  },
  {
    id: "timeline-learning-ai",
    date: "2025",
    title: "Deep dive into AI & Full-Stack Engineering",
    subtitle: "Self-directed learning",
    description:
      "Explored modern full-stack development with Next.js and FastAPI, and started building applied AI systems with LangGraph and the Gemini API.",
    type: "learning",
  },
  {
    id: "timeline-finpilot",
    date: "2026",
    title: "Built FinPilot AI",
    subtitle: "Personal Project",
    description:
      "Designed and shipped an AI-powered personal finance assistant with OCR receipt scanning, RAG-grounded insights, and a voice assistant on React Native.",
    type: "project",
  },
  {
    id: "timeline-hackathon",
    date: "2026",
    title: "Global FinTech Fest — SBI Hackathon",
    subtitle: "AI & Backend Engineer",
    description:
      "Built SBI Mitra with a team, engineering a multi-agent LangGraph pipeline and FastAPI backend under hackathon time constraints.",
    type: "hackathon",
  },
  {
    id: "timeline-archmind",
    date: "2026 — Present",
    title: "Building ArchMind AI",
    subtitle: "Personal Project · In Progress",
    description:
      "Currently designing an interactive system design simulator with an AI copilot to help engineers learn distributed systems visually.",
    type: "project",
  },
  {
    id: "timeline-ongoing",
    date: "Ongoing",
    title: "Continuous Learning Journey",
    subtitle: "System Design · Distributed Systems · Cloud",
    description:
      "Continuing to deepen expertise in system design, distributed systems, and cloud-native architecture through projects and self-study.",
    type: "learning",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  { label: "Projects Built", value: 8, suffix: "+" },
  { label: "Technologies Learned", value: 25, suffix: "+" },
  { label: "GitHub Repositories", value: 20, suffix: "+" },
  { label: "Coding Hours", value: 1200, suffix: "+" },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "2025",
    credentialUrl: "https://www.hackerrank.com/",
  },
];
