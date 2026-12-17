"use client";

import React from "react";
import { playClickSound } from "@/lib/sound";
import {
  AudioLines,
  Briefcase,
  FolderGit2,
  Github,
  Heart,
  Library,
  Mail,
  Palette,
  Plus,
} from "lucide-react";

export function SpotifySidebar() {
  const scrollTo = (id: string) => {
    playClickSound();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const quickItems = [
    { id: "projects", label: "Proyek", icon: FolderGit2, bg: "bg-[#1ED760]/15 text-[#1ED760]" },
    { id: "creative", label: "Karya visual", icon: Palette, bg: "bg-[#FF4D9D]/15 text-[#FF4D9D]" },
    { id: "experience", label: "Pengalaman", icon: Briefcase, bg: "bg-white/10 text-zinc-200" },
    { id: "contact", label: "Kontak", icon: Mail, bg: "bg-white/10 text-white" },
  ];

  return (
    <aside
      aria-label="Quick Navigation Rail"
      className="hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-40 flex-col items-center py-3 px-2 bg-[#08080C] border-r border-white/[0.07] justify-between select-none"
    >
      {/* Top Spotify-style Brand + Library */}
      <div className="flex flex-col items-center gap-3 w-full">
        <button
          type="button"
          onClick={() => scrollTo("top")}
          title="Back to top"
          className="w-10 h-10 rounded-full bg-white text-[#0B0B10] flex items-center justify-center hover:scale-105 transition-transform shadow-md"
        >
          <AudioLines className="w-5 h-5" />
        </button>

        <div className="w-full rounded-xl bg-[#121218] border border-white/[0.06] py-3 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            title="Projects Library"
            className="p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <Library className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            title="Start a project"
            className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>

          {/* Liked / Top Wrapped Gradient Tile */}
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            title="Top Projects 2026"
            className="w-11 h-11 rounded-lg flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform"
            style={{
              background:
                "linear-gradient(135deg, #4F46E5 0%, #818CF8 55%, #A7F3D0 100%)",
            }}
          >
            <Heart className="w-5 h-5 fill-current" />
          </button>

          <div className="w-6 h-px bg-white/10 my-0.5" />

          {/* Section Quick-Jump Pills */}
          {quickItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              title={item.label}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${item.bg}`}
            >
              <item.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom GitHub Avatar Link */}
      <a
        href="https://github.com/pdlaa"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playClickSound()}
        title="github.com/pdlaa"
        className="w-11 h-11 rounded-lg overflow-hidden border border-white/15 hover:border-[#1ED760] transition-colors relative group"
      >
        <img
          src="/assets/profile/avatar.jpeg"
          alt="Baetul Fadla"
          className="w-full h-full object-cover object-center"
        />
        <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
          <Github className="w-4 h-4 text-white" />
        </span>
      </a>
    </aside>
  );
}
