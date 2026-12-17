"use client";

import React, { useState } from "react";
import { SoundToggle } from "@/components/tactile/SoundToggle";
import { playClickSound } from "@/lib/sound";
import { Github, Menu, X, AudioLines } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Projects", href: "#projects" },
    { label: "Work", href: "#creative" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href: string) => {
    playClickSound();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#121212]/90 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            playClickSound();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-full bg-[#1ED760] text-[#121212] flex items-center justify-center group-hover:scale-105 transition-transform">
            <AudioLines className="w-4 h-4" />
          </div>
          <span className="font-body font-bold text-sm tracking-tight text-white">
            pdlaa
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-semibold text-zinc-400">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <SoundToggle />

          <a
            href="https://github.com/pdlaa"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#121212] hover:bg-zinc-200 transition-colors text-xs font-bold"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Main navigation" className="md:hidden border-t border-white/[0.08] bg-[#181818] px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08]"
            >
              {link.label}
            </button>
          ))}
          <a
            href="https://github.com/pdlaa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-[#1ED760]"
          >
            <Github className="w-4 h-4" />
            <span>github.com/pdlaa</span>
          </a>
        </nav>
      )}
    </header>
  );
}
