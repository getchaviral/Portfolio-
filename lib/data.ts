export const profile = {
  name: "Aviral Shukla",
  role: "Full Stack Developer",
  location: "India",
  email: "shuklaaviral403@gmail.com",
  phone: "+91-9555780318",
  github: "https://github.com/getchaviral",
  githubHandle: "getchaviral",
  linkedin: "https://linkedin.com/in/aviral-shukla-736a7622b",
  linkedinHandle: "aviral-shukla-736a7622b",
  resumePdf: "/resume.pdf",
  headline: "Full Stack Developer",
  intro:
    "Full Stack Developer building web applications with React, Node.js, REST APIs, databases, and Google Cloud.",
  availability: "Open to full-time software engineering roles",
  graduation: "B.Tech CSE · 2026",
};

export const fastFacts = [
  { value: "3", label: "Roles" },
  { value: "3", label: "Projects" },
  { value: "300+", label: "DSA problems" },
  { value: "2026", label: "Graduate" },
];

export const principles = [
  {
    index: "01",
    title: "Ship the whole slice",
    body: "Not just the screen — the API, the schema and the validation behind it. A feature isn't done until it works end to end.",
  },
  {
    index: "02",
    title: "Sweat the boring parts",
    body: "Auth, input validation, SQL parameterisation, rate limiting. The unglamorous 20% is what decides whether people trust the thing.",
  },
  {
    index: "03",
    title: "Keep it legible",
    body: "Readable components, honest error states, a README that tells the truth. The next person reading the code might be you.",
  },
];

export type Project = {
  index: string;
  slug: string;
  name: string;
  tagline: string;
  status: "Live" | "In development";
  year: string;
  summary: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "media-automation",
    name: "Media Automation Platform",
    tagline: "AI-powered creator workflow",
    status: "In development",
    year: "2026",
    summary:
      "Automates short-form content creation and publishing across social platforms.",
    highlights: [
      "Built reusable React, TypeScript and Tailwind components and connected frontend features to backend APIs.",
      "Integrated YouTube OAuth 2.0 and YouTube Data API for secure account linking and publishing.",
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "FFmpeg", "YouTube API"],
  },
  {
    index: "02",
    slug: "bloodbond",
    name: "BloodBond",
    tagline: "Blood donation platform",
    status: "Live",
    year: "2026",
    summary:
      "Helps users find blood availability by location and blood group.",
    highlights: [
      "Built location- and blood-group-based search with REST APIs and Redis caching.",
      "Implemented Google OAuth 2.0, JWT authentication and RBAC for users, banks and admins.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Redis", "JWT"],
    liveUrl: "https://bloodbond-platform.vercel.app/",
    repoUrl: "https://github.com/getchaviral/bloodbond-platform",
  },
  {
    index: "03",
    slug: "reservify",
    name: "Reservify",
    tagline: "Smart reservation system",
    status: "Live",
    year: "2025",
    summary:
      "Provides listing search, reservations and secure online payments.",
    highlights: [
      "Integrated Razorpay checkout and reservation validation in user booking workflows.",
      "Built admin CRUD for listings and reservations with role-protected workflows.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "JWT", "Razorpay"],
    liveUrl: "https://smart-reservation-system.vercel.app/",
    repoUrl: "https://github.com/getchaviral/smart-reservation-system",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
  technologies: string[];
  technologyLabel: string;
};

export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "InkHub Tattoos India",
    period: "Sep–Dec 2026",
    location: "India",
    type: "Full-time",
    bullets: [
      "Contributed to internal dashboards for onboarding, connected accounts, Google Drive access and Shopify orders.",
      "Built employee chat, group discussions and task workflows; contributed to admin redesign and Interakt WhatsApp automation.",
    ],
    technologies: ["Shopify", "Google Drive", "Interakt", "WhatsApp"],
    technologyLabel: "Platforms & integrations",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Totely India",
    period: "Jul–Aug 2026",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Built an AI exhibition-booth platform with multi-step forms, drafts, conditional workflows and validation.",
      "Implemented JWT, REST APIs and Google Cloud Storage file handling; added input checks and API rate limiting.",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "MySQL", "Google Cloud Storage"],
    technologyLabel: "Technologies",
  },
  {
    role: "Frontend Developer Intern",
    company: "Vaishnav Technologies",
    period: "Jul–Aug 2025",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Developed responsive React and Tailwind components integrated with REST APIs.",
      "Resolved UI defects and improved component responsiveness.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
    technologyLabel: "Technologies",
  },
];

export const skillGroups = [
  { label: "Languages", skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"] },
  { label: "Frontend", skills: ["React.js", "Next.js", "Tailwind CSS"] },
  { label: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "JWT"] },
  { label: "Database & Cloud", skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Google Cloud Storage"] },
];

export const education = {
  school: "JSS Academy of Technical Education",
  degree: "Bachelor of Technology, Computer Science & Engineering",
  period: "Nov 2022 — Aug 2026",
  location: "Noida, India",
};

export const achievements = [
  "Solved 300+ Data Structures & Algorithms problems on LeetCode and GeeksforGeeks.",
];

export const profileSummary =
  "Computer Science graduate building full-stack web products across React, TypeScript, Node.js and SQL or NoSQL databases. Experience includes internal business systems, e-commerce integrations, AI-powered workflows, authentication and secure API development.";

export const navItems = [
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
