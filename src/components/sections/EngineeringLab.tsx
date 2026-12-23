"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type TopicId = (typeof PROFILE.engineeringMind)[number]["id"];

export function EngineeringLab() {
  const [activeId, setActiveId] = useState<TopicId>("distributed");
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "type 'help' for available commands, or click any pillar.",
  ]);

  const activeTopic =
    PROFILE.engineeringMind.find((t) => t.id === activeId) ??
    PROFILE.engineeringMind[0];

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    if (lower === "clear") {
      setHistory([]);
      setCommandInput("");
      return;
    }

    let response = "";
    if (lower === "help") {
      response =
        "commands: help | ls | whoami | stack | inspect --topic [distributed|backend|genai|performance] | clear";
    } else if (lower === "ls") {
      response = "distributed/   backend/   genai/   performance/";
    } else if (lower === "whoami") {
      response =
        "Premkumar A — Software Development Engineer | Full-Stack, Distributed Systems & GenAI";
    } else if (lower === "stack") {
      response =
        "TS · JS · Python · SQL · React · Next.js · Node · Express · Socket.IO · MongoDB · PG · Redis · Docker";
    } else if (lower.includes("distributed")) {
      setActiveId("distributed");
      response = "switched viewport -> 01 Distributed Systems";
    } else if (lower.includes("backend")) {
      setActiveId("backend");
      response = "switched viewport -> 02 Backend Engineering";
    } else if (lower.includes("genai") || lower.includes("ai")) {
      setActiveId("ai");
      response = "switched viewport -> 03 AI Engineering";
    } else if (lower.includes("perf")) {
      setActiveId("performance");
      response = "switched viewport -> 04 Performance Engineering";
    } else {
      response = `unknown command '${trimmed}'. try 'help' or 'ls'.`;
    }

    setHistory((prev) => [...prev.slice(-3), `$ ${trimmed}`, `  → ${response}`]);
    setCommandInput("");
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(commandInput);
  };

  return (
    <section id="lab" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Engineering Lab"
          title="Inside my"
          highlight="engineering mind."
          description="How I reason about system boundaries, latency bottlenecks, backend contracts, and AI-assisted architectures."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="space-y-3 lg:col-span-5">
            {PROFILE.engineeringMind.map((topic) => {
              const isActive = topic.id === activeId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveId(topic.id)}
                  className={cn(
                    "group relative flex w-full flex-col rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer",
                    isActive
                      ? "border-blue-600/45 bg-blue-50/75 shadow-[0_10px_28px_rgba(37,99,235,0.08)] dark:border-[#5B8CFF]/50 dark:bg-[#111827]/90 dark:shadow-[0_0_28px_rgba(91,140,255,0.1)]"
                      : "border-slate-900/10 bg-white hover:border-slate-900/20 dark:border-white/[0.08] dark:bg-[#0D111B]/70 dark:hover:border-white/[0.18] dark:hover:bg-[#0D111B]"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.16em]",
                        isActive
                          ? "text-sky-600 dark:text-[#43D9FF]"
                          : "text-slate-500 dark:text-[#94A3B8]"
                      )}
                    >
                      {topic.code} / Focus
                    </span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isActive
                          ? "translate-x-0.5 text-sky-600 dark:text-[#43D9FF]"
                          : "text-slate-400 group-hover:translate-x-0.5 dark:text-[#94A3B8]/50"
                      )}
                    />
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold tracking-[-0.02em] text-[#0F172A] dark:text-[#F8FAFC]">
                    {topic.label}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {topic.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right interactive terminal console (stays crisp dark-shell code aesthetic in both themes) */}
          <div className="surface-specular flex flex-col overflow-hidden rounded-2xl border border-slate-900/15 bg-[#0A0E17] shadow-[0_24px_70px_rgba(15,23,42,0.18)] dark:border-white/[0.12] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#080B12] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#5B8CFF]/75" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                  <Terminal className="h-3.5 w-3.5 text-[#43D9FF]" />
                  <span>premkumar@lab:~</span>
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#43D9FF]">
                {activeTopic.command}
              </span>
            </div>

            <div className="flex-1 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopic.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <div className="font-mono text-[11px] text-[#94A3B8]">
                      <span className="text-[#43D9FF]">$</span>{" "}
                      {activeTopic.command}
                    </div>
                    <h4 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.025em] text-[#F8FAFC]">
                      {activeTopic.label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {activeTopic.summary}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                      Mental Model Pipeline
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {activeTopic.diagramFlow.map((step, i) => (
                        <div key={step} className="flex items-center gap-2">
                          <span className="rounded-lg border border-[#5B8CFF]/30 bg-[#5B8CFF]/[0.08] px-2.5 py-1.5 font-mono text-[11px] text-[#E2ECFF]">
                            {step}
                          </span>
                          {i < activeTopic.diagramFlow.length - 1 ? (
                            <ArrowRight className="h-3 w-3 text-[#43D9FF]/60" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2 border-t border-white/[0.08] pt-5">
                    {activeTopic.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#CBD5E1]"
                      >
                        <span className="mt-1 font-mono text-xs text-[#43D9FF]">
                          ›
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl border border-white/[0.07] bg-[#070A10] p-4 font-mono text-[11px]">
                    <div className="mb-2 flex items-center justify-between text-[9.5px] uppercase tracking-[0.14em] text-[#94A3B8]/65">
                      <span>Sample Engineering Trace</span>
                      <span>read-only</span>
                    </div>
                    <div className="space-y-1.5 overflow-x-auto">
                      {activeTopic.logSample.map((line) => (
                        <p key={line} className="whitespace-nowrap text-[#94A3B8]">
                          <span className="text-[#5B8CFF]">
                            {line.slice(0, 5)}
                          </span>
                          <span className="text-[#CBD5E1]">{line.slice(5)}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="border-t border-white/[0.08] bg-[#070A10] px-4 py-3 font-mono text-[11px]">
              {/* One-tap quick commands */}
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[9.5px] uppercase tracking-[0.14em] text-[#94A3B8]/60">
                  Quick:
                </span>
                {["help", "ls", "whoami", "stack", "clear"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] text-[#CBD5E1] transition-colors hover:border-[#43D9FF]/50 hover:bg-[#43D9FF]/10 hover:text-[#F8FAFC]"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
              {history.length > 0 ? (
                <div className="mb-2 space-y-0.5 text-[#94A3B8]">
                  {history.map((entry, idx) => (
                    <p key={idx} className="truncate">
                      {entry}
                    </p>
                  ))}
                </div>
              ) : null}
              <form onSubmit={handleCommand} className="flex items-center gap-2">
                <span className="shrink-0 text-[#43D9FF]">premkumar@lab:~$</span>
                <input
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="help, ls, stack, whoami..."
                  aria-label="Interactive engineering terminal command"
                  className="w-full bg-transparent text-[#F8FAFC] placeholder:text-[#94A3B8]/45 focus:outline-none"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
