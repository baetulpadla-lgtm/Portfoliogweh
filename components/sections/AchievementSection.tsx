"use client";

import React from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/experience";
import { Award, BadgeCheck, Trophy } from "lucide-react";

export function AchievementSection() {
  return (
    <section
      id="achievements"
      className="relative py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Section Header */}
      <div className="mb-8">
        <p className="font-extended font-extrabold text-[11px] uppercase tracking-[0.2em] text-[#F6C86E]">
          MILESTONES &amp; RECOGNITION
        </p>
        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mt-0.5">
          Achievements &amp; Certifications
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Penghargaan kompetisi nasional dan sertifikasi resmi yang pernah diraih.
        </p>
      </div>

      {/* Achievement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACHIEVEMENTS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group relative rounded-3xl border border-white/[0.09] bg-[#111118] p-6 sm:p-7 overflow-hidden hover:border-white/25 transition-all shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Subtle top gradient bar */}
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent}`}
            />

            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.accent} text-[#0B0B10] flex items-center justify-center shadow-lg shrink-0`}
                >
                  {item.category === "Competition" ? (
                    <Trophy className="w-5 h-5" />
                  ) : (
                    <BadgeCheck className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-[#F6C86E]">
                    {item.rank} • {item.year}
                  </span>
                  <p className="font-extended text-xs font-bold text-zinc-300">
                    {item.issuer}
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] font-mono text-[10px] text-zinc-400 uppercase">
                {item.category}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                {item.event}
              </h3>
              <p className="font-body text-xs font-semibold text-[#B4B6FF] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>{item.title}</span>
              </p>
              <p className="font-body text-sm text-zinc-400 leading-relaxed pt-1">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
