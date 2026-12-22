import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  sublabel?: string;
  accent?: boolean;
  className?: string;
}

export function TechBadge({
  label,
  sublabel,
  accent = false,
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.01em] transition-colors duration-200",
        accent
          ? "border-blue-600/25 bg-blue-600/[0.07] text-blue-800 dark:border-[#5B8CFF]/35 dark:bg-[#5B8CFF]/10 dark:text-[#E2ECFF]"
          : "border-slate-900/10 bg-slate-900/[0.03] text-slate-700 hover:border-slate-900/20 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#CBD5E1] dark:hover:border-white/[0.18] dark:hover:text-[#F8FAFC]",
        className
      )}
    >
      <span>{label}</span>
      {sublabel ? (
        <span className="text-[10px] text-slate-500 dark:text-[#94A3B8]/80">
          · {sublabel}
        </span>
      ) : null}
    </span>
  );
}
