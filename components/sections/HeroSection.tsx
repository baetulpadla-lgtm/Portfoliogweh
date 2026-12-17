"use client";

import React, { useState } from "react";
import { WrappedCard } from "@/components/wrapped/WrappedCard";
import { playClickSound, playPopSound } from "@/lib/sound";
import {
  Play,
  ArrowUpRight,
  X,
} from "lucide-react";

export function HeroSection() {
  const [showWrappedModal, setShowWrappedModal] = useState(false);

  const scrollTo = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  return (
    <section className="relative pt-10 pb-8 md:pt-14 md:pb-10 overflow-hidden">
      {/* Spotify Album-Backdrop Gradient Wash */}
      <div
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(84, 72, 168, 0.38) 0%, rgba(28, 25, 42, 0.55) 55%, rgba(11, 11, 16, 0) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Spotify Album Header Layout */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-7">
          {/* Square Album Cover (Personal Photo) */}
          <div className="w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-md overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.65)] bg-[#181818] shrink-0 relative group">
            <img
              src="/assets/profile/avatar.jpeg"
              alt="Baetul Fadla"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Right Title & Metadata (Matching Spotify Album Header) */}
          <div className="space-y-2 sm:space-y-3 min-w-0">
            <span className="block text-xs sm:text-sm font-medium text-white/90">
              PORTFOLIO / 2026
            </span>

            <h1 className="font-body font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white leading-[0.98]">
              Baetul Fadla
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed pt-0.5">
              I'm an 18-year-old Network and Systems Administration student at
              SMK TI BAZMA. I'm interested in digital technology, UI/UX design,
              interactive app prototypes, animation, and 3D game development.
            </p>

            {/* Creator and location */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-zinc-300 pt-1">
              <img
                src="/assets/profile/avatar.jpeg"
                alt=""
                className="w-5 h-5 rounded-full object-cover object-center"
              />
              <a
                href="https://github.com/pdlaa"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white hover:underline"
              >
                pdlaa
              </a>
              <span className="text-zinc-400">•</span>
              <span className="text-zinc-300">Jakarta, Indonesia</span>
            </div>
          </div>
        </div>

        {/* Spotify Action Bar */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Primary action */}
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              aria-label="View selected projects"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#1ED760] px-5 text-sm font-bold text-[#121212] shadow-lg transition-all hover:bg-[#3be477] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>View projects</span>
            </button>

            {/* Mini Wrapped Card Thumbnail (Opens 2026 Wrapped Card Modal) */}
            <button
              type="button"
              onClick={() => {
                playPopSound();
                setShowWrappedModal(true);
              }}
              title="Open the 2026 Wrapped card"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-3 text-xs font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ED760]"
            >
              <span aria-hidden="true" className="h-6 w-6 rounded-md wrapped-mesh-hero shadow-inner" />
              <span>Wrapped card</span>
            </button>

            {/* Contact shortcut */}
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Optional 2026 Wrapped Card Modal */}
      {showWrappedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setShowWrappedModal(false)}
        >
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowWrappedModal(false)}
              className="absolute -top-3 -right-3 z-30 p-2 rounded-full bg-[#282828] text-white hover:bg-[#3E3E3E] shadow-lg"
              aria-label="Close Wrapped card"
            >
              <X className="w-4 h-4" />
            </button>
            <WrappedCard
              eyebrow="Selected Work / 2026"
              title="Baetul Fadla"
              subtitle="@pdlaa"
              stat1Label="UI/UX AWARD"
              stat1Value="3rd"
              stat2Label="FOCUS"
              stat2Value="Design + Web"
              ticketYear="PORTFOLIO 2026"
              ticketRank="DESIGN + WEB"
              ticketSerial="BF-26"
              initials="BF"
              imageSrc="/assets/profile/avatar.jpeg"
            />
          </div>
        </div>
      )}
    </section>
  );
}
