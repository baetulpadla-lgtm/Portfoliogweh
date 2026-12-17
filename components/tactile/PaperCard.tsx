"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { playPaperSound } from "@/lib/sound";

interface PaperCardProps {
  children: ReactNode;
  className?: string;
  tilt?: number;
  tapeColor?: "yellow" | "cyan" | "pink" | "green" | "cream";
  tapePosition?: "top-left" | "top-right" | "both" | "none";
  tapeText?: string;
  onClick?: () => void;
  accentBorder?: string;
  hoverLift?: boolean;
}

export function PaperCard({
  children,
  className,
  tilt = 0,
  tapeColor = "yellow",
  tapePosition = "top-right",
  tapeText,
  onClick,
  accentBorder,
  hoverLift = true,
}: PaperCardProps) {
  const tapeColorStyles = {
    yellow: "bg-[#FEF08A]/90 border-amber-300 text-amber-950",
    cyan: "bg-[#BAE6FD]/90 border-sky-300 text-sky-950",
    pink: "bg-[#FBCFE8]/90 border-pink-300 text-pink-950",
    green: "bg-[#BBF7D0]/90 border-emerald-300 text-emerald-950",
    cream: "bg-[#F5F5F0]/95 border-stone-300 text-stone-900",
  };

  const handleMouseEnter = () => {
    if (hoverLift) {
      playPaperSound();
    }
  };

  return (
    <motion.div
      className={cn("relative group transition-shadow", className)}
      style={{ rotate: `${tilt}deg` }}
      whileHover={
        hoverLift
          ? {
              y: -8,
              rotate: tilt > 0 ? tilt + 0.5 : tilt - 0.5,
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }
          : undefined
      }
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
    >
      {/* Tape on Top Left */}
      {(tapePosition === "top-left" || tapePosition === "both") && (
        <div
          className={cn(
            "absolute -top-3 -left-3 z-20 px-3 py-0.5 border text-[10px] font-mono font-bold uppercase shadow-xs -rotate-6 select-none",
            tapeColorStyles[tapeColor]
          )}
          style={{
            clipPath: "polygon(0% 12%, 6% 0%, 94% 0%, 100% 12%, 100% 88%, 94% 100%, 6% 100%, 0% 88%)",
          }}
        >
          {tapeText || "FIG. 01"}
        </div>
      )}

      {/* Tape on Top Right */}
      {(tapePosition === "top-right" || tapePosition === "both") && (
        <div
          className={cn(
            "absolute -top-3 -right-3 z-20 px-3 py-0.5 border text-[10px] font-mono font-bold uppercase shadow-xs rotate-6 select-none",
            tapeColorStyles[tapeColor]
          )}
          style={{
            clipPath: "polygon(0% 12%, 6% 0%, 94% 0%, 100% 12%, 100% 88%, 94% 100%, 6% 100%, 0% 88%)",
          }}
        >
          {tapeText || "INDEX"}
        </div>
      )}

      {/* Main Card Body */}
      <div
        className={cn(
          "relative rounded-xl border-2 border-charcoal bg-white dark:bg-zinc-900 text-charcoal dark:text-zinc-100 p-5 sm:p-6 shadow-tactile group-hover:shadow-tactile-xl transition-all duration-200",
          accentBorder
        )}
      >
        {/* Subtle grid watermark */}
        <div className="absolute inset-0 rounded-xl opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:16px_16px]" />

        <div className="relative z-10">{children}</div>
      </div>
    </motion.div>
  );
}
