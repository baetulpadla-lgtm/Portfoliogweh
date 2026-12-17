"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MILESTONES } from "@/data/experience";
import { ArrowUpRight, MapPin } from "lucide-react";

const MENTION_STATS = [
  { value: "04", label: "Clients" },
  { value: "09", label: "Team members" },
  { value: "02", label: "National events" },
  { value: "1,000+", label: "Digital designs" },
];

const MENTION_WORK = [
  {
    client: "BAZMA PERTAMINA",
    title: "Social feeds & Reels",
    description: "Feed posts and Reels designed around the brand identity and content strategy.",
    image: "/assets/mention/social-content.png",
    alt: "A selection of social media designs from the MENTION portfolio",
  },
  {
    client: "SMK TI BAZMA",
    title: "SPMB campaign",
    description: "Student-admission visuals and promotional content for the school.",
    image: "/assets/mention/admissions-campaign.png",
    alt: "Student admissions campaign artwork for SMK TI BAZMA",
  },
  {
    client: "HIMPANA",
    title: "National event production",
    description: "Event coordination, photography, video, live operation, and visual design.",
    image: "/assets/mention/himpana-event.jpg",
    alt: "The MENTION team supporting a HIMPANA national event",
  },
];

export function ExperienceSection() {
  const reduceMotion = useReducedMotion();
  const mention = MILESTONES[0];
  const previousRoles = MILESTONES.slice(1);
  const rise = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 };
  const show = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20"
    >
      <motion.div
        initial={rise}
        whileInView={show}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: reduceMotion ? 0.18 : 0.42, ease: [0.23, 1, 0.32, 1] }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="font-extended text-xs font-extrabold uppercase tracking-[0.18em] text-[#B8F58A]">
            FIELD NOTES / SCHOOL MEDIA
          </p>
          <h2 className="mt-1 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
            The team behind MENTION
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D7D4EF]/75">
          SMK TI BAZMA / BOGOR
        </span>
      </motion.div>

      <motion.article
        layout
        initial={rise}
        whileInView={show}
        viewport={{ once: true, amount: 0.16 }}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        transition={{ duration: reduceMotion ? 0.18 : 0.42, ease: [0.23, 1, 0.32, 1] }}
        className="mention-feature relative isolate overflow-hidden rounded-[28px] border border-white/15 p-5 shadow-[0_28px_80px_rgba(23,20,67,0.36)] sm:p-8 lg:p-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-16 -z-10 select-none font-display text-[17rem] font-black leading-none text-white/[0.035] sm:-right-2 sm:-top-28 sm:text-[24rem]">
          M
        </div>
        <div className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#111329]/55 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2EEFF]">
                <span className="h-2 w-2 rounded-full bg-[#B8F58A] shadow-[0_0_12px_rgba(184,245,138,0.7)]" />
                {mention.role} / {mention.period}
              </div>
              <h3 className="mt-5 font-display text-[clamp(4rem,12vw,8rem)] font-black uppercase leading-[0.88] tracking-[-0.075em] text-[#FFF8EB]">
                MENTION
              </h3>
              <p className="mt-4 font-extended text-sm font-bold uppercase tracking-[0.1em] text-[#C5C0FF] sm:text-base">
                All eyes on your brand.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F2EEFF]/85 sm:text-base">
                Started by design-minded students at SMK TI BAZMA, MENTION grew from running school channels into client campaigns and national-event production. As team lead, I guide our nine-member crew across social content, corporate event branding, company profiles, and multimedia.
              </p>
            </div>

            <div className="mention-promise rounded-2xl border border-white/15 bg-[#111329]/55 p-5 backdrop-blur-sm sm:p-6">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#B8F58A]">From first post to final frame</span>
              <p className="mt-3 text-base font-semibold leading-relaxed text-white sm:text-lg">
                MENTION brings social content, event identity, photography, video, and live operations under one direction—keeping the campaign and event coverage visually connected.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#D7D4EF]/75">
                <MapPin aria-hidden="true" className="h-4 w-4 text-[#B8F58A]" />
                <span>{mention.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3" aria-label="MENTION at a glance">
            {MENTION_STATS.map((stat) => (
              <div key={stat.label} className="mention-stat rounded-2xl border border-white/15 bg-[#111329]/50 px-3 py-4 sm:px-4 sm:py-5">
                <span className="font-display text-3xl font-extrabold tracking-tight text-[#FFF8EB] sm:text-4xl">{stat.value}</span>
                <span className="mt-1 block font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#E4E1F2]/85 sm:text-[11px]">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#B8F58A]">Selected projects</span>
                <h4 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">MENTION in practice</h4>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#E4E1F2]/75">BAZMA PERTAMINA · SMK TI BAZMA · HIMPANA</span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {MENTION_WORK.map((work, index) => (
                <motion.article
                  key={work.title}
                  initial={rise}
                  whileInView={show}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: reduceMotion ? 0.18 : 0.42, delay: reduceMotion ? 0 : index * 0.07, ease: [0.23, 1, 0.32, 1] }}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  className="mention-work overflow-hidden rounded-2xl border border-white/15 bg-[#111329]/65"
                >
                  <div className="mention-work-image aspect-[4/3] overflow-hidden bg-[#17172B]">
                    <img src={work.image} alt={work.alt} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#B8F58A] sm:text-[11px]">{work.client}</span>
                    <h5 className="mt-1 font-display text-xl font-bold tracking-tight text-white">{work.title}</h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D7D4EF]/80 sm:text-sm">{work.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <div className="flex flex-wrap gap-2" aria-label="MENTION clients">
              {["BAZMA Pertamina", "HIMPANA · Himpunan Pensiunan Pertamina", "SMK TI BAZMA", "Universitas Pertamina"].map((client) => (
                <span key={client} className="rounded-full border border-white/15 bg-white/[0.045] px-3 py-1.5 text-[11px] font-semibold text-[#F2EEFF]/90">{client}</span>
              ))}
            </div>
            <a
              href="#creative"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B8F58A] px-4 py-2.5 text-xs font-extrabold text-[#17152B] transition-colors hover:bg-[#D5FFB7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore creative work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.article>

      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
            Earlier roles
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
            2023 &mdash; 2025
          </span>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {previousRoles.map((item, index) => (
            <motion.article
              key={item.role}
              initial={rise}
              whileInView={show}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduceMotion ? 0.18 : 0.36, delay: reduceMotion ? 0 : index * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="grid gap-2 py-5 sm:grid-cols-[140px_1fr_auto] sm:items-center sm:gap-5"
            >
              <span className="font-mono text-xs font-semibold text-[#9CE09D]">
                {item.period}
              </span>
              <div className="min-w-0">
                <h4 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {item.role}
                </h4>
                <p className="mt-0.5 text-xs text-white/55 sm:text-sm">
                  {item.company} / {item.description}
                </p>
              </div>
              <span className="w-fit rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                {item.type}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
