export const profile = {
  name: "Aviral Shukla",
  role: "Full Stack Developer",
  location: "Noida, India",
  email: "shuklaaviral403@gmail.com",
  phone: "+91-9555780318",
  github: "https://github.com/getchaviral",
  githubHandle: "getchaviral",
  linkedin: "https://www.linkedin.com/in/aviral-shukla-736a7622b/",
  linkedinHandle: "aviral-shukla-736a7622b",
  resumePdf: "/resume.pdf",
  headline: "Full-stack developer who ships.",
  intro:
    "React on the front, Node.js on the back, and the unglamorous parts in between — auth, validation, payments, rate limits. Two internships in, three products live.",
  availability: "Open to full-time software engineering roles",
  graduation: "B.Tech CSE · Class of 2026",
};

export const fastFacts = [
  { value: "2", label: "Internships" },
  { value: "3", label: "Products live" },
  { value: "300+", label: "DSA problems solved" },
  { value: "Top 30", label: "of 200+ hackathon teams" },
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
    slug: "bloodbond",
    name: "BloodBond",
    tagline: "Blood donation platform",
    status: "Live",
    year: "2026",
    summary:
      "Find available blood by location and blood group, without phoning five banks first.",
    highlights: [
      "Donor and availability search backed by REST APIs, with Redis caching on the hot lookups.",
      "Google OAuth 2.0 sign-in with JWT authorisation, plus role-based access for donors, blood banks and admins.",
      "Donor, blood bank and availability management built as separate, permissioned API surfaces.",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Redis", "Google OAuth"],
    liveUrl: "https://bloodbond-platform.vercel.app/",
    repoUrl: "https://github.com/getchaviral/bloodbond-platform",
  },
  {
    index: "02",
    slug: "reservify",
    name: "Reservify",
    tagline: "Smart reservation system",
    status: "Live",
    year: "2025",
    summary:
      "Browse listings, book and pay in one flow — with an admin side that actually manages the inventory.",
    highlights: [
      "Razorpay checkout integrated for online payments, with JWT auth guarding both user and admin flows.",
      "Admin dashboard with full CRUD over listings and reservations.",
      "Role-based access control separating guests, hosts and administrators.",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "JWT", "Razorpay"],
    liveUrl: "https://smart-reservation-system.vercel.app/",
    repoUrl: "https://github.com/getchaviral/smart-reservation-system",
  },
  {
    index: "03",
    slug: "muggam",
    name: "MUGGAM",
    tagline: "AI video generation",
    status: "Live",
    year: "2026",
    summary:
      "Turn images, text and music into short-form video — rendered server-side with FFmpeg.",
    highlights: [
      "FFmpeg-powered rendering pipeline with customisable transitions and motion effects.",
      "Full-stack flow from upload to export, wrapped in Google OAuth.",
      "Creator-facing interface kept simple enough to use without a manual.",
    ],
    tech: ["React.js", "Node.js", "FFmpeg", "Google OAuth"],
    liveUrl: "https://muggam.vercel.app/",
    repoUrl: "https://github.com/getchaviral/muggam",
  },
  {
    index: "04",
    slug: "media-automation",
    name: "Media Automation Platform",
    tagline: "Creator publishing tool",
    status: "In development",
    year: "2026",
    summary:
      "Generate, edit and publish short-form content across social platforms from one place.",
    highlights: [
      "YouTube OAuth 2.0 and YouTube Data API for secure account linking and automated publishing.",
      "Reusable frontend components in React, TypeScript and Tailwind, wired to backend APIs.",
      "Handling the awkward parts: drafts, auth edge cases and API contracts that keep changing.",
    ],
    tech: ["React.js", "TypeScript", "Node.js", "YouTube API"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "Totely India",
    period: "Jul 2026 — Present",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Built a full-stack, AI-powered exhibition booth platform using React, TypeScript, Node.js, Express.js and MySQL.",
      "Implemented JWT authentication, REST APIs, multi-step forms, draft submissions, conditional workflows and validation.",
      "Added Google Cloud Storage file management, and hardened the API with XSS and input validation, SQL parameterisation, file validation and rate limiting.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Vaishnav Technologies",
    period: "Jul 2025 — Aug 2025",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Developed responsive UI components with React.js, HTML and Tailwind CSS.",
      "Integrated components with RESTful APIs for dynamic data rendering.",
      "Debugged components, resolved UI issues and improved application responsiveness.",
    ],
  },
];

export const skillGroups = [
  { label: "Languages", skills: ["JavaScript", "TypeScript", "Python", "HTML"] },
  { label: "Frontend", skills: ["React.js", "Next.js", "Tailwind CSS"] },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  { label: "Databases", skills: ["MySQL", "MongoDB", "Redis"] },
  { label: "Tools", skills: ["Git", "GitHub", "Docker", "Vercel", "Render", "FFmpeg"] },
];

export const education = {
  school: "JSS Academy of Technical Education",
  degree: "Bachelor of Technology, Computer Science & Engineering",
  period: "Nov 2022 — Aug 2026",
  location: "Noida, India",
};

export const achievements = [
  "Solved 300+ Data Structures & Algorithms problems on LeetCode and GeeksforGeeks.",
  "Secured Top 30 among 200+ teams at the Build With Delhi Hackathon.",
  "Participated in Hack With India (national) and Smart India Hackathon, building web-based solutions in a team.",
];

export const profileSummary =
  "Final-year Computer Science undergraduate who has spent the last two years building and shipping full-stack web products — first on the frontend, then across the whole stack. Comfortable owning a feature end to end: React interface, Express API, schema, authentication and the security pass at the end. Currently interning at Totely India on an AI-powered exhibition booth platform.";

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "#contact" },
];
