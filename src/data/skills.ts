export type SkillCategoryId =
  | "all"
  | "languages"
  | "fullstack"
  | "genai"
  | "cloud"
  | "core";

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: "code" | "layers" | "sparkles" | "database" | "cpu";
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    shortTitle: "Languages",
    description: "Core programming and markup languages across frontend, backend, and systems.",
    iconName: "code",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript", tag: "ES6+" },
      { name: "Python" },
      { name: "SQL" },
      { name: "C" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "fullstack",
    index: "02",
    title: "Frontend & Backend",
    shortTitle: "Full-Stack",
    description: "Application architecture, real-time messaging, and secure API design.",
    iconName: "layers",
    items: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Socket.IO", tag: "WebSockets" },
      { name: "JWT" },
      { name: "RBAC" },
    ],
  },
  {
    id: "genai",
    index: "03",
    title: "GenAI & AI Tooling",
    shortTitle: "GenAI",
    description: "Grounding LLM integrations with retrieval patterns and developer tooling.",
    iconName: "sparkles",
    items: [
      { name: "RAG Fundamentals" },
      { name: "MCP Servers", tag: "Basics" },
      { name: "LLM API Integration" },
      { name: "AI-Assisted Development" },
    ],
  },
  {
    id: "cloud",
    index: "04",
    title: "Databases & Cloud",
    shortTitle: "Data & Cloud",
    description: "Relational/NoSQL modeling, caching, containerization, and CI/CD pipelines.",
    iconName: "database",
    items: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "Redis", tag: "Basics" },
      { name: "AWS EC2" },
      { name: "AWS S3" },
      { name: "Docker", tag: "Basics" },
      { name: "GitHub Actions" },
      { name: "Git" },
    ],
  },
  {
    id: "core",
    index: "05",
    title: "Core Computer Science",
    shortTitle: "Core CS",
    description: "Foundational engineering theory supporting reliable system implementation.",
    iconName: "cpu",
    items: [
      { name: "Data Structures & Algorithms" },
      { name: "Object-Oriented Design" },
      { name: "DBMS" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
      { name: "SDLC" },
    ],
  },
];
