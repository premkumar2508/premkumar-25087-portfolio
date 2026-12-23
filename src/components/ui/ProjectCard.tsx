"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  Database,
  Github,
  GitPullRequest,
  Layers,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";
import { TechBadge } from "./TechBadge";
import { cn } from "@/lib/utils";

interface ProjectShowcaseProps {
  project: ProjectItem;
}

function TwinscapePreview() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhase((p) => (p + 1) % 6);
    }, 1100);
    return () => clearInterval(id);
  }, []);

  const bars = [
    [42, 68, 54, 78, 62, 86, 58, 72, 48, 80, 66, 74],
    [52, 60, 74, 66, 82, 58, 70, 62, 76, 50, 84, 64],
    [60, 50, 66, 84, 54, 72, 80, 48, 68, 78, 58, 72],
    [48, 76, 58, 72, 68, 88, 52, 78, 60, 70, 80, 56],
    [66, 58, 78, 52, 74, 64, 86, 58, 72, 62, 48, 82],
    [54, 70, 62, 80, 58, 76, 66, 84, 54, 74, 68, 60],
  ][phase];

  const channels = [
    { name: "mqtt/node-01/temp", proto: "MQTT → WS", state: "STREAMING" },
    { name: "mqtt/node-02/pressure", proto: "MQTT → WS", state: "STREAMING" },
    { name: "mongo/timeseries.ttl", proto: "TTL INDEX", state: "ACTIVE" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <Activity className="h-3 w-3 text-sky-600 dark:text-[#43D9FF]" />
            <span>Latency</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            &lt;100ms
          </p>
        </div>
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <Database className="h-3 w-3 text-blue-600 dark:text-[#5B8CFF]" />
            <span>Storage</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Time-Series
          </p>
        </div>
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <Lock className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            <span>Access</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            JWT · RBAC
          </p>
        </div>
      </div>

      {/* Live stream bars */}
      <div className="rounded-xl border border-slate-900/10 bg-white p-4 dark:border-white/[0.07] dark:bg-[#080B12]/85">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-[#94A3B8]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500 dark:bg-[#43D9FF]" />
            <span>event-driven telemetry stream</span>
          </span>
          <span className="text-sky-600 dark:text-[#43D9FF]">Socket.IO Hub</span>
        </div>

        <div className="flex h-24 items-end gap-1.5 sm:gap-2">
          {bars.map((height, i) => (
            <motion.div
              key={i}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "flex-1 rounded-t-sm",
                i % 3 === 0
                  ? "bg-gradient-to-t from-blue-600/35 to-sky-500 dark:from-[#5B8CFF]/40 dark:to-[#43D9FF]"
                  : "bg-gradient-to-t from-blue-600/18 to-blue-600/75 dark:from-[#5B8CFF]/20 dark:to-[#5B8CFF]/80"
              )}
            />
          ))}
        </div>
      </div>

      {/* Ingestion topics */}
      <div className="space-y-1.5">
        {channels.map((ch) => (
          <div
            key={ch.name}
            className="flex items-center justify-between rounded-lg border border-slate-900/8 bg-white/95 px-3 py-2 font-mono text-[10.5px] dark:border-white/[0.06] dark:bg-[#080B12]/70"
          >
            <span className="truncate text-slate-700 dark:text-[#CBD5E1]">
              {ch.name}
            </span>
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden text-slate-500 dark:text-[#94A3B8] sm:inline">
                {ch.proto}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sky-600 dark:text-[#43D9FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#43D9FF]" />
                {ch.state}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const INITIAL_TASKS = [
  { id: "t1", title: "Refresh-token rotation middleware", tag: "AUTH", done: true },
  { id: "t2", title: "Redis session cache invalidation", tag: "CACHE", done: true },
  { id: "t3", title: "Sliding-window rate limiter check", tag: "API", done: false },
  { id: "t4", title: "Supertest PR regression suite", tag: "CI/CD", done: false },
];

function DevTrackPreview() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [lastSync, setLastSync] = useState(
    "Ready · Click any task to test optimistic toggle"
  );

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    setLastSync(`Optimistic UI updated (${id}) → PATCH /api/tasks synced`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <ShieldCheck className="h-3 w-3 text-sky-600 dark:text-[#43D9FF]" />
            <span>Session</span>
          </div>
          <p className="mt-1.5 font-mono text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Redis Cache
          </p>
        </div>
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <Clock className="h-3 w-3 text-blue-600 dark:text-[#5B8CFF]" />
            <span>Limiter</span>
          </div>
          <p className="mt-1.5 font-mono text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Sliding Win.
          </p>
        </div>
        <div className="rounded-lg border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/90">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
            <GitPullRequest className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            <span>Pipeline</span>
          </div>
          <p className="mt-1.5 font-mono text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Jest + CI
          </p>
        </div>
      </div>

      {/* Interactive optimistic task list */}
      <div className="rounded-xl border border-slate-900/10 bg-white p-3 dark:border-white/[0.07] dark:bg-[#080B12]/85">
        <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] text-slate-500 dark:text-[#94A3B8]">
          <span>devtrack.board (TypeScript SPA)</span>
          <span className="text-sky-600 dark:text-[#43D9FF]">Interactive</span>
        </div>

        <div className="space-y-1.5">
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-all duration-150 cursor-pointer",
                task.done
                  ? "border-emerald-600/25 bg-emerald-500/[0.06] dark:border-emerald-400/20 dark:bg-emerald-400/[0.04]"
                  : "border-slate-900/8 bg-slate-50 hover:border-blue-600/40 hover:bg-blue-600/[0.04] dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-[#5B8CFF]/40 dark:hover:bg-[#5B8CFF]/[0.05]"
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {task.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-slate-400 dark:text-[#94A3B8]/60" />
                )}
                <span
                  className={cn(
                    "truncate text-xs font-medium",
                    task.done
                      ? "text-slate-400 line-through dark:text-[#94A3B8]"
                      : "text-[#0F172A] dark:text-[#F8FAFC]"
                  )}
                >
                  {task.title}
                </span>
              </div>
              <span className="shrink-0 rounded border border-slate-900/10 bg-white px-2 py-0.5 font-mono text-[9.5px] text-blue-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#5B8CFF]">
                {task.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Sync status log */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-900/8 bg-white/95 px-3 py-2 font-mono text-[10.5px] dark:border-white/[0.06] dark:bg-[#080B12]/70">
        <span className="truncate text-slate-700 dark:text-[#CBD5E1]">
          <span className="text-sky-600 dark:text-[#43D9FF]">›</span> {lastSync}
        </span>
        <span className="shrink-0 text-emerald-600 dark:text-emerald-400">
          200
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: ProjectShowcaseProps) {
  const [view, setView] = useState<"preview" | "architecture">("preview");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-slate-900/12 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.06)] transition-colors duration-300 hover:border-slate-900/22 dark:border-white/[0.09] dark:bg-[#0D111B]/80 dark:shadow-none dark:hover:border-white/[0.18]"
    >
      <SpotlightCard radius={560} spotlightColor="rgba(91, 140, 255, 0.08)">
      {/* Subtle top highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-600/45 to-transparent opacity-70 dark:via-[#5B8CFF]/50"
      />

      {/* Editorial header bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-900/8 px-6 py-5 sm:flex-row sm:items-center sm:px-8 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold text-sky-600 dark:text-[#43D9FF]">
            {project.index}
          </span>
          <span className="h-3.5 w-px bg-slate-900/15 dark:bg-white/15" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
            {project.category}
          </span>
          {project.recognition ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-600/30 bg-sky-600/[0.08] px-3 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:border-[#43D9FF]/30 dark:bg-[#43D9FF]/10 dark:text-[#43D9FF]">
              <Award className="h-3 w-3" />
              {project.recognition}
            </span>
          ) : null}
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-900/12 bg-slate-50 px-3.5 py-1.5 font-mono text-[11px] text-slate-700 transition-all hover:border-blue-600/50 hover:bg-blue-600/[0.06] hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-[#E2E8F0] dark:hover:border-[#5B8CFF]/60 dark:hover:bg-[#5B8CFF]/12 dark:hover:text-[#F8FAFC]"
        >
          <Github className="h-3.5 w-3.5" />
          <span>{project.githubLabel}</span>
          <ArrowUpRight className="h-3 w-3 text-slate-500 dark:text-[#94A3B8]" />
        </a>
      </div>

      {/* Main editorial 2-column showcase */}
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Project storytelling, architecture decisions & stack */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <h3 className="font-sans text-3xl font-semibold tracking-[-0.035em] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-1.5 font-sans text-base font-medium text-blue-600 dark:text-[#5B8CFF]">
              {project.tagline}
            </p>
            <p className="mt-5 text-[15px] leading-[1.75] text-slate-700 dark:text-[#CBD5E1]/90">
              {project.description}
            </p>

            {/* Key metrics strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-900/8 bg-slate-50 p-3 dark:border-white/[0.07] dark:bg-[#080B12]/70"
                >
                  <p className="font-mono text-[13px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-slate-500 dark:text-[#94A3B8]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical highlights */}
            <div className="mt-7">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-[#94A3B8]">
                Technical Highlights
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[13px] leading-snug text-slate-700 dark:text-[#CBD5E1]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-[#43D9FF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech stack */}
          <div className="mt-8 border-t border-slate-900/8 pt-5 dark:border-white/[0.07]">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-[#94A3B8]">
              Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} label={tech} accent />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive Product / Architecture Console */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-900/12 bg-slate-100/80 dark:border-white/[0.09] dark:bg-[#0A0E17]">
            {/* Tab switcher header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/8 bg-white/85 px-4 py-3 dark:border-white/[0.08] dark:bg-[#080B12]/90">
              <div className="inline-flex rounded-lg border border-slate-900/10 bg-slate-100 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
                <button
                  type="button"
                  onClick={() => setView("preview")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[10.5px] transition-colors cursor-pointer",
                    view === "preview"
                      ? "bg-white text-[#0F172A] shadow-sm dark:bg-[#5B8CFF]/20 dark:text-[#F8FAFC] dark:shadow-none"
                      : "text-slate-500 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                  )}
                >
                  <Cpu className="h-3 w-3 text-sky-600 dark:text-[#43D9FF]" />
                  <span>Console</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView("architecture")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[10.5px] transition-colors cursor-pointer",
                    view === "architecture"
                      ? "bg-white text-[#0F172A] shadow-sm dark:bg-[#5B8CFF]/20 dark:text-[#F8FAFC] dark:shadow-none"
                      : "text-slate-500 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                  )}
                >
                  <Layers className="h-3 w-3 text-blue-600 dark:text-[#5B8CFF]" />
                  <span>Architecture</span>
                </button>
              </div>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]/70">
                Interactive Blueprint
              </span>
            </div>

            <div className="flex-1 bg-grid-fine p-4 sm:p-5">
              <AnimatePresence mode="wait">
                {view === "preview" ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {project.id === "twinscape" ? (
                      <TwinscapePreview />
                    ) : (
                      <DevTrackPreview />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-0"
                  >
                    {project.architectureNodes.map((node, idx) => (
                      <div key={node.layer} className="relative">
                        <div className="rounded-xl border border-slate-900/10 bg-white/95 p-3.5 shadow-sm transition-colors hover:border-blue-600/35 dark:border-white/[0.09] dark:bg-[#080B12]/90 dark:shadow-none dark:hover:border-[#43D9FF]/35">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-sky-600 dark:text-[#43D9FF]">
                              0{idx + 1} · {node.layer}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600/70 dark:bg-[#5B8CFF]/80" />
                          </div>
                          <p className="mt-1 font-sans text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            {node.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                            {node.detail}
                          </p>
                        </div>
                        {idx < project.architectureNodes.length - 1 ? (
                          <div
                            aria-hidden="true"
                            className="flex flex-col items-center py-0.5 text-sky-600/65 dark:text-[#43D9FF]/60"
                          >
                            <span className="h-2.5 w-px bg-gradient-to-b from-[#2563EB]/50 to-[#0284C7]/60 dark:from-[#5B8CFF]/50 dark:to-[#43D9FF]/70" />
                            <ArrowDown className="-mt-1 h-3 w-3" />
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Engineering decisions strip */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.decisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-xl border border-slate-900/8 bg-slate-50 p-3.5 transition-colors hover:border-blue-600/25 dark:border-white/[0.07] dark:bg-[#080B12]/65 dark:hover:border-[#5B8CFF]/25"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-blue-600 dark:text-[#5B8CFF]">
                  {decision.title}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {decision.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </SpotlightCard>
    </motion.article>
  );
}
