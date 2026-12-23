"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Framed portrait + compact identity dossier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="sticky top-28 space-y-5">
              {/* Editorial portrait frame */}
              <div className="group relative overflow-hidden rounded-2xl border border-slate-900/12 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.08)] dark:border-white/[0.1] dark:bg-[#0D111B] dark:shadow-none">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-slate-100 dark:bg-[#141A26]">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Premkumar A — Software Development Engineer"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-all duration-500 group-hover:scale-[1.02] dark:brightness-[0.9] dark:contrast-[1.06] dark:grayscale-[28%] dark:group-hover:brightness-[0.98] dark:group-hover:grayscale-0"
                    priority={false}
                  />
                  {/* Bottom scrim for readable identity overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent dark:from-[#080B12] dark:via-[#080B12]/25 dark:to-[#0D111B]/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-slate-900/10 dark:ring-white/[0.08]"
                  />
                  {/* Subtle architectural registration marks */}
                  <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-slate-500/50 dark:text-white/30">+</span>
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] text-slate-500/50 dark:text-white/30">+</span>

                  {/* Bottom identity overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300 dark:text-[#43D9FF]">
                          SYS.PROFILE // 01
                        </p>
                        <p className="mt-1 font-sans text-xl font-semibold tracking-[-0.02em] text-white dark:text-[#F8FAFC]">
                          {PROFILE.name}
                        </p>
                        <p className="text-xs text-slate-200 dark:text-[#CBD5E1]">
                          Software Development Engineer
                        </p>
                      </div>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 backdrop-blur-md dark:border-white/[0.14] dark:bg-[#080B12]/80">
                        <Terminal className="h-3.5 w-3.5 text-sky-300 dark:text-[#5B8CFF]" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact dossier strip */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-900/10 bg-white p-4 shadow-sm dark:border-white/[0.08] dark:bg-[#0D111B]/75 dark:shadow-none">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                    <GraduationCap className="h-3.5 w-3.5 text-sky-600 dark:text-[#43D9FF]" />
                    <span>Education</span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    B.E. ECE · 2027
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                    CGPA 8.36 / 10
                  </p>
                </div>
                <div className="rounded-xl border border-slate-900/10 bg-white p-4 shadow-sm dark:border-white/[0.08] dark:bg-[#0D111B]/75 dark:shadow-none">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                    Focus
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    Full-Stack &amp; Systems
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-sky-600 dark:text-[#43D9FF]">
                    + GenAI Workflows
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Narrative + engineering focus list */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Engineering beyond"
              highlight="the interface."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5 text-[15.5px] leading-[1.8] text-slate-700 dark:text-[#CBD5E1]/90 sm:text-[16.5px]"
            >
              {PROFILE.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Architectural specification list of engineering focus */}
            <div className="mt-12 border-t border-slate-900/10 dark:border-white/[0.08]">
              {PROFILE.about.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid grid-cols-1 gap-2 border-b border-slate-900/10 py-5 transition-colors hover:bg-slate-900/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3 dark:border-white/[0.08] dark:hover:bg-white/[0.018]"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-[11px] text-blue-600 transition-colors group-hover:text-sky-600 dark:text-[#5B8CFF] dark:group-hover:text-[#43D9FF]">
                      {pillar.index}
                    </span>
                    <h3 className="font-sans text-[15px] font-medium tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:col-span-7">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
