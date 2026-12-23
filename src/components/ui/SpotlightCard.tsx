"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  radius?: number;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(91, 140, 255, 0.12)",
  radius = 420,
}: SpotlightCardProps) {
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
      className={cn("relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(${radius}px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 62%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
