"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, Gauge } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechBadge } from "@/components/ui/TechBadge";
import { cn } from "@/lib/utils";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative border-t border-slate-900/10 bg-slate-100/55 py-24 sm:py-32 dark:border-white/[0.08] dark:bg-[#0D111B]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Shipping production software"
          highlight="end-to-end."
          description="Hands-on internship engineering across enterprise modules, RESTful backends, database query optimization, containerized deployment, and AI-assisted workflows."
        />

        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Timeline track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-slate-900/12 dark:bg-white/[0.08] sm:left-[15px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#0284C7] via-[#2563EB] to-transparent dark:from-[#43D9FF] dark:via-[#5B8CFF] sm:left-[15px]"
          />

          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-7 top-2 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-12 sm:h-8 sm:w-8",
                    exp.current
                      ? "border-sky-600/60 bg-white shadow-[0_0_20px_rgba(2,132,199,0.22)] dark:border-[#43D9FF]/60 dark:bg-[#080B12] dark:shadow-[0_0_20px_rgba(67,217,255,0.28)]"
                      : "border-slate-900/20 bg-white dark:border-white/[0.16] dark:bg-[#080B12]"
                  )}
                >
                  <span
                    className={cn(
                      "relative flex h-2 w-2 items-center justify-center rounded-full",
                      exp.current
                        ? "bg-sky-600 dark:bg-[#43D9FF]"
                        : "bg-blue-600/75 dark:bg-[#5B8CFF]/75"
                    )}
                  >
                    {exp.current ? (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75 dark:bg-[#43D9FF]" />
                    ) : null}
                  </span>
                </span>

                <SpotlightCard
                  radius={520}
                  spotlightColor="rgba(91, 140, 255, 0.08)"
                  className="surface-specular rounded-2xl border border-slate-900/10 bg-white shadow-[0_10px_34px_rgba(15,23,42,0.05)] transition-colors duration-300 hover:border-slate-900/20 dark:border-white/[0.08] dark:bg-[#0D111B]/85 dark:shadow-none dark:hover:border-white/[0.16]"
                >
                <div className="p-6 sm:p-8">
                  {/* Top metadata row */}
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-900/8 pb-6 sm:flex-row sm:items-start dark:border-white/[0.07]">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-600 dark:text-[#43D9FF]">
                          Experience {exp.index}
                        </span>
                        {exp.current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                            Active Role
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2.5 font-sans text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] dark:text-[#F8FAFC]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium text-blue-600 dark:text-[#5B8CFF]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {exp.period}
                      </p>
                      {exp.durationBadge ? (
                        <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                          {exp.durationBadge}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>

                  {/* Achievements with crisp visual hierarchy */}
                  <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {exp.achievements.map((item, aIdx) => (
                      <li
                        key={aIdx}
                        className="rounded-xl border border-slate-900/8 bg-slate-50/90 p-4 transition-colors hover:border-blue-600/30 dark:border-white/[0.06] dark:bg-[#080B12]/65 dark:hover:border-[#5B8CFF]/25"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-[#43D9FF]/80" />
                          <div>
                            {item.highlight ? (
                              <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-blue-600 dark:text-[#5B8CFF]">
                                {item.highlight}
                              </span>
                            ) : null}
                            <p className="text-[13.5px] leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Optional verified latency improvement visual */}
                  {exp.metricCallout ? (
                    <div className="mt-6 rounded-xl border border-blue-600/20 bg-blue-600/[0.04] p-4 dark:border-[#5B8CFF]/20 dark:bg-[#5B8CFF]/[0.05] sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-800 dark:text-[#E2ECFF]">
                          <Gauge className="h-3.5 w-3.5 text-sky-600 dark:text-[#43D9FF]" />
                          <span>{exp.metricCallout.label}</span>
                        </div>
                        <span className="rounded-full border border-sky-600/30 bg-sky-600/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-sky-700 dark:border-[#43D9FF]/30 dark:bg-[#43D9FF]/10 dark:text-[#43D9FF]">
                          {exp.metricCallout.delta}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center gap-3">
                          <span className="w-16 shrink-0 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                            Before
                          </span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/[0.06]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: "100%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-slate-400/80 dark:bg-slate-500/70"
                            />
                          </div>
                          <span className="w-16 shrink-0 text-right font-mono text-[11px] tabular-nums text-slate-500 dark:text-[#94A3B8]">
                            {exp.metricCallout.before}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="w-16 shrink-0 font-mono text-[11px] text-sky-600 dark:text-[#43D9FF]">
                            After
                          </span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/[0.06]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: "15%" }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.9,
                                delay: 0.18,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0284C7] dark:from-[#5B8CFF] dark:to-[#43D9FF]"
                            />
                          </div>
                          <span className="w-16 shrink-0 text-right font-mono text-[11px] font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                            {exp.metricCallout.after}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-slate-600 dark:text-[#94A3B8]">
                        <ArrowRight className="h-3 w-3 text-blue-600 dark:text-[#5B8CFF]" />
                        Achieved via compound database indexing and server-side pagination.
                      </p>
                    </div>
                  ) : null}
                </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
