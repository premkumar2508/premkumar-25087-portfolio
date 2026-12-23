export const PROFILE = {
  siteUrl: "https://premkumar-25087-portfolio.vercel.app",
  name: "Premkumar A",
  monogram: "PK.",
  title: "Software Development Engineer",
  subtitle: "SDE Intern | Full-Stack, Distributed Systems & GenAI",
  availability: "AVAILABLE FOR SOFTWARE ENGINEERING OPPORTUNITIES",
  heroHeadlineLine1: "Building",
  heroHeadlineHighlight1: "systems.",
  heroHeadlineLine2: "Engineering",
  heroHeadlineHighlight2: "experiences.",
  heroIntro:
    "I'm Premkumar A, a Software Development Engineer passionate about building scalable full-stack applications, real-time distributed systems, and AI-powered solutions.",
  heroTags: [
    "Software Development Engineer Intern",
    "Full-Stack Engineering",
    "Distributed Systems",
    "GenAI & AI Workflows",
  ],
  location: "Tamil Nadu, India",
  email: "premanbu12@gmail.com",
  phone: "+91 82484 57996",
  github: "https://github.com/premkumar2508",
  githubHandle: "github.com/premkumar2508",
  linkedin: "https://linkedin.com/in/premkumar-ece",
  linkedinHandle: "linkedin.com/in/premkumar-ece",
  resumePath: "/Premkumar_A_Resume.pdf",
  portraitPath: "/images/premkumar.jpg",
  snapshotMetrics: [
    {
      index: "01",
      value: 6,
      prefix: "0",
      suffix: "+",
      unit: "Months",
      label: "Production Internship Experience",
      detail: "Tacbot Inc. · May 2026 – Present",
    },
    {
      index: "02",
      value: 4,
      prefix: "0",
      suffix: "",
      unit: "Apps",
      label: "Full-Stack Applications Shipped",
      detail: "Architected & deployed end-to-end",
    },
    {
      index: "03",
      value: 30,
      prefix: "",
      suffix: "+",
      unit: "APIs",
      label: "REST API Endpoints Designed",
      detail: "Validation, RBAC & error handling",
    },
    {
      index: "04",
      value: 85,
      prefix: "",
      suffix: "%",
      unit: "Faster",
      label: "API Response Time Reduction",
      detail: "~850ms → <120ms via indexing",
      showBar: true,
    },
    {
      index: "05",
      value: 100,
      prefix: "<",
      suffix: "ms",
      unit: "Latency",
      label: "Real-Time Telemetry Latency",
      detail: "MQTT → WebSocket pipeline",
    },
  ],
  about: {
    heading: "Engineering beyond the interface.",
    paragraphs: [
      "I'm a Software Development Engineer with hands-on experience building production-oriented full-stack applications, REST APIs, and AI-assisted workflows.",
      "My engineering interests span frontend architecture, backend systems, database optimization, real-time communication, and emerging AI technologies.",
      "I enjoy understanding how systems work internally, solving performance problems, and building products that are reliable, maintainable, and scalable.",
    ],
    pillars: [
      {
        index: "01",
        title: "Engineering mindset",
        description:
          "Treating every feature as part of a larger system—designing clean contracts, predictable state flows, and maintainable abstractions.",
      },
      {
        index: "02",
        title: "Problem-solving",
        description:
          "Approaching bottlenecks from first principles: profiling queries, tracing payloads, and eliminating root causes rather than patching symptoms.",
      },
      {
        index: "03",
        title: "Full-stack development",
        description:
          "Owning vertical slices across React/Next.js interfaces, Node.js/Express APIs, SQL & NoSQL schemas, auth middleware, and container builds.",
      },
      {
        index: "04",
        title: "System design fundamentals",
        description:
          "Applying pagination, caching, compound indexing, TTL retention, sliding-window rate limiting, and event-driven communication.",
      },
      {
        index: "05",
        title: "Continuous learning",
        description:
          "Actively exploring Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP), distributed telemetry, and automated testing patterns.",
      },
    ],
  },
  education: [
    {
      degree: "B.E. Electronics & Communication Engineering",
      institution: "Sri Ramakrishna Engineering College",
      period: "Expected May 2027",
      scoreLabel: "CGPA",
      score: "8.36 / 10",
      primary: true,
    },
    {
      degree: "HSC (Class XII)",
      institution: "P.A. Vidhya Bhavan Higher Secondary School",
      period: "2021",
      scoreLabel: "Score",
      score: "93%",
      primary: false,
    },
    {
      degree: "SSLC (Class X)",
      institution: "P.A. Vidhya Bhavan Higher Secondary School",
      period: "2019",
      scoreLabel: "Score",
      score: "93%",
      primary: false,
    },
  ],
  engineeringMind: [
    {
      id: "distributed",
      command: "inspect --topic distributed",
      label: "Distributed Systems",
      code: "01",
      summary:
        "Understanding communication between services, event-driven architectures, and real-time data pipelines.",
      focusAreas: [
        "MQTT-to-WebSocket ingestion pipelines under <100ms latency",
        "Event-driven decoupling between producers, brokers, and clients",
        "Docker Compose multi-service container orchestration",
        "Real-time status synchronization across operational dashboards",
      ],
      diagramFlow: ["Sensor Streams", "MQTT Broker", "Ingestion Node", "Socket.IO Hub", "Live Clients"],
      logSample: [
        "[SYS] bridge.init       protocol=MQTT→WS  qos=1",
        "[EVT] stream.ingest     payload=telemetry  latency=42ms",
        "[WS ] broadcast.emit    clients=active     status=OK",
        "[OPS] docker.compose    services=healthy   uptime=99.9%",
      ],
    },
    {
      id: "backend",
      command: "inspect --topic backend",
      label: "Backend Engineering",
      code: "02",
      summary:
        "REST API design, database optimization, authentication, caching, and scalability.",
      focusAreas: [
        "30+ structured REST endpoints with server-side pagination & filtering",
        "Schema validation & centralized error-handling middleware",
        "JWT authentication, RBAC, and refresh-token rotation",
        "Redis session caching & sliding-window rate limiting",
      ],
      diagramFlow: ["Client Req", "Rate Limiter", "JWT / RBAC", "Controller", "DB / Redis"],
      logSample: [
        "[API] GET /api/v1/cases   page=1  filter=open  status=200",
        "[SEC] auth.verify         role=admin  token=rotated",
        "[LIM] ratelimit.window    sliding=60s  state=PASS",
        "[TST] jest.supertest      suite=integration  status=GREEN",
      ],
    },
    {
      id: "ai",
      command: "inspect --topic genai",
      label: "AI Engineering",
      code: "03",
      summary:
        "Exploring RAG architectures, LLM integrations, and Model Context Protocol.",
      focusAreas: [
        "AI-assisted triage workflows integrated into enterprise modules",
        "RAG context patterns grounding responses in domain data",
        "Model Context Protocol (MCP) server fundamentals",
        "Structured LLM API integration with CI/CD quality checks",
      ],
      diagramFlow: ["Query", "Context Fetch", "RAG Pipeline", "LLM API", "Triage Output"],
      logSample: [
        "[AI ] triage.pipeline    mode=rag-context   source=kb",
        "[MCP] server.connect     tools=registered   status=READY",
        "[LLM] inference.call     guardrails=active  format=json",
        "[CI ] checks.verify      automated=true     result=PASS",
      ],
    },
    {
      id: "performance",
      command: "inspect --topic performance",
      label: "Performance Engineering",
      code: "04",
      summary:
        "Reducing latency, optimizing queries, and improving application responsiveness.",
      focusAreas: [
        "Reduced average API latency from ~850ms to <120ms (85% gain)",
        "Compound database indexing on high-cardinality filter paths",
        "Time-series MongoDB collections with TTL-based data retention",
        "Optimistic UI updates eliminating perceived mutation lag",
      ],
      diagramFlow: ["~850ms Query", "Index Scan", "Paginated Slice", "Cache Hit", "<120ms Resp"],
      logSample: [
        "[SQL] baseline.scan      avg=850ms   type=COLLSCAN",
        "[IDX] compound.create    keys={status,createdAt}  applied",
        "[OPT] paginated.fetch    avg=112ms   delta=-85%",
        "[TTL] retention.policy   collection=telemetry  active",
      ],
    },
  ],
  contact: {
    heading: "Have an interesting problem to solve?",
    description:
      "I'm always interested in building meaningful products, solving challenging engineering problems, and connecting with people working on interesting technologies.",
  },
} as const;
