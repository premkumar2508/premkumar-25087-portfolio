"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "./MagneticButton";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  download?: boolean | string;
  magnetic?: boolean;
}

const variantStyles = {
  primary:
    "bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-[0_8px_24px_rgba(37,99,235,0.22)] dark:bg-[#F8FAFC] dark:text-[#080B12] dark:hover:bg-white dark:shadow-[0_0_24px_rgba(91,140,255,0.2)] dark:hover:shadow-[0_0_32px_rgba(67,217,255,0.32)] border border-transparent",
  secondary:
    "bg-white/90 text-[#0F172A] border border-slate-900/15 hover:border-blue-600/50 hover:bg-white shadow-sm dark:bg-[#0D111B]/80 dark:text-[#F8FAFC] dark:border-white/[0.12] dark:hover:border-[#5B8CFF]/50 dark:hover:bg-[#111827] dark:shadow-none backdrop-blur-sm",
  ghost:
    "bg-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.05] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-white/[0.05] border border-transparent",
};

const sizeStyles = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-sm gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  external,
  download,
  magnetic = false,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#080B12] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const element = href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      className={classes}
    >
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );

  if (magnetic) {
    return <MagneticButton>{element}</MagneticButton>;
  }

  return element;
}
