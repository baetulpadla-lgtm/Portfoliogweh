"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CutoutTextProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "span" | "div";
  accentText?: string;
  accentColor?: string;
  badge?: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "hero";
}

export function CutoutText({
  children,
  as: Component = "h2",
  accentText,
  accentColor = "bg-accent-yellow",
  badge,
  className,
  size = "lg",
}: CutoutTextProps) {
  const sizeStyles = {
    sm: "text-lg sm:text-xl font-bold tracking-tight",
    md: "text-2xl sm:text-3xl font-extrabold tracking-tight",
    lg: "text-3xl sm:text-4xl md:text-5xl font-black tracking-tight",
    xl: "text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter",
    hero: "text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter",
  };

  return (
    <div className="relative inline-flex flex-col items-start gap-1">
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-xs text-[11px] font-mono font-bold uppercase tracking-wider bg-charcoal text-canvas border border-charcoal shadow-tactile-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow animate-pulse" />
          {badge}
        </span>
      )}
      <Component
        className={cn(
          "font-display text-charcoal dark:text-canvas uppercase relative inline-block transition-transform",
          sizeStyles[size],
          className
        )}
      >
        <span className="relative z-10">{children}</span>
        {accentText && (
          <span className="relative inline-block ml-2 px-2 py-0.5 -rotate-1">
            <span
              className={cn(
                "absolute inset-0 -skew-x-6 border-2 border-charcoal shadow-tactile-sm z-0",
                accentColor
              )}
            />
            <span className="relative z-10 text-charcoal">{accentText}</span>
          </span>
        )}
      </Component>
    </div>
  );
}
