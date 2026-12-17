"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AudioLines } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface WrappedCardProps {
  variant?: "mesh" | "dark";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  ticketYear?: string;
  ticketRank?: string;
  ticketSerial?: string;
  initials?: string;
  imageSrc?: string;
  compact?: boolean;
  showWrapperChrome?: boolean;
  className?: string;
}

export function WrappedCard({
  variant = "mesh",
  eyebrow = "My Top Developer",
  title = "Baetul Fadla",
  subtitle = "Creative Technologist",
  stat1Label = "TOP BUILDER %",
  stat1Value = "0.5%",
  stat2Label = "PUBLIC REPOS",
  stat2Value = "36",
  ticketYear = "WRAPPED 2026",
  ticketRank = "1ST PROJECT",
  ticketSerial = "703",
  initials = "BF",
  imageSrc,
  compact = false,
  showWrapperChrome = true,
  className,
}: WrappedCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: -y * 8, y: x * 8 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const isDark = variant === "dark";

  return (
    <div className={cn("flex flex-col items-center select-none", className)}>
      {showWrapperChrome && eyebrow && (
        <p className="font-extended font-extrabold text-sm sm:text-base tracking-wide text-[#B4B6FF] mb-4">
          {eyebrow}
        </p>
      )}

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => playClickSound()}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className={cn(
          "relative w-full overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-white/20 cursor-pointer",
          compact
            ? "rounded-tl-[64px] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl"
            : "max-w-[350px] rounded-tl-[88px] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl",
          isDark ? "bg-[#111118]" : "wrapped-mesh-hero"
        )}
      >
        {/* Sparkle & Grain Overlays */}
        <div className="absolute inset-0 wrapped-sparkles pointer-events-none opacity-75" />
        <div className="absolute inset-0 wrapped-grain pointer-events-none" />

        {/* Right-Hand Vertical Ticket Strip */}
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 border-l border-white/15 flex flex-col items-center justify-between py-4 z-20",
            compact ? "w-10" : "w-12",
            isDark
              ? "text-[#0B0B10]"
              : "bg-white/15 backdrop-blur-[2px] text-[#0B0B10]"
          )}
          style={
            isDark
              ? {
                  background:
                    "linear-gradient(180deg, #6C63FF 0%, #9FA8DA 50%, #F6C86E 100%)",
                }
              : undefined
          }
        >
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-[#0B0B10] text-white flex items-center justify-center">
              <AudioLines className="w-3 h-3 text-[#1ED760]" />
            </div>
            <span
              className={cn(
                "font-display font-black tracking-tight uppercase whitespace-nowrap",
                compact ? "text-xs" : "text-sm"
              )}
              style={{ writingMode: "vertical-rl" }}
            >
              {ticketYear}
            </span>
          </div>

          <span
            className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase text-[#0B0B10]/80 whitespace-nowrap"
            style={{ writingMode: "vertical-rl" }}
          >
            {ticketRank}
          </span>

          <span
            className="font-mono text-[10px] font-extrabold text-[#0B0B10]/90"
            style={{ writingMode: "vertical-rl" }}
          >
            {ticketSerial}
          </span>
        </div>

        {/* Left Main Content Area */}
        <div
          className={cn(
            "relative z-10 flex flex-col",
            compact ? "pr-12 pl-5 pt-5 pb-5" : "pr-14 pl-6 pt-6 pb-7"
          )}
        >
          {/* Circular Portrait / Emblem Frame */}
          <div
            className={cn(
              "rounded-full border-2 border-white/75 bg-[#120F1D] shadow-2xl overflow-hidden relative flex items-center justify-center",
              compact ? "w-32 h-32 mb-4" : "w-48 h-48 sm:w-52 sm:h-52 mb-6"
            )}
          >
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0 opacity-85"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #3A2C6B 0%, #140F22 65%, #09080E 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col items-center text-center px-2">
                  <span
                    className={cn(
                      "font-display font-black tracking-tight text-white leading-none",
                      compact ? "text-4xl" : "text-7xl sm:text-8xl"
                    )}
                  >
                    {initials}
                  </span>
                  {!compact && (
                    <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1ED760] text-[#0B0B10] font-mono text-[10px] font-extrabold uppercase tracking-widest">
                      @PDLAA
                    </span>
                  )}
                </div>
              </>
            )}
            <div className="absolute inset-0 wrapped-sparkles opacity-60 pointer-events-none" />
          </div>

          {/* Title & Description */}
          <div className="space-y-1 mb-3">
            <h3
              className={cn(
                "font-display font-black text-white tracking-tight leading-[0.95] drop-shadow-sm truncate",
                compact ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl"
              )}
            >
              {title}
            </h3>
            {subtitle && (
              <p
                className={cn(
                  "font-body text-white/80 leading-snug",
                  compact ? "text-xs line-clamp-2 min-h-[2rem]" : "text-xs font-mono uppercase tracking-wider"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* Crisp Hairline Divider */}
          <div className="w-full h-px bg-white/40 mb-3" />

          {/* Bottom Tabular Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="block font-extended font-bold text-[9px] tracking-wider uppercase text-white/80">
                {stat1Label}
              </span>
              <span
                className={cn(
                  "block font-display font-black text-white leading-none mt-1 tabular-nums",
                  compact ? "text-xl" : "text-3xl sm:text-4xl"
                )}
              >
                {stat1Value}
              </span>
            </div>
            <div>
              <span className="block font-extended font-bold text-[9px] tracking-wider uppercase text-white/80">
                {stat2Label}
              </span>
              <span
                className={cn(
                  "block font-display font-black text-white leading-none mt-1 tabular-nums",
                  compact ? "text-xl" : "text-3xl sm:text-4xl"
                )}
              >
                {stat2Value}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {showWrapperChrome && (
        <div className="mt-4 flex items-center gap-2 font-extended font-bold text-[11px] tracking-[0.18em] text-[#B4B6FF]/80 uppercase">
          <span className="w-2 h-2 rounded-full bg-[#1ED760]" />
          <span>GITHUB.COM/PDLAA</span>
        </div>
      )}
    </div>
  );
}
