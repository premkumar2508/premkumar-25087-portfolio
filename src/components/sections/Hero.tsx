"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { HeroWorkspaceViz } from "@/components/ui/HeroWorkspaceViz";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Subtle architectural grid with radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,#000_25%,transparent_100%)]"
      />
      {/* Top subtle blue aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),rgba(2,132,199,0.04)_45%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.14),rgba(67,217,255,0.04)_45%,transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial headline & CTAs */}
          <div className="lg:col-span-6">
            {/* Availability beacon */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-slate-900/12 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-white/[0.1] dark:bg-[#0D111B]/80 dark:shadow-none"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-slate-700 dark:text-[#CBD5E1] sm:text-[10.5px]">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Primary headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[2.65rem] font-semibold leading-[1.03] tracking-[-0.04em] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[3.65rem] lg:text-[4.1rem]"
            >
              <span className="mb-3 block font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-600 dark:text-[#94A3B8] sm:text-[13px]">
                {PROFILE.name} <span className="text-sky-600 dark:text-[#43D9FF]">—</span>{" "}
                {PROFILE.title}
              </span>
              <span className="block">
                {PROFILE.heroHeadlineLine1}{" "}
                <span className="text-gradient-blue">
                  {PROFILE.heroHeadlineHighlight1}
                </span>
              </span>
              <span className="mt-1 block">
                {PROFILE.heroHeadlineLine2}{" "}
                <span className="text-gradient-accent">
                  {PROFILE.heroHeadlineHighlight2}
                </span>
              </span>
            </motion.h1>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-[15.5px] leading-[1.7] text-slate-600 dark:text-[#94A3B8] sm:text-[16.5px]"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Supporting roles metadata row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-slate-700 dark:text-[#CBD5E1]/90"
            >
              {PROFILE.heroTags.map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-3">
                  <span>{tag}</span>
                  {idx < PROFILE.heroTags.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="text-blue-600/50 dark:text-[#5B8CFF]/60"
                    >
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Button href="#projects" variant="primary" size="lg" magnetic>
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Button>
              <Button
                href={PROFILE.resumePath}
                download="Premkumar_A_Resume.pdf"
                variant="secondary"
                size="lg"
                magnetic
              >
                <Download className="h-4 w-4 text-sky-600 dark:text-[#43D9FF]" />
                <span>Download Resume</span>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-10 flex items-center gap-4 border-t border-slate-900/10 pt-6 dark:border-white/[0.08]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-[#94A3B8]/80">
                Connect
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-3 text-xs text-slate-700 transition-all hover:border-blue-600/45 hover:bg-blue-600/[0.06] hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-[#CBD5E1] dark:hover:border-[#5B8CFF]/50 dark:hover:bg-[#5B8CFF]/10 dark:hover:text-[#F8FAFC]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-3 text-xs text-slate-700 transition-all hover:border-blue-600/45 hover:bg-blue-600/[0.06] hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-[#CBD5E1] dark:hover:border-[#5B8CFF]/50 dark:hover:bg-[#5B8CFF]/10 dark:hover:text-[#F8FAFC]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-3 text-xs text-slate-700 transition-all hover:border-sky-600/45 hover:bg-sky-600/[0.06] hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-[#CBD5E1] dark:hover:border-[#43D9FF]/50 dark:hover:bg-[#43D9FF]/10 dark:hover:text-[#F8FAFC]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: Interactive Digital Engineering Workspace */}
          <div className="lg:col-span-6">
            <HeroWorkspaceViz />
          </div>
        </div>

        {/* Subtle bottom scroll cue (desktop) */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-14 hidden w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-[#0F172A] dark:text-[#94A3B8]/75 dark:hover:text-[#F8FAFC] lg:inline-flex"
        >
          <span className="h-px w-8 bg-slate-900/20 dark:bg-white/20" />
          <span>Scroll to explore</span>
          <ArrowDown className="h-3 w-3 animate-bounce text-sky-600 dark:text-[#43D9FF]" />
        </motion.a>
      </div>
    </section>
  );
}
