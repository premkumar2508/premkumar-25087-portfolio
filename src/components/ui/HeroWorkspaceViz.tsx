"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useTheme } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const VIEW_W = 480;
const VIEW_H = 296;
const BOX_W = 104;
const BOX_H = 48;
const PAD = 8;

interface TopologyNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  protocol: string;
  detail: string;
  accent: "blue" | "cyan";
}

interface NodePos {
  x: number;
  y: number;
}

const NODES: TopologyNode[] = [
  {
    id: "client",
    label: "Client UI",
    sub: "Next.js / React",
    x: 82,
    y: 78,
    protocol: "HTTPS · WS",
    detail: "Modular TypeScript UI with optimistic state updates",
    accent: "blue",
  },
  {
    id: "mqtt",
    label: "MQTT Stream",
    sub: "Sensor Events",
    x: 82,
    y: 224,
    protocol: "MQTT · QoS 1",
    detail: "Real-time event-driven telemetry ingestion pipeline",
    accent: "cyan",
  },
  {
    id: "api",
    label: "API Gateway",
    sub: "Node / Express",
    x: 240,
    y: 150,
    protocol: "REST · Socket.IO",
    detail: "30+ endpoints · Pagination, validation & error handling",
    accent: "blue",
  },
  {
    id: "auth",
    label: "Auth & RBAC",
    sub: "JWT · Redis",
    x: 398,
    y: 68,
    protocol: "ROTATION · TTL",
    detail: "Refresh-token rotation, session cache & rate limiting",
    accent: "cyan",
  },
  {
    id: "db",
    label: "Data Layer",
    sub: "MongoDB · PG",
    x: 398,
    y: 152,
    protocol: "IDX · <120ms",
    detail: "Compound indexes, time-series collections & TTL retention",
    accent: "blue",
  },
  {
    id: "rag",
    label: "RAG Workflow",
    sub: "GenAI · MCP",
    x: 398,
    y: 236,
    protocol: "LLM · CONTEXT",
    detail: "AI-assisted triage patterns with grounded context retrieval",
    accent: "cyan",
  },
];

const INITIAL_POSITIONS: Record<string, NodePos> = NODES.reduce(
  (acc, node) => {
    acc[node.id] = { x: node.x, y: node.y };
    return acc;
  },
  {} as Record<string, NodePos>
);

const EDGES: {
  from: string;
  to: string;
  dur: string;
  darkColor: string;
  lightColor: string;
}[] = [
  {
    from: "client",
    to: "api",
    dur: "2.8s",
    darkColor: "#5B8CFF",
    lightColor: "#2563EB",
  },
  {
    from: "mqtt",
    to: "api",
    dur: "2.1s",
    darkColor: "#43D9FF",
    lightColor: "#0284C7",
  },
  {
    from: "api",
    to: "auth",
    dur: "2.6s",
    darkColor: "#43D9FF",
    lightColor: "#0284C7",
  },
  {
    from: "api",
    to: "db",
    dur: "1.9s",
    darkColor: "#5B8CFF",
    lightColor: "#2563EB",
  },
  {
    from: "api",
    to: "rag",
    dur: "3.1s",
    darkColor: "#43D9FF",
    lightColor: "#0284C7",
  },
];

function computeEdgePath(a: NodePos, b: NodePos): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const dir = dx >= 0 ? 1 : -1;
    const x1 = a.x + (dir * BOX_W) / 2;
    const y1 = a.y;
    const x2 = b.x - (dir * BOX_W) / 2;
    const y2 = b.y;
    const pull = Math.max(32, Math.abs(x2 - x1) * 0.48);
    return `M ${x1} ${y1} C ${x1 + dir * pull} ${y1}, ${x2 - dir * pull} ${y2}, ${x2} ${y2}`;
  }

  const dir = dy >= 0 ? 1 : -1;
  const x1 = a.x;
  const y1 = a.y + (dir * BOX_H) / 2;
  const x2 = b.x;
  const y2 = b.y - (dir * BOX_H) / 2;
  const pull = Math.max(24, Math.abs(y2 - y1) * 0.48);
  return `M ${x1} ${y1} C ${x1} ${y1 + dir * pull}, ${x2} ${y2 - dir * pull}, ${x2} ${y2}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const STREAM_LOGS = [
  {
    tag: "MQTT→WS",
    msg: "telemetry.ingest  latency=<100ms  status=OK",
    color: "text-sky-600 dark:text-[#43D9FF]",
  },
  {
    tag: "API",
    msg: "GET /api/incidents?page=1  114ms  idx=compound",
    color: "text-blue-600 dark:text-[#5B8CFF]",
  },
  {
    tag: "AUTH",
    msg: "refresh.rotate  redis.session=HIT  rbac=PASS",
    color: "text-emerald-600 dark:text-emerald-400",
  },
  {
    tag: "GENAI",
    msg: "triage.rag  context=retrieved  ci=VERIFIED",
    color: "text-sky-600 dark:text-[#43D9FF]",
  },
  {
    tag: "CI/CD",
    msg: "jest.supertest  regression=PASS  docker=UP",
    color: "text-emerald-600 dark:text-emerald-400",
  },
];

export function HeroWorkspaceViz() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === "light";

  const svgRef = useRef<SVGSVGElement>(null);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const [positions, setPositions] =
    useState<Record<string, NodePos>>(INITIAL_POSITIONS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hasMoved, setHasMoved] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("api");
  const [logIndex, setLogIndex] = useState(0);

  const selectedNode = NODES.find((n) => n.id === selectedId) ?? NODES[2];
  const apiPos = positions.api;

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % STREAM_LOGS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const toSvgCoords = (clientX: number, clientY: number): NodePos | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  };

  const handlePointerDown = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    e.preventDefault();
    const coords = toSvgCoords(e.clientX, e.clientY);
    if (!coords) return;

    const currentPos = positions[nodeId];
    dragOffsetRef.current = {
      dx: currentPos.x - coords.x,
      dy: currentPos.y - coords.y,
    };
    setSelectedId(nodeId);
    setDraggingId(nodeId);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    if (draggingId !== nodeId) return;
    const coords = toSvgCoords(e.clientX, e.clientY);
    if (!coords) return;

    const nextX = clamp(
      coords.x + dragOffsetRef.current.dx,
      BOX_W / 2 + PAD,
      VIEW_W - BOX_W / 2 - PAD
    );
    const nextY = clamp(
      coords.y + dragOffsetRef.current.dy,
      BOX_H / 2 + PAD,
      VIEW_H - BOX_H / 2 - PAD
    );

    setPositions((prev) => ({
      ...prev,
      [nodeId]: { x: nextX, y: nextY },
    }));
    setHasMoved(true);
  };

  const handlePointerEnd = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    if (draggingId !== nodeId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDraggingId(null);
  };

  const handleReset = () => {
    setPositions(INITIAL_POSITIONS);
    setHasMoved(false);
    setDraggingId(null);
  };

  const visibleLogs = [
    STREAM_LOGS[(logIndex + STREAM_LOGS.length - 2) % STREAM_LOGS.length],
    STREAM_LOGS[(logIndex + STREAM_LOGS.length - 1) % STREAM_LOGS.length],
    STREAM_LOGS[logIndex],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full"
    >
      {/* Ambient soft glow behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[28px] bg-[radial-gradient(circle_at_60%_30%,rgba(37,99,235,0.12),transparent_60%),radial-gradient(circle_at_25%_80%,rgba(2,132,199,0.08),transparent_55%)] blur-2xl dark:bg-[radial-gradient(circle_at_60%_30%,rgba(91,140,255,0.16),transparent_60%),radial-gradient(circle_at_25%_80%,rgba(67,217,255,0.1),transparent_55%)]"
      />

      {/* Main engineering workspace container */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-900/12 bg-white/92 shadow-[0_24px_70px_rgba(15,23,42,0.1)] backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0D111B]/85 dark:shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        {/* Top chrome bar */}
        <div className="flex items-center justify-between border-b border-slate-900/8 bg-slate-100/90 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#080B12]/75">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500/75 dark:bg-[#43D9FF]/60" />
            <span className="ml-2 font-mono text-[10px] tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
              SYSTEM_TOPOLOGY // LIVE
            </span>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-[10px]">
            {hasMoved ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border border-slate-900/12 bg-white/90 px-2 py-0.5 text-[9.5px] text-slate-600 transition-colors hover:border-blue-600/40 hover:text-slate-950 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#CBD5E1] dark:hover:border-[#43D9FF]/50 dark:hover:text-[#F8FAFC]"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>Reset</span>
              </button>
            ) : null}
            <div className="flex items-center gap-2 text-sky-600 dark:text-[#43D9FF]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75 dark:bg-[#43D9FF]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#43D9FF]" />
              </span>
              <span>NOMINAL</span>
            </div>
          </div>
        </div>

        {/* Interactive Node Graph Canvas */}
        <div className="relative bg-grid-fine px-2 pb-2 pt-3 sm:px-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-slate-400 dark:text-white/20"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] text-slate-400 dark:text-white/20"
          >
            +
          </span>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="h-auto w-full select-none overflow-visible"
            role="img"
            aria-label="Interactive draggable distributed system architecture diagram"
          >
            <defs>
              <filter id="node-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Subtle concentric telemetry rings following the API Gateway hub */}
            <circle
              cx={apiPos.x}
              cy={apiPos.y}
              r="76"
              fill="none"
              stroke={isLight ? "rgba(37,99,235,0.12)" : "rgba(91,140,255,0.08)"}
              strokeDasharray="3 5"
            />
            <circle
              cx={apiPos.x}
              cy={apiPos.y}
              r="118"
              fill="none"
              stroke={isLight ? "rgba(15,23,42,0.06)" : "rgba(255,255,255,0.04)"}
            />

            {/* Edges + animated packet pulses following live node positions */}
            {EDGES.map((edge) => {
              const fromPos = positions[edge.from];
              const toPos = positions[edge.to];
              const d = computeEdgePath(fromPos, toPos);
              const pathId = `topology-edge-${edge.from}-${edge.to}`;
              const isHighlighted =
                edge.from === selectedId || edge.to === selectedId;
              const edgeColor = isLight ? edge.lightColor : edge.darkColor;

              return (
                <g key={pathId}>
                  <path
                    id={pathId}
                    d={d}
                    fill="none"
                    stroke={
                      isHighlighted
                        ? edgeColor
                        : isLight
                          ? "rgba(15,23,42,0.14)"
                          : "rgba(255,255,255,0.12)"
                    }
                    strokeWidth={isHighlighted ? 1.8 : 1.1}
                    strokeOpacity={isHighlighted ? 0.85 : 0.7}
                  />
                  <circle
                    r={isHighlighted ? 3.2 : 2.3}
                    fill={edgeColor}
                    filter="url(#node-glow)"
                  >
                    <animateMotion dur={edge.dur} repeatCount="indefinite">
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  </circle>
                </g>
              );
            })}

            {/* Draggable System Nodes (active dragged node rendered last to stay on top) */}
            {[...NODES]
              .sort((a, b) =>
                a.id === draggingId ? 1 : b.id === draggingId ? -1 : 0
              )
              .map((node) => {
                const pos = positions[node.id];
                const isSelected = node.id === selectedId;
                const isDragging = node.id === draggingId;
                const accentHex = isLight
                  ? node.accent === "cyan"
                    ? "#0284C7"
                    : "#2563EB"
                  : node.accent === "cyan"
                    ? "#43D9FF"
                    : "#5B8CFF";

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x - BOX_W / 2}, ${pos.y - BOX_H / 2})`}
                    onPointerDown={(e) => handlePointerDown(e, node.id)}
                    onPointerMove={(e) => handlePointerMove(e, node.id)}
                    onPointerUp={(e) => handlePointerEnd(e, node.id)}
                    onPointerCancel={(e) => handlePointerEnd(e, node.id)}
                    onMouseEnter={() => {
                      if (!draggingId) setSelectedId(node.id);
                    }}
                    className={cn(
                      "touch-none focus:outline-none focus-visible:outline-none",
                      isDragging ? "cursor-grabbing" : "cursor-grab"
                    )}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}. Drag to reposition or press Enter to inspect.`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    {/* Subtle soft outer glow when selected/dragging */}
                    {isSelected || isDragging ? (
                      <rect
                        x="-2.5"
                        y="-2.5"
                        width={BOX_W + 5}
                        height={BOX_H + 5}
                        rx="12"
                        fill="none"
                        stroke={accentHex}
                        strokeOpacity={isDragging ? 0.45 : 0.25}
                        strokeWidth={isDragging ? 2 : 1.5}
                      />
                    ) : null}

                    <rect
                      width={BOX_W}
                      height={BOX_H}
                      rx="10"
                      fill={
                        isLight
                          ? isSelected
                            ? "#EFF6FF"
                            : "#FFFFFF"
                          : isSelected
                            ? "#131B2E"
                            : "#0B101B"
                      }
                      stroke={
                        isSelected
                          ? accentHex
                          : isLight
                            ? "rgba(15,23,42,0.14)"
                            : "rgba(255,255,255,0.11)"
                      }
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                    <circle
                      cx="13"
                      cy="17"
                      r="2.8"
                      fill={accentHex}
                      opacity={isSelected ? 1 : 0.7}
                    />
                    <text
                      x="22"
                      y="20.5"
                      fill={isLight ? "#0F172A" : "#F8FAFC"}
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="var(--font-geist), ui-sans-serif, sans-serif"
                    >
                      {node.label}
                    </text>
                    <text
                      x="13"
                      y="35.5"
                      fill={isLight ? "#475569" : "#94A3B8"}
                      fontSize="8.8"
                      fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
          </svg>

          {/* Active node inspection strip */}
          <div className="mx-1.5 mb-1.5 mt-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-white/95 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#080B12]/90">
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span
                  className={cn(
                    "font-semibold",
                    selectedNode.accent === "cyan"
                      ? "text-sky-600 dark:text-[#43D9FF]"
                      : "text-blue-600 dark:text-[#5B8CFF]"
                  )}
                >
                  {selectedNode.label}
                </span>
                <span className="text-slate-300 dark:text-white/25">/</span>
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {selectedNode.protocol}
                </span>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-slate-700 dark:text-[#CBD5E1]">
                {selectedNode.detail}
              </p>
            </div>
            <span className="hidden rounded border border-slate-900/10 bg-slate-100 px-2 py-0.5 font-mono text-[9px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8] sm:inline-block">
              Drag nodes
            </span>
          </div>
        </div>

        {/* Floating terminal stream pane */}
        <div className="border-t border-slate-900/10 bg-slate-900/[0.03] px-4 py-3 font-mono text-[11px] dark:border-white/[0.08] dark:bg-[#070A10]">
          <div className="mb-1.5 flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]/70">
            <span>runtime.stream</span>
            <span>node v22 · docker</span>
          </div>
          <div className="space-y-1 overflow-hidden">
            {visibleLogs.map((entry, idx) => (
              <div
                key={`${entry.tag}-${logIndex}-${idx}`}
                className={cn(
                  "flex items-center gap-2 truncate transition-opacity duration-300",
                  idx === 2 ? "opacity-100" : idx === 1 ? "opacity-70" : "opacity-40"
                )}
              >
                <span className="shrink-0 text-slate-400 dark:text-white/30">
                  ›
                </span>
                <span className={cn("w-16 shrink-0 font-semibold", entry.color)}>
                  [{entry.tag}]
                </span>
                <span className="truncate text-slate-700 dark:text-[#CBD5E1]">
                  {entry.msg}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
