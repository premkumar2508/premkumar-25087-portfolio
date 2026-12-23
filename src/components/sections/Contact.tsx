"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),rgba(2,132,199,0.04)_50%,transparent_75%)] blur-3xl dark:bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.14),rgba(67,217,255,0.04)_50%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="surface-specular relative overflow-hidden rounded-3xl border border-slate-900/12 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.07)] dark:border-white/[0.12] dark:bg-[#0D111B]/85 dark:shadow-none"
        >
          <SpotlightCard radius={620} spotlightColor="rgba(67, 217, 255, 0.08)" className="rounded-3xl p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_80%_20%,#000_10%,transparent_80%)] dark:opacity-40"
          />

          <div className="relative grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Left monumental prompt */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#94A3B8]">
                <span className="text-sky-600 dark:text-[#43D9FF]">07</span>
                <span className="h-px w-6 bg-slate-900/15 dark:bg-white/15" />
                <span>Contact</span>
              </div>

              <h2 className="font-sans text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]">
                Have an interesting{" "}
                <span className="text-gradient-accent">problem to solve?</span>
              </h2>

              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-slate-600 dark:text-[#94A3B8]">
                {PROFILE.contact.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Button
                  href={`mailto:${PROFILE.email}`}
                  variant="primary"
                  size="lg"
                  magnetic
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleCopyEmail}
                  variant="secondary"
                  size="lg"
                  magnetic
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Email Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-600 dark:text-[#43D9FF]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Right direct channels */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-900/10 bg-slate-50/90 px-5 py-4 transition-all hover:border-blue-600/45 hover:bg-blue-50/60 dark:border-white/[0.08] dark:bg-[#080B12]/80 dark:hover:border-[#5B8CFF]/45 dark:hover:bg-[#111827]/90"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-sky-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#43D9FF]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                      Email
                    </span>
                    <span className="block truncate text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {PROFILE.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:text-[#94A3B8] dark:group-hover:text-[#43D9FF]" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-900/10 bg-slate-50/90 px-5 py-4 transition-all hover:border-blue-600/45 hover:bg-blue-50/60 dark:border-white/[0.08] dark:bg-[#080B12]/80 dark:hover:border-[#5B8CFF]/45 dark:hover:bg-[#111827]/90"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-blue-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#5B8CFF]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                      LinkedIn
                    </span>
                    <span className="block truncate text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {PROFILE.linkedinHandle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-[#94A3B8] dark:group-hover:text-[#5B8CFF]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-900/10 bg-slate-50/90 px-5 py-4 transition-all hover:border-blue-600/45 hover:bg-blue-50/60 dark:border-white/[0.08] dark:bg-[#080B12]/80 dark:hover:border-[#5B8CFF]/45 dark:hover:bg-[#111827]/90"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#E2E8F0]">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                      GitHub
                    </span>
                    <span className="block truncate text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {PROFILE.githubHandle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-950 dark:text-[#94A3B8] dark:group-hover:text-[#F8FAFC]" />
              </a>

              <a
                href="tel:+918248457996"
                className="group flex items-center justify-between rounded-2xl border border-slate-900/10 bg-slate-50/90 px-5 py-4 transition-all hover:border-blue-600/45 hover:bg-blue-50/60 dark:border-white/[0.08] dark:bg-[#080B12]/80 dark:hover:border-[#5B8CFF]/45 dark:hover:bg-[#111827]/90"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-[#94A3B8]">
                      Phone
                    </span>
                    <span className="block truncate font-mono text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {PROFILE.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-950 dark:text-[#94A3B8] dark:group-hover:text-[#F8FAFC]" />
              </a>
            </div>
          </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
