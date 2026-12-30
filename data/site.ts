const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Nancy Thadhani",
  title: "Nancy Thadhani | Full-Stack Developer and AI Engineer",
  description:
    "Computer Science student at VIT building, testing and deploying full-stack and AI-powered applications. Open to freelance projects and software engineering opportunities.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (host ? `https://${host}` : "http://localhost:3000"),
  email: "nancyyyyy021@gmail.com",
  github: "https://github.com/NancyThadhani",
  linkedin: "https://linkedin.com/in/nancythadhani",
  // Put resume.pdf in /public, then set this to "/resume.pdf"
  resume: "/Nancy-Thadhani-Resume.pdf",
  intro:
    "I'm a Computer Science student who enjoys building software, understanding systems and solving problems that go beyond the surface. I work across backend engineering, full-stack development and AI-powered applications, with a focus on building, testing and deploying products that actually work.",
};

export const mailto = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

export const facts = [
  { label: "Studying", value: "B.Tech Computer Science and Engineering" },
  { label: "College", value: "Vellore Institute of Technology, 2028" },
  { label: "Based in", value: "Vellore, India" },
];

export type Project = {
  slug: string;
  name: string;
  label: string;
  summary: string;
  stack: string[];
  features?: string[];
  highlightsTitle: string;
  highlights: string[];
  live?: string;
  source?: string;
  visual?: "intervals" | "hitRate" | "rareEvents";
  size: "wide" | "half";
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    slug: "dsa-revision-tracker",
    name: "DSA Revision Tracker",
    label: "Flagship project",
    summary:
      "A full-stack application that automatically schedules DSA problems for revision based on spaced repetition.",
    stack: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "React", "Docker", "Flyway", "JUnit"],
    features: [
      "Revision intervals of 1, 3, 7, 14 and 30 days",
      "Session-based login with bcrypt password hashing",
      "CSRF protection and lockout after five failed attempts",
      "Each user can reach only their own data",
      "Indexed daily revision list and automated deployment",
    ],
    highlightsTitle: "Engineering decisions",
    highlights: [
      "Used database constraints to prevent duplicate accounts during simultaneous signups.",
      "Kept the server in UTC while calculating revision dates in India time.",
      "Wrote unit tests for revision scheduling and authentication lockout.",
      "Packaged the frontend and backend into one Docker image.",
    ],
    live: "https://dsa-revision-tracker-jb38.onrender.com/",
    source: "https://github.com/NancyThadhani/dsa-revision-tracker",
    visual: "intervals",
    size: "wide",
    flagship: true,
  },
  {
    slug: "document-qa-engine",
    name: "Table-Aware Document Q&A Engine",
    label: "AI and retrieval",
    summary:
      "An AI-powered question-answering system designed to retrieve accurate information from complex documents, including tables.",
    stack: ["Python", "FastAPI", "Qdrant", "Groq API", "Streamlit", "Pytest", "RAG", "Hybrid Search", "BM25"],
    highlightsTitle: "Engineering decisions",
    highlights: [
      "Added document-level context to chunks, raising hit rate@5 from 71% to 96%.",
      "Kept p95 retrieval latency at 45 ms.",
      "Combined dense vector search and BM25 through Reciprocal Rank Fusion.",
      "Returns page-level citations, and refuses answers when they are missing or invalid.",
    ],
    source: "https://github.com/NancyThadhani/rag-engine",
    visual: "hitRate",
    size: "wide",
  },
  {
    slug: "fraud-detection",
    name: "Real-Time Fraud Detection System",
    label: "Machine learning",
    summary:
      "A machine learning project that analyses financial transactions and identifies suspicious activity.",
    stack: ["Python", "Scikit-learn", "Machine Learning", "Anomaly Detection"],
    highlightsTitle: "Highlights",
    highlights: [
      "Worked with 200K+ transactions and achieved 90% precision.",
      "Addressed heavily imbalanced data, with fraud at roughly 0.2 to 0.3%.",
      "Simulated real-time risk alerts.",
    ],
    visual: "rareEvents",
    size: "half",
  },
  {
    slug: "vaultprint",
    live: "https://www.vaultprint.in/",
    name: "VaultPrint",
    label: "Startup project contribution",
    summary:
      "Contributed to the website and product experience of a smart self-service printing kiosk startup.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    highlightsTitle: "What I worked on",
    highlights: [
      "Translating product requirements into website features.",
      "Content and UI for QR-based printing.",
      "Supporting the product experience around online payments.",
    ],
    size: "half",
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "SQL", "C++", "JavaScript", "TypeScript"] },
  { group: "Backend", items: ["Spring Boot", "Spring Security", "Spring Data JPA", "FastAPI", "REST APIs", "PostgreSQL", "Flyway"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Streamlit", "HTML", "CSS"] },
  { group: "AI and data", items: ["RAG", "Hybrid Search", "Qdrant", "Groq API", "Docling", "Scikit-learn", "Pandas"] },
  { group: "Tools", items: ["Docker", "Git", "GitHub", "Maven", "JUnit", "Pytest"] },
];

export const experience = {
    role: "Research & Strategy Intern",
    company: "TRIIBE",
    meta: "Remote",
    dates: "Feb 2026 – Dec 2026",
    summary:
      "Support a U.S.-based nonprofit funding and mentoring next-generation nonprofit founders, working directly with the CEO.",
    points: [
      "Manage grant intake by reviewing applicant materials, maintaining organized records, and flagging missing information.",
      "Build and maintain structured datasets and trackers for the TRIIBE 100 index, ensuring information accuracy.",
      "Research grant markets, funding opportunities, and founders across regions; summarize findings in clear written updates.",
      "Coordinate outreach with partners and founders while handling confidential information responsibly.",
    ],
  };

export const services = [
  {
    icon: "web",
    name: "Full-Stack Web Development",
    text: "Fast, responsive sites and web apps, from the interface to the database.",
    items: ["Business websites", "Web applications", "React and Next.js applications", "API integration"],
    tech: "React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    icon: "ai",
    name: "AI-Powered Applications",
    text: "AI tools that answer from your own documents and show their sources.",
    items: ["Document Q&A systems", "RAG applications", "AI API integration", "Knowledge assistants"],
    tech: "Python, FastAPI, Qdrant, Groq API",
  },
  {
    icon: "backend",
    name: "Backend Development",
    text: "Secure, tested APIs and data models that are easy to build on.",
    items: ["REST APIs", "Database integration", "Authentication", "Backend architecture"],
    tech: "Java, Spring Boot, PostgreSQL, Docker",
  },
  {
    icon: "dashboard",
    name: "Dashboard Development",
    text: "Clear interfaces that turn your data into something you can act on.",
    items: ["Admin dashboards", "Data-driven interfaces", "Database-connected applications", "Analytics interfaces"],
    tech: "React, TypeScript, PostgreSQL, Streamlit",
  },
] as const;