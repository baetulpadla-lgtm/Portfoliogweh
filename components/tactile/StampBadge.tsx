"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StampBadgeProps {
  text: string;
  subtext?: string;
  variant?: "red" | "green" | "black" | "blue" | "amber";
  rotation?: number;
  className?: string;
  shape?: "rect" | "circle" | "badge";
}

export function StampBadge({
  text,
  subtext,
  variant = "red",
  rotation = -4,
  className,
  shape = "rect",
}: StampBadgeProps) {
  const variantStyles = {
    red: "text-red-700 border-red-700 bg-red-500/10 dark:text-red-400 dark:border-red-400",
    green: "text-emerald-700 border-emerald-700 bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-400",
    black: "text-charcoal border-charcoal bg-charcoal/5 dark:text-canvas dark:border-canvas dark:bg-canvas/10",
    blue: "text-blue-700 border-blue-700 bg-blue-500/10 dark:text-blue-400 dark:border-blue-400",
    amber: "text-amber-800 border-amber-800 bg-amber-500/10 dark:text-amber-400 dark:border-amber-400",
  };

  if (shape === "circle") {
    return (
      <div
        className={cn(
          "inline-flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 border-dashed font-mono uppercase tracking-widest text-center select-none shadow-xs transition-transform hover:scale-105",
          variantStyles[variant],
          className
        )}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <span className="text-[10px] font-black leading-tight">{text}</span>
        {subtext && <span className="text-[8px] font-bold opacity-80 mt-0.5">{subtext}</span>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center justify-center px-3 py-1 border-2 border-dashed rounded-xs font-mono font-black uppercase tracking-widest select-none shadow-xs transition-transform hover:scale-105",
        variantStyles[variant],
        className
      )}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <span className="text-xs">{text}</span>
      {subtext && <span className="text-[9px] font-bold opacity-80">{subtext}</span>}
    </div>
  );
}
