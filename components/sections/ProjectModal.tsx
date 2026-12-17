"use client";

import React, { useEffect } from "react";
import { Project } from "@/data/projects";
import { playClickSound } from "@/lib/sound";
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Activity } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 rounded-3xl border border-white/15 bg-[#14141C] text-white p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)] animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 wrapped-mesh-hero" />

        {/* Top Header Bar & Close Button */}
        <div className="flex items-start justify-between border-b border-white/10 pb-5 mb-6 pt-1">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-[#1ED760] text-[#0B0B10] font-extended text-[10px] font-extrabold uppercase tracking-wider">
                {project.category}
              </span>
              <span className="font-mono text-xs text-zinc-400 font-bold">
                RELEASE // {project.year}
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
              {project.title}
            </h2>
            <p className="font-body text-xs sm:text-sm text-zinc-400">
              {project.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="p-2 rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Key Metrics Row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((metric, i) => (
            <div
              key={i}
              className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.04] text-center"
            >
              <span className="block text-xl sm:text-2xl font-black font-display text-[#1ED760] tabular-nums">
                {metric.value}
              </span>
              <span className="text-[10px] font-extended text-zinc-400 font-bold uppercase tracking-wider">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Deep Dive Content Sections */}
        <div className="space-y-5 text-sm text-zinc-300 font-body">
          {/* Overview */}
          <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <h3 className="font-extended text-[11px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#B4B6FF]" />
              <span>PROJECT OVERVIEW</span>
            </h3>
            <p className="leading-relaxed text-zinc-300">{project.summary}</p>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#F6C86E]/25 bg-[#F6C86E]/10 space-y-1.5">
              <h4 className="font-extended text-[10px] font-extrabold uppercase tracking-wider text-[#F6C86E]">
                THE CHALLENGE
              </h4>
              <p className="text-xs leading-relaxed text-zinc-200">{project.challenge}</p>
            </div>
            <div className="p-4 rounded-2xl border border-[#1ED760]/25 bg-[#1ED760]/10 space-y-1.5">
              <h4 className="font-extended text-[10px] font-extrabold uppercase tracking-wider text-[#1ED760]">
                THE SOLUTION
              </h4>
              <p className="text-xs leading-relaxed text-zinc-200">{project.solution}</p>
            </div>
          </div>

          {/* Key Feature Breakdown */}
          <div className="space-y-2.5">
            <h3 className="font-extended text-[11px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#FF4D9D]" />
              <span>CORE ARCHITECTURAL FEATURES</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.keyFeatures.map((feature, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.04] space-y-1"
                >
                  <h5 className="font-display text-base font-bold text-white">
                    {feature.title}
                  </h5>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Outcomes & Impact */}
          <div className="space-y-2">
            <h3 className="font-extended text-[11px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#1ED760]" />
              <span>MEASURABLE OUTCOMES</span>
            </h3>
            <ul className="space-y-1.5 font-body text-xs text-zinc-300">
              {project.outcomes.map((outcome, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1ED760] shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Chips */}
          <div className="space-y-2 pt-3 border-t border-white/10">
            <span className="font-extended text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              TECHNOLOGY BLUEPRINT
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.05] text-zinc-200 font-mono text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1ED760] text-[#0B0B10] font-extended text-[11px] font-extrabold uppercase tracking-wider hover:bg-[#3be477] transition-all"
              >
                <span>LAUNCH LIVE DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white font-extended text-[11px] font-bold uppercase tracking-wider transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>VIEW SOURCE</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 font-mono text-xs font-bold uppercase transition-colors"
          >
            DISMISS [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
