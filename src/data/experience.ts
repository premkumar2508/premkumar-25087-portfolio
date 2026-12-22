export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  durationBadge?: string;
  current: boolean;
  technologies: string[];
  achievements: {
    text: string;
    highlight?: string;
  }[];
  metricCallout?: {
    label: string;
    before: string;
    after: string;
    delta: string;
  };
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tacbot",
    index: "01",
    role: "Full Stack Developer Intern",
    company: "Tacbot Inc.",
    period: "May 2026 – Present",
    durationBadge: "6 Months · Current",
    current: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "REST APIs",
      "GenAI Workflows",
    ],
    achievements: [
      {
        text: "Owned end-to-end development of enterprise case-management and operational analytics modules using Next.js, TypeScript, and modular UI architecture.",
        highlight: "Enterprise Modules",
      },
      {
        text: "Designed and integrated REST API workflows supporting server-side pagination, multi-parameter filtering, and real-time status tracking for large incident datasets.",
        highlight: "REST API Workflows",
      },
      {
        text: "Collaborated on AI-assisted triage features using GenAI tooling and RAG context patterns to reduce manual resolution overhead.",
        highlight: "AI-Assisted Triage",
      },
      {
        text: "Worked with modular UI architecture and automated CI/CD checks to maintain code quality across sprint cycles.",
        highlight: "CI/CD Quality",
      },
    ],
  },
  {
    id: "academic-client",
    index: "02",
    role: "Full Stack Developer Intern",
    company: "Academic & Client Engineering Projects",
    period: "2025 – Apr 2026",
    durationBadge: "End-to-End Delivery",
    current: false,
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "GitHub Actions",
    ],
    achievements: [
      {
        text: "Architected and shipped four full-stack applications end-to-end across frontend, API, database, and deployment layers.",
        highlight: "04 Applications Shipped",
      },
      {
        text: "Designed 30+ REST API endpoints with structured middleware for schema validation, centralized error handling, and JWT-based RBAC.",
        highlight: "30+ REST Endpoints",
      },
      {
        text: "Reduced average API response time from approximately 850ms to under 120ms using compound database indexing and pagination.",
        highlight: "85% Latency Reduction",
      },
      {
        text: "Containerized applications using Docker and automated build, test, and deployment workflows via GitHub Actions.",
        highlight: "Docker & CI/CD",
      },
    ],
    metricCallout: {
      label: "Average API List-Endpoint Response Time",
      before: "~850ms",
      after: "<120ms",
      delta: "85% reduction",
    },
  },
];
