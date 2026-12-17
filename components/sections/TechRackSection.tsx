"use client";

import React, { useState } from "react";
import { TECH_GEAR } from "@/data/experience";
import { playPopSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const RACK_ACCENTS = [
  "linear-gradient(90deg, #F6C86E 0%, #5C5CE6 100%)",
  "linear-gradient(90deg, #1ED760 0%, #0EA5E9 100%)",
  "linear-gradient(90deg, #FF4D9D 0%, #9CE09D 100%)",
];

export function TechRackSection() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const handleTechClick = (name: string) => {
    playPopSound();
    setSelectedTech(selectedTech === name ? null : name);
  };

  return (
    <section
      id="gear"
      className="relative py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Section Header */}
      <div className="mb-7">
        <p className="font-extended font-extrabold text-xs uppercase tracking-[0.16em] text-[#B4B6FF]">
          TOP GENRES &amp; TOOLING
        </p>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
          Tech Stack
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Tools I reach for when building web apps, APIs, and interfaces.
        </p>
      </div>

      {/* 3 Wrapped Genre/Stack Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {TECH_GEAR.map((category, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-white/12 bg-[#14141C]/95 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Top Gradient Accent Bar */}
            <div
              className="h-2 w-full"
              style={{ background: RACK_ACCENTS[idx % RACK_ACCENTS.length] }}
            />

            <div className="p-6 space-y-5 flex-1">
              {/* Category Header */}
              <div className="border-b border-white/10 pb-4">
                <h3 className="font-display font-black text-2xl tracking-tight text-white uppercase">
                  {category.title}
                </h3>
                <p className="font-body text-xs text-zinc-400 mt-1 leading-snug">
                  {category.tagline}
                </p>
              </div>

              {/* Tool Chips List */}
              <div className="space-y-2.5">
                {category.items.map((item, itemIdx) => {
                  const isSelected = selectedTech === item.name;
                  return (
                    <div
                      key={itemIdx}
                      onClick={() => handleTechClick(item.name)}
                      className={cn(
                        "p-3.5 rounded-xl border transition-all cursor-pointer select-none",
                        isSelected
                          ? "bg-[#1ED760] border-[#1ED760] text-[#0B0B10] -translate-y-0.5 shadow-[0_8px_24px_rgba(30,215,96,0.28)]"
                          : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-white"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-lg tracking-tight">
                          {item.name}
                        </span>
                        <span
                          className={cn(
                            "px-2.5 py-0.5 rounded-full font-extended text-[9px] font-extrabold uppercase tracking-wider",
                            isSelected
                              ? "bg-[#0B0B10] text-[#1ED760]"
                              : item.level === "Expert"
                              ? "bg-[#1ED760]/20 text-[#1ED760]"
                              : item.level === "Advanced"
                              ? "bg-[#5C5CE6]/25 text-[#B4B6FF]"
                              : "bg-[#F6C86E]/20 text-[#F6C86E]"
                          )}
                        >
                          {item.level}
                        </span>
                      </div>

                      {item.note && (
                        <p
                          className={cn(
                            "mt-1 font-mono text-[10px]",
                            isSelected ? "text-[#0B0B10]/80 font-semibold" : "text-zinc-400"
                          )}
                        >
                          {item.note}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Category Footer */}
            <div className="px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between font-mono text-[10px] text-zinc-400">
              <span>{category.items.length} INSTRUMENTS</span>
              <span className="text-[#1ED760] font-bold">VERIFIED // 2026</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
