"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function EngineeringSnapshot() {
  return (
    <section
      aria-label="Engineering Snapshot"
      className="relative border-y border-slate-900/10 bg-slate-100/70 dark:border-white/[0.08] dark:bg-[#0D111B]/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-slate-900/8 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500 dark:border-white/[0.06] dark:text-[#94A3B8]">
          <span className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-600 dark:bg-[#43D9FF]" />
            Engineering Snapshot
          </span>
          <span className="hidden text-slate-400 dark:text-white/35 sm:inline">
            Verified Resume Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-900/8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x dark:divide-white/[0.06]">
          {PROFILE.snapshotMetrics.map((metric, idx) => (
            <motion.div
              key={metric.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between px-1 py-7 transition-colors hover:bg-slate-900/[0.025] sm:border-b sm:border-slate-900/8 sm:px-5 sm:py-8 lg:border-b-0 dark:hover:bg-white/[0.02] dark:sm:border-white/[0.06]"
            >
              {/* Animated top accent rail on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#0284C7] transition-transform duration-300 group-hover:scale-x-100 dark:from-[#5B8CFF] dark:to-[#43D9FF]"
              />
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]/65">
                  <span>{metric.index}</span>
                  <span className="text-sky-600 dark:text-[#43D9FF]/80">
                    {metric.unit}
                  </span>
                </div>

                <div className="mt-4 font-sans text-4xl font-semibold tracking-[-0.04em] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[2.6rem]">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[13px] font-medium leading-snug text-slate-800 dark:text-[#E2E8F0]">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-slate-500 dark:text-[#94A3B8]/80">
                  {metric.detail}
                </p>
                {"showBar" in metric && metric.showBar ? (
                  <div className="mt-3 space-y-1">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/[0.06]">
                      <motion.div
                        initial={{ width: "100%" }}
                        whileInView={{ width: "15%" }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0284C7] dark:from-[#5B8CFF] dark:to-[#43D9FF]"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
