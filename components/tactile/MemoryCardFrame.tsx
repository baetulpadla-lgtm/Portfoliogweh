"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { playSwitchSound, playClickSound } from "@/lib/sound";
import { Lock, Unlock, Sparkles, Terminal, Code2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

interface MemoryCardFrameProps {
  className?: string;
  name?: string;
  role?: string;
  status?: string;
  capacity?: string;
}

export function MemoryCardFrame({
  className,
  name = "BAETUL FADLA",
  role = "CREATIVE TECHNOLOGIST",
  status = "ONLINE / JAKARTA (UTC+7)",
  capacity = "256 GB",
}: MemoryCardFrameProps) {
  const [isLocked, setIsLocked] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleLock = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSwitchSound();
    setIsLocked((prev) => !prev);
  };

  const handleCardClick = () => {
    playClickSound();
    setIsFlipped((prev) => !prev);
  };

  return (
    <motion.div
      className={cn("relative group cursor-pointer select-none perspective-1000", className)}
      whileHover={{ y: -6, rotateZ: 0.5 }}
      transition={{ type: "spring", stiffness: 350, damping: 20 }}
      onClick={handleCardClick}
    >
      {/* Tape on top right */}
      <div
        className="absolute -top-3 -right-3 z-30 px-3 py-0.5 bg-[#FEF08A]/90 text-stone-900 border border-amber-400 font-mono text-[10px] font-bold uppercase shadow-sm rotate-6"
        style={{
          clipPath: "polygon(0% 10%, 6% 0%, 94% 0%, 100% 10%, 100% 90%, 94% 100%, 6% 100%, 0% 90%)",
        }}
      >
        <span>SDXC UHS-II</span>
      </div>

      {/* Main Memory Card Body */}
      <div
        className={cn(
          "relative w-72 sm:w-80 p-4 rounded-xl border-2 border-charcoal bg-[#1c1d21] text-white shadow-tactile-xl transition-all duration-300",
          "before:content-[''] before:absolute before:top-0 before:right-0 before:w-8 before:h-8 before:bg-transparent"
        )}
        style={{
          clipPath: "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
        }}
      >
        {/* Top Gold Connector Pins (SD Card Backing Simulation) */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
          <div className="flex items-center gap-1">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-2 sm:w-2.5 h-4 rounded-xs bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 border border-amber-600 shadow-xs"
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-zinc-400">
            <Cpu className="w-3 h-3 text-accent-yellow" />
            <span>300 MB/s</span>
          </div>
        </div>

        {/* Lock Switch Toggle on Left Edge */}
        <div className="absolute -left-2.5 top-16 z-20 flex flex-col items-center">
          <button
            type="button"
            onClick={toggleLock}
            title={isLocked ? "Memory Locked (Read Only)" : "Memory Unlocked (Write Ready)"}
            className={cn(
              "w-4 h-9 rounded-sm border border-charcoal flex flex-col items-center justify-between p-0.5 shadow-sm transition-colors",
              isLocked ? "bg-amber-500" : "bg-zinc-300"
            )}
          >
            <div
              className={cn(
                "w-3 h-3 rounded-xs bg-charcoal shadow-xs transition-transform duration-200",
                isLocked ? "translate-y-4" : "translate-y-0"
              )}
            />
          </button>
          <span className="text-[8px] font-mono font-bold text-zinc-400 uppercase rotate-90 mt-3 origin-center">
            {isLocked ? "LOCK" : "UNLK"}
          </span>
        </div>

        {/* Card Front Content */}
        {!isFlipped ? (
          <div>
            {/* Card Brand Header */}
            <div className="flex items-center justify-between px-1 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 bg-red-600 text-white font-mono text-[9px] font-black tracking-wider uppercase rounded-xs">
                  EXTREME PRO
                </span>
                <span className="font-mono text-[9px] text-zinc-400 font-bold">V90 4K/8K</span>
              </div>
              <span className="font-mono text-base font-black text-accent-yellow tracking-tighter">
                {capacity}
              </span>
            </div>

            {/* Photo / Avatar Canvas Window */}
            <div className="relative w-full aspect-4/3 rounded-lg overflow-hidden border-2 border-zinc-700 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-3 flex flex-col justify-between group-hover:border-accent-yellow transition-colors">
              {/* Grid lines inside photo frame */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] bg-[size:16px_16px]" />

              {/* Viewport Crosshairs */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-yellow/80" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-yellow/80" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-yellow/80" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-yellow/80" />

              {/* Avatar Center Artwork */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <div className="relative w-20 h-20 rounded-full border-2 border-accent-yellow bg-zinc-900 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <span className="text-3xl font-display font-black text-white">BF</span>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent-mint border-2 border-zinc-900 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-zinc-900" />
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <h3 className="font-display text-base font-bold text-white tracking-wide">{name}</h3>
                  <p className="font-mono text-[10px] text-accent-yellow tracking-wider uppercase font-semibold">
                    {role}
                  </p>
                </div>
              </div>

              {/* Bottom metadata tags */}
              <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-zinc-400 border-t border-zinc-800/80 pt-1.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {status}
                </span>
                <span>RAW 14-BIT</span>
              </div>
            </div>

            {/* Bottom Label Stripe */}
            <div className="mt-3 pt-2 border-t border-zinc-800 flex items-center justify-between">
              <div className="font-mono text-[9px] text-zinc-400">
                <span className="text-zinc-200 font-bold">XC II</span> • U3 • A2 • CLASS 10
              </div>
              <div className="flex items-center gap-1 text-[9px] font-mono text-zinc-400">
                {isLocked ? (
                  <span className="flex items-center gap-0.5 text-amber-400">
                    <Lock className="w-2.5 h-2.5" /> PROTECTED
                  </span>
                ) : (
                  <span className="flex items-center gap-0.5 text-emerald-400">
                    <Unlock className="w-2.5 h-2.5" /> WRITE READY
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Card Backside Specs / Technical Telemetry */
          <div className="py-2 text-left space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="font-mono text-xs font-bold text-accent-yellow">CHIP SPECIFICATIONS</span>
              <span className="font-mono text-[10px] text-zinc-400">REV 2025.4</span>
            </div>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">ENGINE:</span>
                <span>Next.js 15 / React 19</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">SPECIALTY:</span>
                <span>Tactile UI & Shaders</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">SPEED:</span>
                <span>120 FPS Physics</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">STATUS:</span>
                <span className="text-accent-mint font-bold">AVAILABLE</span>
              </div>
            </div>

            <div className="p-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300 space-y-1">
              <div className="flex items-center gap-1.5 text-accent-yellow">
                <Terminal className="w-3 h-3" />
                <span className="font-bold">SYSTEM CHECKSUM:</span>
              </div>
              <p className="text-zinc-400 text-[9px] break-all">
                SHA256: 7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
              </p>
            </div>

            <p className="text-center text-[9px] font-mono text-zinc-500 italic">
              Click to flip card back
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
