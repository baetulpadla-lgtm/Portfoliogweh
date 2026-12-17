"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isAudioEnabled, setAudioEnabled, playClickSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

export function SoundToggle({ className }: { className?: string }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(isAudioEnabled());
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setAudioEnabled(next);
    if (next) {
      playClickSound();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={enabled ? "Tactile Audio: Enabled" : "Tactile Audio: Muted"}
      className={cn(
        "relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white transition-all font-mono text-xs font-bold backdrop-blur-md",
        className
      )}
    >
      {enabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#1ED760]" />
          <span className="hidden sm:inline text-white">AUDIO ON</span>
          <span className="flex items-center gap-0.5 h-2.5 ml-0.5">
            <span className="w-0.5 h-full bg-[#1ED760] animate-pulse" />
            <span className="w-0.5 h-2/3 bg-[#1ED760] animate-pulse delay-75" />
            <span className="w-0.5 h-4/5 bg-[#1ED760] animate-pulse delay-150" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
          <span className="hidden sm:inline text-zinc-400">MUTED</span>
        </>
      )}
    </button>
  );
}
