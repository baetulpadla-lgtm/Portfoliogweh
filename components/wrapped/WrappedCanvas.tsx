"use client";

import React, { useState } from "react";
import { ReactNode, useEffect } from "react";
import { cn } from "@/lib/utils";
import { SpotifySidebar } from "./SpotifySidebar";

interface WrappedCanvasProps {
  children: ReactNode;
  className?: string;
}

export function WrappedCanvas({ children, className }: WrappedCanvasProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const segments = 5;

  return (
    <div
      className={cn(
        "min-h-screen w-full relative bg-[#0B0B10] text-white font-body selection:bg-[#1ED760] selection:text-[#0B0B10]",
        className
      )}
    >
      {/* Ambient Spotify Wrapped Radial Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute -top-[18%] -left-[8%] w-[55vw] h-[55vw] rounded-full blur-[140px] opacity-25"
          style={{
            background:
              "radial-gradient(circle, #5C5CE6 0%, rgba(92, 92, 230, 0) 70%)",
          }}
        />
        <div
          className="absolute top-[38%] -right-[14%] w-[50vw] h-[50vw] rounded-full blur-[150px] opacity-15"
          style={{
            background:
              "radial-gradient(circle, #F6C86E 0%, rgba(246, 200, 110, 0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-[18%] left-[22%] w-[48vw] h-[48vw] rounded-full blur-[140px] opacity-12"
          style={{
            background:
              "radial-gradient(circle, #1ED760 0%, rgba(30, 215, 96, 0) 70%)",
          }}
        />
        <div className="absolute inset-0 wrapped-grain opacity-90" />
      </div>

      {/* Left Spotify Sidebar Rail (Desktop) */}
      <SpotifySidebar />

      {/* Top Spotify Stories Segmented Progress Bar */}
      <div className="fixed top-0 left-0 md:left-[72px] right-0 z-50 px-3 pt-1.5 pointer-events-none">
        <div className="max-w-6xl mx-auto grid grid-cols-5 gap-1.5">
          {Array.from({ length: segments }).map((_, idx) => {
            const segStart = idx / segments;
            const segEnd = (idx + 1) / segments;
            const segFill = Math.min(
              1,
              Math.max(0, (scrollProgress - segStart) / (segEnd - segStart))
            );
            return (
              <div
                key={idx}
                className="h-[3px] rounded-full bg-white/15 overflow-hidden"
              >
                <div
                  className="h-full bg-white rounded-full transition-[width] duration-75"
                  style={{ width: `${segFill * 100}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area offset for Left Rail on Desktop */}
      <div className="relative z-10 md:pl-[72px]">{children}</div>
    </div>
  );
}
