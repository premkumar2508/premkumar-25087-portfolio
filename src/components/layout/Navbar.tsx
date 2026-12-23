"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Ultra-thin scroll progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#5B8CFF] to-[#0284C7] dark:from-[#5B8CFF] dark:via-[#43D9FF] dark:to-[#5B8CFF]"
      />

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 sm:pt-5">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-4 transition-all duration-300 sm:px-5",
            scrolled
              ? "border border-slate-900/10 bg-white/82 shadow-[0_12px_34px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0D111B]/78 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              : "border border-transparent bg-transparent"
          )}
        >
          {/* Logo */}
          <a
            href="#home"
            aria-label="Premkumar A - Home"
            className="group flex items-center gap-2 font-sans text-lg font-bold tracking-[-0.04em] text-[#0F172A] dark:text-[#F8FAFC]"
          >
            <span>
              PK
              <span className="inline-block text-sky-600 transition-transform duration-200 group-hover:scale-125 dark:text-[#43D9FF]">
                .
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                    isActive
                      ? "text-[#0F172A] dark:text-[#F8FAFC]"
                      : "text-slate-600 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-slate-900/10 bg-slate-900/[0.05] dark:border-white/[0.1] dark:bg-white/[0.06]"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href={PROFILE.resumePath}
              download="Premkumar_A_Resume.pdf"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/80 px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#0F172A] transition-all duration-200 hover:border-blue-600/50 hover:bg-blue-600/[0.06] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#F8FAFC] dark:hover:border-[#5B8CFF]/60 dark:hover:bg-[#5B8CFF]/12 md:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-sky-600 dark:text-[#43D9FF]" />
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3 text-slate-500 dark:text-[#94A3B8]" />
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-white/85 text-[#0F172A] backdrop-blur-md transition-colors hover:border-blue-600/50 dark:border-white/[0.1] dark:bg-[#0D111B]/80 dark:text-[#F8FAFC] dark:hover:border-[#5B8CFF]/50 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[#F8FAFC]/97 backdrop-blur-2xl dark:bg-[#080B12]/96 md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                    className={cn(
                      "flex items-center justify-between border-b border-slate-900/10 py-4 font-sans text-2xl font-medium tracking-[-0.02em] dark:border-white/[0.06]",
                      activeId === item.id
                        ? "text-blue-600 dark:text-[#43D9FF]"
                        : "text-[#0F172A] dark:text-[#F8FAFC]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-4">
                <a
                  href={PROFILE.resumePath}
                  download="Premkumar_A_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] text-sm font-semibold text-white dark:bg-[#F8FAFC] dark:text-[#080B12]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]">
                  <span>{PROFILE.email}</span>
                  <span>PK. © 2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
