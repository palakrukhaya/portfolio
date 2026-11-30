/**
 * Single source of truth for all portfolio content.
 * Every section component reads from here — edit copy in this file only.
 */

export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface NavItem {
  id: SectionId;
  label: string;
}

export type SectionId =
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export interface ImpactStat {
  value: string;
  label: string;
}

export interface Profile {
  photo: { src: string; alt: string; width: number; height: number };
  name: string;
  monogram: string;
  domain: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  siteUrl: string;
  impact: readonly ImpactStat[];
  socials: readonly SocialLink[];
  liveDemo: { label: string; href: string };
}

export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "realtime"
  | "backend"
  | "databases"
  | "devops"
  | "ai"
  | "pm";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  description: string;
  skills: readonly string[];
}

export interface Facet {
  path: string;
  title: string;
  aside?: string;
  body: string;
  tags: readonly string[];
}

export interface Personality {
  version: string;
  status: string;
  tagline: string;
  motto: readonly [string, string];
  openTabs: string;
  intro: string;
  introDetail: string;
  lines: readonly [string, string];
  facets: readonly Facet[];
  closing: string;
  lastUpdated: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  period: string;
  badge: string;
  status: "building" | "production";
  stack: readonly string[];
  highlights: readonly string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface Role {
  title: string;
  period: string;
  location?: string;
  current?: boolean;
}

export interface Experience {
  company: string;
  employmentType: string;
  period: string;
  emoji: string;
  /** Roles held at this company, most recent first. */
  roles: readonly Role[];
  points: readonly string[];
  skills: readonly string[];
  current: boolean;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
}

export interface ContactItem {
  kind: "email" | "location" | "github" | "linkedin";
  label: string;
  value: string;
  href?: string;
}

/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: "Palak Rukhaya",
  monogram: "PR",
  photo: {
    src: "/palak.jpg",
    alt: "Portrait of Palak Rukhaya smiling, wearing round glasses",
    width: 800,
    height: 800,
  },
  domain: "palak.dev",
  role: "AI-native, 0-to-1 Full-Stack & Edge Engineer",
  headline:
    "Full-Stack & Edge Engineer — Building 0-to-1 Products with Next.js, Cloudflare & AI",
  summary:
    "AI-Focused Full-Stack Developer with 3+ years of experience building robust applications with Next.js, React, TypeScript, and PostgreSQL. Proven ability to architect and ship products from scratch independently, accelerate feature delivery using AI coding tools (Cursor, Claude Code, Codex, Kiro), and scale real-time backend architectures for platforms serving 350K+ active users.",
  location: "Chandigarh, India",
  email: "palakrukhaya@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://palak.dev",
  impact: [
    { value: "3+ Years", label: "Full-Stack Engineering" },
    { value: "350K+", label: "Active Users Scaled" },
    { value: "0 → 1", label: "Solo SaaS & AI-Accelerated Builder" },
    {
      value: "Edge & Real-Time",
      label: "Cloudflare Workers, Durable Objects & WebSockets",
    },
  ],
  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/palakrukhaya",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/palakrukhaya",
    },
    {
      platform: "email",
      label: "Email",
      href: "mailto:palakrukhaya@gmail.com",
    },
  ],
  liveDemo: {
    label: "Try AirPrompt Live",
    href: "https://teleprompter-swz9.onrender.com/",
  },
};

/** Personal flavour — from "describe my personality if it was a website". */
export const personality: Personality = {
  version: "v2.6",
  status: "Currently evolving",
  tagline: "A website about becoming, creating, and figuring it all out.",
  motto: ["Still becoming.", "Never just one thing."],
  openTabs: "A curious mind, a creative heart, and approximately 47 open tabs.",
  intro: "Engineer by profession. Dreamer by default.",
  introDetail:
    "I can debug a React component in an afternoon — and question my entire life plan by evening. Practical enough to solve the problem, imaginative enough to question the plan.",
  lines: ["Soft, but not fragile.", "Clear, but not ordinary."],
  facets: [
    {
      path: "/the-builder",
      title: "The Builder",
      body: "Logical and technical. I love clean code, well-designed systems, and turning a blank folder into a product people actually use.",
      tags: ["React", "Next.js", "problem solving", "curiosity"],
    },
    {
      path: "/the-dreamer",
      title: "The Dreamer",
      body: "The softer side — flowers, pretty things, music, small meaningful moments, and imagining another version of life.",
      tags: ["creativity", "beauty", "music", "imagination"],
    },
    {
      path: "/the-explorer",
      title: "The Explorer",
      body: "I want to travel, try new things, grow more independent, and see what life looks like outside the routine.",
      tags: ["adventure", "independence", "new beginnings"],
    },
    {
      path: "/the-overthinker",
      title: "The Overthinker",
      aside: "the 2 AM department",
      body: "Replaying conversations, questioning decisions, making ambitious plans — and opening 15 tabs for one small thing.",
      tags: ["reflection", "ambition", "self-discovery"],
    },
  ],
  closing: "Under construction. And that's the beauty of it.",
  lastUpdated: "Last updated: every single day.",
};

export const navItems: readonly NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Typed, standards-first foundations.",
    skills: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    description: "Product UIs for web and native.",
    skills: [
      "React.js",
      "Next.js (App Router)",
      "React Native",
      "Tailwind CSS",
      "Shadcn UI",
      "Lucide Icons",
    ],
  },
  {
    id: "realtime",
    label: "State & Real-Time",
    description: "Fresh data, synced everywhere.",
    skills: ["SWR", "WebSockets"],
  },
  {
    id: "backend",
    label: "Backend & Edge",
    description: "APIs that run close to users.",
    skills: [
      "Node.js",
      "Hono.js",
      "OpenNextJS",
      "REST API Integration",
      "Cloudflare Workers",
      "Cloudflare Durable Objects",
    ],
  },
  {
    id: "databases",
    label: "Databases & ORM",
    description: "Relational at heart, serverless when it counts.",
    skills: [
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "Drizzle ORM",
      "Node-Postgres (node-pg)",
      "Neon (Serverless PostgreSQL)",
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    description: "Automated, repeatable delivery.",
    skills: ["GitHub Actions", "CI/CD", "Serverless PostgreSQL"],
  },
  {
    id: "ai",
    label: "AI Dev Workflows",
    description: "Shipping faster with AI pair-programmers.",
    skills: ["Cursor", "Claude Code", "Codex", "Kiro"],
  },
  {
    id: "pm",
    label: "Project Management",
    description: "Clear scope, visible progress.",
    skills: ["Jira", "Trello", "Plane"],
  },
];

export const projects: readonly Project[] = [
  {
    slug: "airprompt",
    name: "AirPrompt",
    tagline: "Personal SaaS Project",
    period: "09/2026 – Present",
    badge: "Currently Building · Live Prototype",
    status: "building",
    stack: ["Hono.js", "SQLite", "WebSockets", "TypeScript"],
    highlights: [
      "Architected a standalone teleprompter application tailored for content creators, featuring remote WebSocket control for seamless cross-device script synchronization.",
      "Engineered a high-performance backend using Hono.js and SQLite, optimizing for low-latency data storage and real-time state management.",
      "Designed and integrated a tiered subscription structure with secure access controls and timeline-based script versioning to support a scalable SaaS monetization model.",
    ],
    liveUrl: "https://teleprompter-swz9.onrender.com/",
    liveLabel: "Live Prototype",
  },
];

export const experience: readonly Experience[] = [
  {
    company: "Convivity Technology Private Limited",
    employmentType: "Full-time",
    period: "Jul 2023 – Present",
    emoji: "🚀",
    current: true,
    roles: [
      {
        title: "Frontend Developer",
        period: "Dec 2025 – Present",
        location: "Mohali",
        current: true,
      },
      {
        title: "Junior Frontend Developer",
        period: "Jan 2025 – Dec 2025",
        location: "Mohali · On-site",
      },
      {
        title: "Associate Frontend Developer",
        period: "Jul 2023 – Dec 2024",
        location: "Yamunanagar, Haryana · Remote",
      },
    ],
    points: [
      "Contributed to scaling an ed-tech platform from 35K to 350K+ users by synchronizing business logic across legacy architectures, a Next.js monorepo, and React Native applications.",
      "Developed and delivered product features using React, Next.js, and TypeScript, leveraging AI-assisted development workflows with Cursor, Claude Code, and Kiro to accelerate development cycles.",
      "Engineered backend services and payment-related integrations, including ClassWallet, using PostgreSQL, Drizzle ORM, and Neon serverless databases.",
      "Built real-time state synchronization using Cloudflare Durable Objects, SQLite workers, and WebSockets.",
      "Optimized client-side data fetching and application state synchronization using SWR.",
      "Contributed to CI/CD workflows using GitHub Actions.",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "React Native",
      "PostgreSQL",
      "Drizzle ORM",
      "Durable Objects",
      "WebSockets",
      "SWR",
    ],
  },
  {
    company: "Codefeast",
    employmentType: "Part-time",
    period: "Nov 2022 – Feb 2023",
    emoji: "✍️",
    current: false,
    roles: [
      {
        title: "Content Strategist – MERN Stack",
        period: "Nov 2022 – Feb 2023",
      },
    ],
    points: [],
    skills: ["React.js", "MERN Stack"],
  },
  {
    company: "Valyu AI",
    employmentType: "Internship",
    period: "Jul 2022 – Nov 2022",
    emoji: "📊",
    current: false,
    roles: [
      {
        title: "Frontend Developer",
        period: "Jul 2022 – Nov 2022",
        location: "Gurugram, Haryana",
      },
    ],
    points: [
      "Engineered secure B2B fintech dashboards by integrating 15+ REST APIs for real-time financial data visualization and role-based access control.",
      "Refactored monolithic React architectures into reusable component libraries, eliminating code duplication and accelerating subsequent feature releases.",
    ],
    skills: ["React.js", "CSS", "REST APIs"],
  },
  {
    company: "Impinge Solutions",
    employmentType: "Apprenticeship",
    period: "Sep 2021 – Nov 2021",
    emoji: "🌱",
    current: false,
    roles: [
      {
        title: "MERN Stack Trainee",
        period: "Sep 2021 – Nov 2021",
        location: "Sahibzada Ajit Singh Nagar, Punjab",
      },
    ],
    points: [],
    skills: ["Express.js", "React.js"],
  },
  {
    company: "JMIT",
    employmentType: "Part-time",
    period: "Nov 2020 – Jan 2021",
    emoji: "🧑‍🏫",
    current: false,
    roles: [
      {
        title: "C Language Trainer",
        period: "Nov 2020 – Jan 2021",
        location: "Radaur, Haryana",
      },
    ],
    points: [],
    skills: ["C"],
  },
];

export const education: Education = {
  degree: "B.Tech in Information Technology",
  institution:
    "Seth Jai Parkash Mukand Lal Institute of Engineering and Technology (JMIT)",
  location: "Radaur, Haryana",
  period: "Aug 2019 – Jun 2023",
  grade: "CGPA: 8.42",
};

export const contactItems: readonly ContactItem[] = [
  {
    kind: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  { kind: "location", label: "Location", value: profile.location },
  {
    kind: "github",
    label: "GitHub",
    value: "https://github.com/palakrukhaya",
    href: "https://github.com/palakrukhaya",
  },
  {
    kind: "linkedin",
    label: "LinkedIn",
    value: "https://linkedin.com/in/palakrukhaya",
    href: "https://linkedin.com/in/palakrukhaya",
  },
];
