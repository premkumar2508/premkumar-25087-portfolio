"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, Database, Layers, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategoryId } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  cpu: Cpu,
};

function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-colors duration-300 hover:border-blue-600/35 dark:border-white/[0.08] dark:bg-[#0D111B]/85 dark:shadow-none dark:hover:border-[#5B8CFF]/35",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(91,140,255,0.12), transparent 60%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>("all");

  const filterOptions: { id: SkillCategoryId; label: string }[] = [
    { id: "all", label: "All Clusters" },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.shortTitle })),
  ];

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative border-t border-slate-900/10 bg-slate-100/55 py-24 sm:py-32 dark:border-white/[0.08] dark:bg-[#0D111B]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Technical Skills"
            title="Tools across the"
            highlight="engineering stack."
            description="Categorized capabilities from languages and runtime architectures to databases, cloud fundamentals, GenAI tooling, and core CS."
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter technical skill clusters"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-900/10 bg-white/90 p-1.5 shadow-sm lg:rounded-full dark:border-white/[0.08] dark:bg-[#080B12]/80 dark:shadow-none"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap",
                    isSelected
                      ? "text-[#0F172A] dark:text-[#F8FAFC]"
                      : "text-slate-500 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full border border-blue-600/30 bg-blue-600/10 dark:border-[#5B8CFF]/40 dark:bg-[#5B8CFF]/15"
                    />
                  ) : null}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive skill cluster grid */}
        <motion.div
          layout
          className={cn(
            "mt-14 grid gap-5",
            activeFilter === "all"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-6"
              : "grid-cols-1"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.iconName];
              const spanClass =
                activeFilter === "all"
                  ? idx < 2
                    ? "lg:col-span-3"
                    : "lg:col-span-2"
                  : "lg:col-span-1";

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={spanClass}
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-50 text-sky-600 dark:border-white/[0.1] dark:bg-[#080B12] dark:text-[#43D9FF]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
                            Cluster {category.index}
                          </span>
                          <h3 className="font-sans text-lg font-semibold tracking-[-0.02em] text-[#0F172A] dark:text-[#F8FAFC]">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                      <span className="rounded-full border border-slate-900/10 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-[#94A3B8]">
                        {category.items.length}
                      </span>
                    </div>

                    <p className="mt-4 text-[13px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {category.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill.name}
                          className="group/chip inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-50 px-3 py-1.5 font-mono text-[11.5px] text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-600/45 hover:bg-sky-500/[0.07] hover:text-slate-950 dark:border-white/[0.08] dark:bg-[#080B12]/90 dark:text-[#E2E8F0] dark:hover:border-[#43D9FF]/45 dark:hover:bg-[#43D9FF]/[0.07] dark:hover:text-[#F8FAFC]"
                        >
                          <span className="h-1 w-1 rounded-full bg-blue-600 transition-colors group-hover/chip:bg-sky-500 dark:bg-[#5B8CFF] dark:group-hover/chip:bg-[#43D9FF]" />
                          <span>{skill.name}</span>
                          {skill.tag ? (
                            <span className="text-[10px] text-slate-500 dark:text-[#94A3B8]">
                              ({skill.tag})
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
