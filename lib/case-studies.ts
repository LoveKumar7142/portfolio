import { experience, education, profile, projects } from "./content";

export const caseStudies = [
  {
    slug: "stock-intelligence",
    problem: "Bring stock research, document evidence, and scheduled reporting into one workspace.",
    contribution: projects[0].description,
    architecture: "The research workspace combines document retrieval with MCP tools, stock analysis, and paper trading.",
    technologies: "React, TypeScript, Node.js, Express, SQLite, RAG and MCP.",
    implementation: "Users can review stocks, open research tools, schedule reports, and simulate trades.",
    challenge: "The workspace brings together market data, retrieved documents, and tool results, each with a different purpose in the research flow.",
    result: "The public demo shows the market workspace. The GitHub repository provides the source.",
  },
  {
    slug: "consent-chatbot",
    problem: "Answer product and consent questions that go beyond fixed FAQs.",
    contribution: "Developed a context-aware chatbot with Python and FastAPI and tested cloud and local model integrations.",
    architecture: "The conceptual flow passes a question and relevant consent context to a language model before returning a response.",
    technologies: "Python, FastAPI, LLM APIs, OpenAI, Gemini, Claude and Ollama.",
    implementation: "Tested prompt engineering and model integrations for consent and product questions.",
    challenge: "Responses need to use relevant product context across multiple model integrations.",
    result: "The verified résumé documents a chatbot implementation and model integration testing.",
  },
  {
    slug: "breach-management",
    problem: "Support teams as they track incidents, notify the DPO, and follow remediation workflows.",
    contribution: experience[0].highlights.slice(0, 3).join(" "),
    architecture: "A React interface uses secure REST endpoints backed by Node.js and MySQL.",
    technologies: "React, Node.js, Express, MySQL, REST APIs and RBAC.",
    implementation: "Built incident dashboards and workflows for notification, SLA tracking, root-cause analysis, and remediation.",
    challenge: "Incident workflows need permission checks and time-sensitive notifications to work together.",
    result: "Automated DPO notifications and 72-hour SLA tracking.",
  },
];

export const recruiterAnswers = [
  { question: "What is Love’s professional experience?", keywords: "work roles company job intern timeline 4evercloud dates", answer: `${profile.experience} of experience. ${experience.map(role => `${role.role} at ${role.company} (${role.dates}).`).join(" ")}`, href: "#experience", source: "Career timeline" },
  { question: "What has Love built with generative AI?", keywords: "llm rag mcp stock chatbot artificial intelligence python project", answer: projects.slice(0, 2).map(project => project.name + ". " + project.description).join(" "), href: "#work", source: "Selected work" },
  { question: "What enterprise systems has Love worked on?", keywords: "consent incident breach secure api dpo sla rbac", answer: experience[0].highlights.join(" "), href: "/projects/breach-management", source: "Breach Management case study" },
  { question: "What are Love’s education and achievements?", keywords: "degree mca cgpa gate 500 dsa leetcode aktu university qualification", answer: `${education.degree}, ${education.institution} (${education.year}), CGPA ${education.cgpa}. GATE 2026 qualified and 500+ DSA problems solved using C++.`, href: "#achievements", source: "Education and achievements" },
  { question: "How can I contact Love or get his résumé?", keywords: "email contact resume cv download location ghaziabad github", answer: `${profile.email} · ${profile.location}`, href: "#resume", source: "Résumé and contact" },
];
