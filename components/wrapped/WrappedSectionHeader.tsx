"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface WrappedSectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  accentGradient?: string;
  className?: string;
}

export function WrappedSectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
  accentGradient = "from-[#F6C86E] via-[#B4B6FF] to-[#1ED760]",
  className,
}: WrappedSectionHeaderProps) {
  return (
    <div className={cn("space-y-2.5", className)}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1ED760]" />
        <span className="font-extended font-bold text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#B4B6FF]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.92] text-white">
        {title}{" "}
        {accentWord && (
          <span
            className={cn(
              "bg-gradient-to-r bg-clip-text text-transparent",
              accentGradient
            )}
          >
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p className="font-body text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
