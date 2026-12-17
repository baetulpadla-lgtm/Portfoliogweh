"use client";

import React, { useState, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RulerHUD } from "./RulerHUD";

interface GridCanvasProps {
  children: ReactNode;
  className?: string;
}

export function GridCanvas({ children, className }: GridCanvasProps) {
  const [gridMode, setGridMode] = useState<"graph" | "blueprint" | "dark" | "dot">("graph");

  const modeBackgrounds = {
    graph: "bg-[#F8F8F6] text-[#121212]",
    blueprint: "bg-[#0A1424] text-[#F1F5F9]",
    dark: "bg-[#111113] text-[#F3F4F6]",
    dot: "bg-[#FAF9F5] text-[#121212]",
  };

  const modePatterns = {
    graph: "bg-[linear-gradient(to_right,#E2E2DF_1px,transparent_1px),linear-gradient(to_bottom,#E2E2DF_1px,transparent_1px)] bg-[size:24px_24px]",
    blueprint: "bg-[linear-gradient(to_right,#1E3A5F_1px,transparent_1px),linear-gradient(to_bottom,#1E3A5F_1px,transparent_1px)] bg-[size:24px_24px]",
    dark: "bg-[linear-gradient(to_right,#222226_1px,transparent_1px),linear-gradient(to_bottom,#222226_1px,transparent_1px)] bg-[size:24px_24px]",
    dot: "bg-[radial-gradient(#CBD5E1_1.2px,transparent_1.2px)] bg-[size:20px_20px]",
  };

  return (
    <div
      className={cn(
        "min-h-screen w-full relative transition-colors duration-300 font-body selection:bg-accent-yellow selection:text-charcoal",
        modeBackgrounds[gridMode],
        gridMode === "dark" || gridMode === "blueprint" ? "dark" : "",
        className
      )}
    >
      {/* Seamless Grid Pattern Layer */}
      <div
        className={cn(
          "fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 opacity-90",
          modePatterns[gridMode]
        )}
      />

      {/* Top Desk Ruler (Metric mm markings) */}
      <div className="sticky top-0 z-30 w-full h-3 bg-white/70 dark:bg-zinc-900/70 border-b border-charcoal/20 dark:border-zinc-700 backdrop-blur-xs flex items-end justify-between px-2 overflow-hidden pointer-events-none select-none">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "w-px bg-charcoal/40 dark:bg-zinc-500",
              i % 10 === 0 ? "h-3 bg-charcoal dark:bg-zinc-200" : i % 5 === 0 ? "h-2" : "h-1"
            )}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10">{children}</div>

      {/* Floating HUD Controller */}
      <RulerHUD gridMode={gridMode} setGridMode={setGridMode} />
    </div>
  );
}
