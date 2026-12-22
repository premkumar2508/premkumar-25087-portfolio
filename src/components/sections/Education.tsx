"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-slate-900/10 bg-slate-100/55 py-20 sm:py-24 dark:border-white/[0.08] dark:bg-[#0D111B]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Education"
          title="Academic"
          highlight="foundation."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {PROFILE.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-6 transition-colors",
                edu.primary
                  ? "border-blue-600/25 bg-white shadow-[0_10px_30px_rgba(37,99,235,0.06)] dark:border-[#5B8CFF]/30 dark:bg-[#111827]/70 dark:shadow-none md:col-span-6"
                  : "border-slate-900/10 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#0D111B]/80 dark:shadow-none md:col-span-3"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-sky-600 dark:text-[#43D9FF]">
                    {edu.period}
                  </span>
                  {edu.primary ? (
                    <GraduationCap className="h-4.5 w-4.5 text-blue-600 dark:text-[#5B8CFF]" />
                  ) : null}
                </div>

                <h3
                  className={cn(
                    "mt-3 font-sans font-semibold tracking-[-0.02em] text-[#0F172A] dark:text-[#F8FAFC]",
                    edu.primary ? "text-xl sm:text-2xl" : "text-base"
                  )}
                >
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-slate-600 dark:text-[#94A3B8]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-slate-900/8 pt-4 dark:border-white/[0.07]">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
                  {edu.scoreLabel}
                </span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
