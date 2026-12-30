export const profile = {
  name: "Love Kumar",
  roles: "Software Engineer | Full Stack | Generative AI",
  location: "Ghaziabad, Uttar Pradesh, India",
  experience: "1.5 years",
  email: "lovekumar714283@gmail.com",
  github: "https://github.com/LoveKumar7142",
  linkedin: "https://in.linkedin.com/in/lovekumar912",
  leetcode: "https://leetcode.com/u/Love_Kumar2244",
  resume: "/Love_Kumar_Resume.pdf",
  summary: "I build enterprise applications, secure REST APIs, and generative AI solutions using React, Node.js, MySQL, Python, FastAPI, RAG, and MCP.",
} as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "4EverCloud Technologies Pvt. Ltd.",
    dates: "Jan 2026 – Present",
    highlights: [
      "Built full-stack Consent and Breach Management applications with incident workflows, root-cause analysis, and remediation.",
      "Developed secure REST APIs with authentication and role-based access control.",
      "Automated DPO notifications and 72-hour SLA tracking.",
      "Worked on AI-powered chatbot integration.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "4EverCloud Technologies Pvt. Ltd.",
    dates: "Jul 2025 – Dec 2025",
    highlights: [
      "Built reusable React components for Data Discovery and CRM modules.",
      "Integrated REST APIs into application workflows.",
    ],
  },
];

type Project = {
  name: string;
  category: string;
  description: string;
  technology?: string;
  live?: string;
  source?: string;
  preview: { image: string; alt: string } | { steps: string[]; outcome: string };
};

export const projects: Project[] = [
  {
    name: "Stock Intelligence",
    category: "AI STOCK RESEARCH",
    description: "An AI stock research workspace with RAG, MCP tools, stock analysis, scheduled research reports, and paper trading.",
    technology: "RAG · MCP",
    preview: {
      image: "/projects/stock.webp",
      alt: "Stock Intelligence interface showing its market overview and stock directory",
    },
    live: "https://stock-research-ai-92mz.onrender.com/",
    source: "https://github.com/LoveKumar7142/Stock_Research_AI_Software",
  },
  {
    name: "AI-Powered Consent Chatbot",
    category: "CONTEXTUAL ASSISTANT",
    description: "A context-aware chatbot for consent and product questions, using OpenAI, Gemini, Claude, and Ollama.",
    technology: "Python · FastAPI · LLM APIs",
    preview: { steps: ["Product question", "Consent context", "Language model"], outcome: "Context-aware response" },
  },
  {
    name: "Consent & Breach Management System",
    category: "ENTERPRISE APPLICATION",
    description: "An enterprise application for incident workflows, dashboards, SLA tracking, and secure APIs.",
    preview: { steps: ["Incident intake", "DPO notification", "SLA tracking"], outcome: "Root-cause analysis and remediation" },
  },
];

export const stack = [
  { name: "Languages", tools: "JavaScript · TypeScript · Python · C++" },
  { name: "Frontend", tools: "React.js · Redux Toolkit · TanStack Query · Tailwind CSS" },
  { name: "Backend", tools: "Node.js · Express.js · FastAPI · REST APIs · JWT · RBAC" },
  { name: "Database", tools: "MySQL · SQLite · MongoDB · Prisma ORM" },
  { name: "Generative AI", tools: "RAG · MCP · LangChain · LLM APIs · Embeddings · Vector Databases · Prompt Engineering · Hybrid Search" },
  { name: "Tools", tools: "Git · GitHub · Postman · Redis · PM2 · Grafana · k6" },
];

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "AKTU",
  year: "2025",
  cgpa: "8.28",
};

export const milestones = [
  { value: education.cgpa, label: education.degree, detail: `${education.institution} · ${education.year} · CGPA` },
  { value: "GATE", label: "Qualified", detail: "2026" },
  { value: "500+", label: "DSA problems solved", detail: "C++" },
];


