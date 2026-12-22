export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  techStack: string[];
  recognition?: string;
  githubUrl: string;
  githubLabel: string;
  metrics: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  architectureNodes: {
    layer: string;
    title: string;
    detail: string;
  }[];
  decisions: {
    title: string;
    rationale: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "twinscape",
    index: "01",
    name: "Twinscape",
    tagline: "Real-Time Distributed Telemetry & Monitoring Platform",
    category: "Distributed Systems · IoT · Real-Time",
    description:
      "An event-driven telemetry monitoring platform designed to bridge MQTT sensor streams with WebSocket clients for real-time operational monitoring.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Docker",
      "MQTT",
    ],
    recognition: "SHRISTI 2025 Semifinalist",
    githubUrl: "https://github.com/premkumar2508",
    githubLabel: "View on GitHub Profile",
    metrics: [
      { label: "End-to-End Latency", value: "<100ms" },
      { label: "Transport Protocol", value: "MQTT → WS" },
      { label: "Storage Pattern", value: "Time-Series" },
      { label: "Deployment", value: "Docker Compose" },
    ],
    highlights: [
      "MQTT telemetry ingestion service built for event-driven streams.",
      "WebSocket-based real-time communication via Socket.IO.",
      "Under 100ms end-to-end telemetry latency for live dashboards.",
      "MongoDB time-series data organization for efficient writes and reads.",
      "Compound indexes and TTL-based data retention policies.",
      "JWT authentication and role-based access control (RBAC).",
      "Containerized multi-service deployment with Docker Compose.",
    ],
    architectureNodes: [
      {
        layer: "INGESTION",
        title: "MQTT Sensor Streams",
        detail: "Event-driven telemetry payloads published from distributed nodes",
      },
      {
        layer: "BRIDGE",
        title: "Node.js + Express Service",
        detail: "Normalizes events, enforces JWT/RBAC, and fans out via Socket.IO",
      },
      {
        layer: "STORAGE",
        title: "MongoDB Time-Series",
        detail: "Compound indexes for fast range reads + TTL automatic retention",
      },
      {
        layer: "CLIENT",
        title: "React Live Dashboard",
        detail: "Sub-100ms WebSocket updates for real-time operational visibility",
      },
    ],
    decisions: [
      {
        title: "MQTT-to-WebSocket Bridge",
        rationale:
          "Separates lightweight sensor telemetry ingestion from browser-facing bidirectional streaming without polling overhead.",
      },
      {
        title: "Time-Series + TTL Retention",
        rationale:
          "Keeps high-frequency telemetry storage bounded while compound indexes accelerate operational time-range queries.",
      },
      {
        title: "Docker Compose Orchestration",
        rationale:
          "Packages broker, API ingestion, database, and UI services consistently for reproducible local and demo deployments.",
      },
    ],
  },
  {
    id: "devtrack",
    index: "02",
    name: "DevTrack",
    tagline: "Scalable Task Management & Automated Testing Platform",
    category: "Full-Stack · Security · CI/CD",
    description:
      "A scalable task management application built with TypeScript and a backend designed for secure session management and automated regression testing.",
    techStack: [
      "React",
      "TypeScript",
      "Express",
      "MongoDB",
      "Redis",
      "Jest",
    ],
    githubUrl: "https://github.com/premkumar2508",
    githubLabel: "View on GitHub Profile",
    metrics: [
      { label: "UI Pattern", value: "Optimistic UI" },
      { label: "Auth Security", value: "Token Rotation" },
      { label: "Protection", value: "Rate Limiting" },
      { label: "CI Testing", value: "Jest / Supertest" },
    ],
    highlights: [
      "TypeScript single-page application with optimistic UI updates.",
      "Express API featuring secure refresh-token rotation.",
      "Redis session caching for fast session validation.",
      "Sliding-window rate limiting protecting API endpoints.",
      "Jest and Supertest automated integration testing suite.",
      "GitHub Actions CI pipeline for regression verification on every PR.",
    ],
    architectureNodes: [
      {
        layer: "CLIENT",
        title: "React + TypeScript SPA",
        detail: "Immediate optimistic UI mutations with rollback-safe API sync",
      },
      {
        layer: "SECURITY",
        title: "Express + Sliding Limiter",
        detail: "Refresh-token rotation and sliding-window request throttling",
      },
      {
        layer: "DATA & CACHE",
        title: "MongoDB + Redis",
        detail: "Persistent task entities paired with Redis session caching",
      },
      {
        layer: "QUALITY",
        title: "Jest / Supertest + Actions",
        detail: "Automated integration regression suite run on every pull request",
      },
    ],
    decisions: [
      {
        title: "Optimistic UI Updates",
        rationale:
          "Updates task state instantly in the interface while synchronizing with the Express backend for crisp responsiveness.",
      },
      {
        title: "Refresh-Token Rotation + Redis",
        rationale:
          "Combines short-lived access tokens with rotated refresh tokens and low-latency Redis-backed session lookups.",
      },
      {
        title: "PR-Gated Integration Testing",
        rationale:
          "Jest and Supertest suites run automatically inside GitHub Actions to catch regressions before merge.",
      },
    ],
  },
];
