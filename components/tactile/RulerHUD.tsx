"use client";

import React, { useState, useEffect } from "react";
import { Crosshair, Move, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface RulerHUDProps {
  gridMode: "graph" | "blueprint" | "dark" | "dot";
  setGridMode: (mode: "graph" | "blueprint" | "dark" | "dot") => void;
}

export function RulerHUD({ gridMode, setGridMode }: RulerHUDProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [fps, setFps] = useState(120);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const measureFps = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measureFps);
    };

    animId = requestAnimationFrame(measureFps);

    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 flex items-center gap-2 pointer-events-auto">
      {/* Grid Mode Switcher */}
      <div className="flex items-center p-1 rounded-lg border-2 border-charcoal bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md shadow-tactile text-xs font-mono font-bold">
        <button
          type="button"
          onClick={() => setGridMode("graph")}
          title="Graph Paper Mode"
          className={cn(
            "px-2 py-1 rounded transition-colors",
            gridMode === "graph" ? "bg-amber-200 text-charcoal shadow-xs" : "text-zinc-500 hover:text-charcoal dark:hover:text-white"
          )}
        >
          GRID
        </button>
        <button
          type="button"
          onClick={() => setGridMode("blueprint")}
          title="Blueprint Cyan Mode"
          className={cn(
            "px-2 py-1 rounded transition-colors",
            gridMode === "blueprint" ? "bg-blue-600 text-white shadow-xs" : "text-zinc-500 hover:text-charcoal dark:hover:text-white"
          )}
        >
          BLUEPRINT
        </button>
        <button
          type="button"
          onClick={() => setGridMode("dark")}
          title="Dark Draft Mode"
          className={cn(
            "px-2 py-1 rounded transition-colors",
            gridMode === "dark" ? "bg-zinc-800 text-white shadow-xs" : "text-zinc-500 hover:text-charcoal dark:hover:text-white"
          )}
        >
          DARK
        </button>
        <button
          type="button"
          onClick={() => setGridMode("dot")}
          title="Dot Matrix Mode"
          className={cn(
            "px-2 py-1 rounded transition-colors",
            gridMode === "dot" ? "bg-emerald-200 text-emerald-950 shadow-xs" : "text-zinc-500 hover:text-charcoal dark:hover:text-white"
          )}
        >
          DOTS
        </button>
      </div>

      {/* Coordinate & Telemetry Pill */}
      <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-lg border-2 border-charcoal bg-charcoal text-white shadow-tactile font-mono text-[11px]">
        <div className="flex items-center gap-1 text-accent-yellow">
          <Crosshair className="w-3 h-3" />
          <span>
            X:{String(coords.x).padStart(4, "0")} Y:{String(coords.y).padStart(4, "0")}
          </span>
        </div>
        <span className="w-1 h-1 rounded-full bg-zinc-600" />
        <div className="flex items-center gap-1 text-accent-mint">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{fps} FPS</span>
        </div>
      </div>
    </div>
  );
}
