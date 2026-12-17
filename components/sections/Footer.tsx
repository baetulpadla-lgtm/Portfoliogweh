"use client";

import React from "react";
import { playClickSound } from "@/lib/sound";
import { ArrowUp, AudioLines } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#0B0B10]/90 py-10 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1ED760] text-[#0B0B10] flex items-center justify-center">
            <AudioLines className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-body font-bold text-sm text-white tracking-tight">
                Baetul Fadla (@pdlaa)
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                © 2026
              </span>
            </div>
            <p className="font-mono text-[11px] text-zinc-400">
              UI/UX / Web / Visual Design
            </p>
          </div>
        </div>

        {/* Right Scroll to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white font-extended text-[10px] font-bold uppercase tracking-wider transition-all"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#1ED760]" />
        </button>
      </div>
    </footer>
  );
}
