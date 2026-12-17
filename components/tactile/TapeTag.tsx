"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TapeTagProps {
  children: ReactNode;
  variant?: "yellow" | "cyan" | "pink" | "green" | "cream";
  tilt?: "left" | "right" | "straight" | "random";
  className?: string;
  size?: "sm" | "md" | "lg";
  pinned?: boolean;
}

export function TapeTag({
  children,
  variant = "yellow",
  tilt = "straight",
  className,
  size = "md",
  pinned = false,
}: TapeTagProps) {
  const variantStyles = {
    yellow: "bg-[#FEF08A]/90 text-amber-950 border-[#EAB308]/40",
    cyan: "bg-[#BAE6FD]/90 text-sky-950 border-[#38BDF8]/40",
    pink: "bg-[#FBCFE8]/90 text-pink-950 border-[#F472B6]/40",
    green: "bg-[#BBF7D0]/90 text-emerald-950 border-[#4ADE80]/40",
    cream: "bg-[#F5F5F0]/95 text-stone-900 border-stone-300",
  };

  const tiltStyles = {
    left: "-rotate-2",
    right: "rotate-2",
    straight: "rotate-0",
    random: "-rotate-1",
  };

  const sizeStyles = {
    sm: "text-[10px] py-0.5 px-2.5 tracking-wider",
    md: "text-xs py-1 px-3.5 tracking-wide",
    lg: "text-sm py-1.5 px-4 tracking-normal",
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center font-mono font-bold uppercase transition-transform select-none backdrop-blur-xs border shadow-[1px_1px_2px_rgba(0,0,0,0.1)]",
        variantStyles[variant],
        tiltStyles[tilt],
        sizeStyles[size],
        className
      )}
      style={{
        clipPath: "polygon(0% 4%, 4% 0%, 96% 0%, 100% 4%, 100% 96%, 96% 100%, 4% 100%, 0% 96%)",
      }}
    >
      {pinned && (
        <span className="absolute -top-1 left-2 w-2 h-2 rounded-full bg-red-600 border border-red-900 shadow-xs ring-1 ring-white/60" />
      )}
      {/* Tape texture subtle lines */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_3px)]" />
      <span className="relative z-10">{children}</span>
    </div>
  );
}
