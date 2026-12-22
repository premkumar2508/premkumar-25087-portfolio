"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const [istTime, setIstTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("UTC+05:30");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative border-t border-slate-900/10 bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#080B12]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-sans text-2xl font-bold tracking-[-0.04em] text-[#0F172A] dark:text-[#F8FAFC]">
                PK<span className="text-sky-600 dark:text-[#43D9FF]">.</span>
              </span>
              <span className="h-4 w-px bg-slate-900/15 dark:bg-white/15" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-600 dark:text-[#94A3B8]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              Software Development Engineer focused on scalable full-stack architecture,
              event-driven distributed systems, and practical GenAI workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]">
              <span className="text-slate-400 dark:text-white/35">LOCAL </span>
              <span className="tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                {istTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/[0.03] text-slate-600 transition-colors hover:border-blue-600/45 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8] dark:hover:border-[#5B8CFF]/50 dark:hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/[0.03] text-slate-600 transition-colors hover:border-blue-600/45 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8] dark:hover:border-[#5B8CFF]/50 dark:hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/[0.03] text-slate-600 transition-colors hover:border-blue-600/45 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8] dark:hover:border-[#5B8CFF]/50 dark:hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0F172A] transition-colors hover:border-sky-600/60 hover:text-sky-600 dark:border-white/[0.1] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:hover:border-[#43D9FF]/60 dark:hover:text-[#43D9FF]"
              >
                <ArrowUp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-900/8 pt-6 font-mono text-[11px] text-slate-500 dark:border-white/[0.06] dark:text-[#94A3B8]/80 sm:flex-row sm:items-center">
          <span>
            © 2026 Premkumar A. Engineered with Next.js, TypeScript &amp; Framer Motion.
          </span>
          <span className="text-slate-400 dark:text-white/40">
            SYS.BUILD // PRODUCTION
          </span>
        </div>
      </div>
    </footer>
  );
}
