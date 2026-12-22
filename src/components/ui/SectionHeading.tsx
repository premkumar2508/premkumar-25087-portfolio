"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#94A3B8]",
          align === "center" && "justify-center"
        )}
      >
        <span className="text-sky-600 dark:text-[#43D9FF]">{index}</span>
        <span className="h-px w-6 bg-slate-900/15 dark:bg-white/15" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-sans text-3xl font-semibold tracking-[-0.035em] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}{" "}
        {highlight ? (
          <span className="text-gradient-blue">{highlight}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
