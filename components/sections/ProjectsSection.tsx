"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { playClickSound, playPopSound } from "@/lib/sound";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Github,
  Play,
  Star,
  X,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

interface TopProjectCaseStudy {
  id: string;
  name: string;
  repoName: string;
  tagline: string;
  year: string;
  category: string;
  discGradient: string;
  serial: string;
  githubUrl: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  tools: string[];
  features: string[];
  screenshots: string[];
}

const TOP_PROJECTS: TopProjectCaseStudy[] = [
  {
    id: "emakan",
    name: "Emakan",
    repoName: "cateringApp",
    tagline:
      "Order catering online, browse menus, check out, and track order status.",
    year: "2026",
    category: "Web app",
    discGradient:
      "conic-gradient(from 140deg, #1ED760, #9CE09D, #10B981, #F6C86E, #1ED760)",
    serial: "EMK-2026",
    githubUrl: "https://github.com/pdlaa/cateringApp",
    liveUrl:
      "https://cateringemakan-l7vufln8x-pdlaaasmktibazma-gmailcoms-projects.vercel.app/",
    problem:
      "Orders placed over chat make it hard to compare menus and track order status.",
    solution:
      "Emakan brings the menu, validated checkout, sign-in, and real-time order status into one Supabase app.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "shadcn/ui",
      "GSAP + Lenis",
      "Framer Motion",
      "Zod",
    ],
    features: [
      "Menu and package catalog",
      "Validated checkout (Zod)",
      "User authentication (Supabase Auth)",
      "Order status tracking",
      "Smooth scrolling and motion (GSAP + Lenis)",
    ],
    screenshots: [
      "/assets/projects/emakan/1.png",
      "/assets/projects/emakan/2.png",
      "/assets/projects/emakan/3.png",
      "/assets/projects/emakan/4.png",
    ],
  },
  {
    id: "terbangin",
    name: "Terbangin",
    repoName: "terbangin",
    tagline:
      "Flight booking with QR e-tickets and an airline dashboard.",
    year: "2026",
    category: "Flight booking",
    discGradient:
      "conic-gradient(from 200deg, #5C5CE6, #B4B6FF, #67E8F9, #F6C86E, #5C5CE6)",
    serial: "TRB-2026",
    githubUrl: "https://github.com/pdlaa/terbangin",
    problem:
      "Flight search, booking, and e-ticket verification need to work as one flow.",
    solution:
      "Terbangin combines booking, QR e-tickets, authentication, and an airline dashboard with Prisma, MariaDB, and Chart.js.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma ORM",
      "MariaDB",
      "JWT + bcryptjs",
      "Chart.js",
      "QR Code + jsQR",
      "Nodemailer",
      "reCAPTCHA",
      "Zod",
    ],
    features: [
      "Flight search and booking",
      "QR e-ticket generator and scanner",
      "Airline analytics dashboard (Chart.js)",
      "JWT authentication and reCAPTCHA",
      "Email notifications (Nodemailer)",
    ],
    screenshots: [
      "/assets/projects/terbangin/1.png",
      "/assets/projects/terbangin/2.png",
      "/assets/projects/terbangin/3.png",
      "/assets/projects/terbangin/4.png",
      "/assets/projects/terbangin/5.png",
      "/assets/projects/terbangin/6.png",
      "/assets/projects/terbangin/7.png",
      "/assets/projects/terbangin/8.png",
      "/assets/projects/terbangin/9.png",
      "/assets/projects/terbangin/10.png",
    ],
  },
];

// Exclude practice/learning repos so only real, value-bearing projects appear
const EXCLUDED_REPOS = new Set([
  "latihan-github",
  "git-remote",
  "finance-apppp",
  "mini-library",
  "praktik-saas",
]);

const REPO_DESCRIPTIONS: Record<string, string> = {
  Rock_Papper_Scissors:
    "Rock Paper Scissors - A Python game with round logic and automatic scoring.",
  cateringApp:
    "Emakan - A full-stack catering app built with Next.js, Supabase, GSAP, and Zod validation.",
  terbangin:
    "Terbangin - Flight booking and airline management with Prisma, MariaDB, QR scanning, and Chart.js.",
  "Birthday-gift":
    "An interactive birthday gift page with custom CSS animation and personal touches.",
  maskapai:
    "A TypeScript airline management and ticket booking system with structured flight data.",
  "SIoT-dashboard":
    "A smart IoT dashboard for viewing sensor status and real-time telemetry.",
  "Laravel-To-do":
    "A full-stack task manager built with Laravel and Blade, with CRUD features.",
  "Birthday-gift-alma":
    "An interactive birthday gift page with custom CSS animation and personal touches.",
  webln:
    "A Docker-based web deployment setup for consistent local and server environments.",
  "aplikasi-uangan":
    "A personal finance tracker for income, expenses, and account balances.",
  "task-manager-postgres":
    "A JavaScript task manager connected to a PostgreSQL relational database.",
  "mongodb-node-js-rest-api":
    "A Node.js and MongoDB REST API for CRUD operations and endpoint management.",
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 0,
    name: "Rock_Papper_Scissors",
    description: REPO_DESCRIPTIONS["Rock_Papper_Scissors"],
    html_url: "https://github.com/pdlaa/Rock_Papper_Scissors",
    homepage: null,
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-12-16T07:23:15Z",
    fork: false,
  },
  {
    id: 1,
    name: "cateringApp",
    description: REPO_DESCRIPTIONS["cateringApp"],
    html_url: "https://github.com/pdlaa/cateringApp",
    homepage:
      "https://cateringemakan-l7vufln8x-pdlaaasmktibazma-gmailcoms-projects.vercel.app/",
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: "2026-12-16T07:21:19Z",
    fork: false,
  },
  {
    id: 2,
    name: "terbangin",
    description: REPO_DESCRIPTIONS["terbangin"],
    html_url: "https://github.com/pdlaa/terbangin",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: "2026-12-16T04:30:00Z",
    fork: false,
  },
  {
    id: 3,
    name: "maskapai",
    description: REPO_DESCRIPTIONS["maskapai"],
    html_url: "https://github.com/pdlaa/maskapai",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: "2026-06-25T07:22:25Z",
    fork: false,
  },
  {
    id: 4,
    name: "SIoT-dashboard",
    description: REPO_DESCRIPTIONS["SIoT-dashboard"],
    html_url: "https://github.com/pdlaa/SIoT-dashboard",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: "2026-06-19T03:00:20Z",
    fork: false,
  },
  {
    id: 5,
    name: "Laravel-To-do",
    description: REPO_DESCRIPTIONS["Laravel-To-do"],
    html_url: "https://github.com/pdlaa/Laravel-To-do",
    homepage: null,
    language: "Blade",
    stargazers_count: 0,
    updated_at: "2026-06-19T03:03:25Z",
    fork: false,
  },
  {
    id: 6,
    name: "Birthday-gift-alma",
    description: REPO_DESCRIPTIONS["Birthday-gift-alma"],
    html_url: "https://github.com/pdlaa/Birthday-gift-alma",
    homepage: null,
    language: "CSS",
    stargazers_count: 0,
    updated_at: "2026-09-15T02:53:28Z",
    fork: false,
  },
  {
    id: 7,
    name: "webln",
    description: REPO_DESCRIPTIONS["webln"],
    html_url: "https://github.com/pdlaa/webln",
    homepage: null,
    language: "Dockerfile",
    stargazers_count: 0,
    updated_at: "2026-07-19T00:27:08Z",
    fork: false,
  },
  {
    id: 8,
    name: "aplikasi-uangan",
    description: REPO_DESCRIPTIONS["aplikasi-uangan"],
    html_url: "https://github.com/pdlaa/aplikasi-uangan",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-02-12T06:24:43Z",
    fork: false,
  },
  {
    id: 9,
    name: "task-manager-postgres",
    description: REPO_DESCRIPTIONS["task-manager-postgres"],
    html_url: "https://github.com/pdlaa/task-manager-postgres",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-01-20T02:21:57Z",
    fork: false,
  },
  {
    id: 10,
    name: "mongodb-node-js-rest-api",
    description: REPO_DESCRIPTIONS["mongodb-node-js-rest-api"],
    html_url: "https://github.com/pdlaa/mongodb-node-js-rest-api",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-01-15T07:09:34Z",
    fork: false,
  },
];

function getRepoDescription(repo: GitHubRepo) {
  return (
    repo.description ||
    REPO_DESCRIPTIONS[repo.name] ||
    `A project by @pdlaa on GitHub: ${repo.name}.`
  );
}

function formatRepoDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "2026";
  }
}

export function ProjectsSection() {
  // Null means collapsed; clicking a Jewel-Case CD opens its showcase
  const [openShowcaseId, setOpenShowcaseId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const [trackProgress, setTrackProgress] = useState(0.2);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [selectedLang, setSelectedLang] = useState<string>("All");
  const [isLive, setIsLive] = useState(false);

  const activeTop =
    TOP_PROJECTS.find((p) => p.id === openShowcaseId) || null;

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/pdlaa/repos?sort=updated&per_page=20")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepo[] | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const curated = data
          .filter(
            (r) => !r.fork && !EXCLUDED_REPOS.has(r.name.toLowerCase())
          )
          .map((r) =>
            r.name === "cateringApp"
              ? {
                  ...r,
                  homepage:
                    r.homepage ||
                    "https://cateringemakan-l7vufln8x-pdlaaasmktibazma-gmailcoms-projects.vercel.app/",
                }
              : r
          )
          .slice(0, 10);
        if (curated.length > 0) {
          setRepos(curated);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Fallback already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setTrackProgress(1);
      return;
    }
    setTrackProgress(Math.min(1, Math.max(0.15, el.scrollLeft / max)));
  };

  const scrollTrack = (dir: "prev" | "next") => {
    playClickSound();
    const el = trackRef.current;
    if (!el) return;
    const delta = Math.min(460, el.clientWidth * 0.75);
    el.scrollBy({
      left: dir === "next" ? delta : -delta,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const toggleShowcase = (id: string) => {
    playPopSound();
    setOpenShowcaseId((prev) => (prev === id ? null : id));
    setTrackProgress(0.2);
  };

  const languages = ["All", "TypeScript", "Python", "JavaScript", "CSS", "Blade"];

  const filteredRepos =
    selectedLang === "All"
      ? repos
      : repos.filter(
          (r) =>
            (r.language || "Other").toLowerCase() === selectedLang.toLowerCase()
        );

  return (
    <section
      id="projects"
      className="relative py-8 md:py-12 max-w-6xl mx-auto px-4 sm:px-6 space-y-12"
    >
      {/* PART 1: TOP REPOSITORIES — JEWEL-CASE CD & HOT RELEASES GIMMICK */}
      <div className="rounded-3xl border border-white/[0.08] bg-[#0D0D13] p-6 sm:p-8 relative overflow-hidden">
        {/* Subtle Green-Black Scanline Backdrop (Inspired by Hot New Releases Ref) */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(30,215,96,0.16) 0px, rgba(30,215,96,0.16) 2px, transparent 2px, transparent 10px)",
          }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-extended font-extrabold text-[11px] uppercase tracking-[0.2em] text-[#1ED760]">
              SELECTED PROJECTS / CHOOSE A CARD FOR DETAILS
            </p>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mt-0.5">
              Selected projects
            </h2>
          </div>

          <span className="font-mono text-xs text-zinc-400">
            {openShowcaseId
              ? "Project details open"
              : "Choose a project to explore its process and features."}
          </span>
        </div>

        {/* 2 Jewel-Case CD Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOP_PROJECTS.map((proj, idx) => {
            const isOpen = openShowcaseId === proj.id;

            return (
              <motion.div
                key={proj.id}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`${proj.name}: ${isOpen ? "close" : "view"} project details`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleShowcase(proj.id);
                  }
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                onClick={() => toggleShowcase(proj.id)}
                className={cn(
                  "showcase-card group relative rounded-2xl border p-5 cursor-pointer transition-all overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1ED760]",
                  isOpen
                    ? "showcase-card-accent border-white/50 shadow-[0_20px_50px_rgba(92,92,230,0.26)]"
                    : "border-white/10 hover:border-violet-300/40"
                )}
              >
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  {/* Translucent Jewel-Case CD Frame (Inspired by SIDEFX CD Ref) */}
                  <div className="showcase-card-accent relative w-36 h-36 sm:w-40 sm:h-40 rounded-2xl border p-2.5 shrink-0 flex items-center justify-center">
                    {/* Corner Case Screws/Hinges */}
                    <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />

                    {/* Spinning CD Disc */}
                    <motion.div
                      animate={isOpen && !reduceMotion ? { rotate: 360 } : { rotate: 0 }}
                      transition={
                        isOpen && !reduceMotion
                          ? { repeat: Infinity, duration: 10, ease: "linear" }
                          : { duration: 0.5 }
                      }
                      className="w-full h-full rounded-full relative overflow-hidden border border-white/30 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500"
                      style={{ background: proj.discGradient }}
                    >
                      <img
                        src={proj.screenshots[0]}
                        alt={proj.name}
                        className="w-full h-full object-cover opacity-55 mix-blend-luminosity"
                      />
                      {/* Center Spindle Hole */}
                      <div className="absolute w-9 h-9 rounded-full bg-[#0D0D13] border-2 border-white/60 shadow-inner flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-white/20" />
                      </div>
                    </motion.div>

                    {/* Vertical Barcode / Serial */}
                    <span className="absolute right-2 bottom-2 px-1.5 py-0.5 rounded bg-black/70 font-mono text-[8px] font-bold text-white/90">
                      {proj.serial}
                    </span>
                  </div>

                  {/* Release Info + Hot New Releases Controls (Play, ..., Heart) */}
                  <div className="flex-1 min-w-0 text-center sm:text-left space-y-2.5">
                    <div className="flex items-center justify-center sm:justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#B4B6FF]">
                        PROJECT 0{idx + 1} / {proj.category}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {proj.screenshots.length} images
                      </span>
                    </div>

                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-none">
                      {proj.name}
                    </h3>

                    <p className="font-body text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {proj.tagline}
                    </p>

                    {/* Spotify Play / More / Heart Row */}
                    <div className="pt-2 flex items-center justify-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "w-9 h-9 rounded-full flex items-center justify-center transition-colors",
                            isOpen
                              ? "bg-[#1ED760] text-[#0B0B10]"
                              : "bg-white text-[#0B0B10] group-hover:bg-[#1ED760]"
                          )}
                        >
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                        <span className="text-xs font-bold text-white">
                          {isOpen ? "Close details" : "View details"}
                        </span>
                      </div>

                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* EXPANDABLE CASE STUDY SHOWCASE (Opens when a CD card is clicked) */}
        <AnimatePresence mode="wait">
          {activeTop && (
            <motion.div
              key={activeTop.id}
              initial={{ opacity: 0, height: 0, y: 12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden mt-6"
            >
              <div className="showcase-card rounded-2xl border overflow-hidden">
                {/* Showcase Toolbar */}
                <div className="flex items-center justify-between px-5 sm:px-7 pt-5 pb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#1ED760]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                      PROJECT DETAILS // {activeTop.name.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollTrack("prev")}
                      aria-label="Previous panel"
                      className="p-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTrack("next")}
                      aria-label="Next panel"
                      className="p-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenShowcaseId(null)}
                      aria-label="Close project details"
                      className="p-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-zinc-300 hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Case Study Track */}
                <div
                  ref={trackRef}
                  onScroll={handleTrackScroll}
                  className="flex gap-5 overflow-x-auto px-5 sm:px-7 py-5 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {/* Panel 1: Overview & Links */}
                  <article className="showcase-card snap-start shrink-0 w-[82vw] sm:w-[400px] rounded-2xl border p-6 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <span className="font-extended text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4B6FF]">
                        {activeTop.category} / {activeTop.year}
                      </span>
                      <h4 className="font-display font-black text-4xl text-white tracking-tight leading-none">
                        {activeTop.name}
                      </h4>
                      <p className="font-body text-sm text-zinc-300 leading-relaxed">
                        {activeTop.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {activeTop.liveUrl && (
                        <a
                          href={activeTop.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playClickSound()}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1ED760] text-[#0B0B10] hover:bg-[#3be477] text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          <span>Live demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={activeTop.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playClickSound()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0B0B10] text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </article>

                  {/* Panel 2: Background */}
                  <article className="showcase-card snap-start shrink-0 w-[80vw] sm:w-[350px] rounded-2xl border p-6 flex flex-col justify-between gap-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-zinc-500">01</span>
                      <h4 className="font-display font-black text-3xl text-white tracking-tight">
                        Background
                      </h4>
                    </div>
                    <p className="font-body text-sm text-zinc-300 leading-relaxed">
                      {activeTop.problem}
                    </p>
                  </article>

                  {/* Panel 3: Solution */}
                  <article className="showcase-card snap-start shrink-0 w-[80vw] sm:w-[350px] rounded-2xl border p-6 flex flex-col justify-between gap-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-zinc-500">02</span>
                      <h4 className="font-display font-black text-3xl text-white tracking-tight">
                        Solution
                      </h4>
                    </div>
                    <p className="font-body text-sm text-zinc-300 leading-relaxed">
                      {activeTop.solution}
                    </p>
                  </article>

                  {/* Panel 4: Tools and features */}
                  <article className="showcase-card-accent snap-start shrink-0 w-[82vw] sm:w-[390px] rounded-2xl border p-6 text-white flex flex-col justify-between gap-5 relative overflow-hidden">
                    <div className="absolute inset-0 wrapped-sparkles opacity-50 pointer-events-none" />
                    <div className="relative z-10 space-y-2.5">
                      <span className="font-extended text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/75">
                        FEATURES AND TOOLS
                      </span>
                      <h4 className="font-display font-black text-3xl text-white tracking-tight leading-none">
                        Key features
                      </h4>
                      <ul className="space-y-1.5 pt-1 text-xs font-bold text-white">
                        {activeTop.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B10]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-1.5 pt-3 border-t border-[#0B0B10]/20">
                      {activeTop.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[#0B0B10]/35 bg-white/35 px-2.5 py-1 font-mono text-[10px] font-bold text-[#0B0B10]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </article>

                  {/* Panel 5+: Documentation Screenshots */}
                  {activeTop.screenshots.map((shot, idx) => (
                    <button
                      key={shot}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setLightboxImg({
                          src: shot,
                          title: `${activeTop.name} - Screenshot ${idx + 1}`,
                        });
                      }}
                      className="showcase-card snap-start shrink-0 w-[82vw] sm:w-[420px] rounded-2xl border p-3.5 flex flex-col justify-between text-left group cursor-pointer transition-colors hover:border-violet-300/40"
                    >
                      <div className="flex items-center justify-between px-1 pb-2">
                        <span className="font-mono text-[10px] text-zinc-400 uppercase">
                          SCREENSHOT // 0{idx + 1}
                        </span>
                        <ZoomIn className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                      </div>
                      <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#09090D]">
                        <img
                          src={shot}
                          alt={`${activeTop.name} screenshot ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="px-5 sm:px-7 pb-4 pt-1 flex items-center justify-between gap-4">
                  <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#1ED760] origin-left"
                      animate={{ scaleX: trackProgress }}
                      transition={{ type: "spring", stiffness: 180, damping: 26 }}
                    />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 shrink-0">
                    Swipe to explore project details
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* PART 2: CURATED GITHUB REPOSITORIES TRACKLIST */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => {
                  playClickSound();
                  setSelectedLang(lang);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors",
                  selectedLang === lang
                    ? "bg-white text-[#121212]"
                    : "bg-white/[0.07] text-zinc-300 hover:bg-white/[0.12] hover:text-white"
                )}
              >
                {lang}
              </button>
            ))}
          </div>

          <a
            href="https://github.com/pdlaa?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                isLive ? "bg-[#1ED760]" : "bg-zinc-500"
              )}
            />
            <span>More projects on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Tracklist Header */}
        <div className="grid grid-cols-12 items-center px-4 py-2.5 border-b border-white/10 text-xs font-medium text-zinc-400 select-none">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-7 sm:col-span-6">Project &amp; description</div>
          <div className="hidden sm:block sm:col-span-3">Language</div>
          <div className="col-span-4 sm:col-span-2 flex items-center justify-end gap-1.5 pr-1">
            <span className="hidden sm:inline">Updated</span>
            <Clock aria-hidden="true" className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Tracklist Rows */}
        <div className="divide-y divide-white/[0.04] mt-1">
          {filteredRepos.map((repo, index) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="group grid grid-cols-12 items-center px-4 py-3.5 rounded-md hover:bg-white/[0.08] transition-colors"
            >
              <div className="col-span-1 flex items-center justify-center text-sm text-zinc-400 tabular-nums">
                <span className="group-hover:hidden">{index + 1}</span>
                <Play className="w-3.5 h-3.5 text-white fill-current hidden group-hover:block" />
              </div>

              <div className="col-span-7 sm:col-span-6 pr-4 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm sm:text-[15px] text-white group-hover:text-[#1ED760] transition-colors truncate">
                    {repo.name}
                  </span>
                  {repo.homepage && (
                    <span
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(
                          repo.homepage!,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }}
                      title="Open live demo"
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#1ED760]/15 text-[#1ED760] text-[10px] font-bold hover:bg-[#1ED760]/25"
                    >
                      LIVE <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 line-clamp-2 sm:line-clamp-1 mt-0.5 leading-relaxed">
                  {getRepoDescription(repo)}
                </p>
              </div>

              <div className="hidden sm:flex sm:col-span-3 items-center gap-3 text-xs text-zinc-400">
                <span>{repo.language || "Code"}</span>
                {repo.stargazers_count > 0 && (
                  <span className="inline-flex items-center gap-1 text-zinc-400">
                    <Star className="w-3 h-3 text-[#F6C86E]" />
                    {repo.stargazers_count}
                  </span>
                )}
              </div>

              <div className="col-span-4 sm:col-span-2 flex items-center justify-end gap-2.5 text-xs text-zinc-400 tabular-nums pr-1">
                <span>{formatRepoDate(repo.updated_at)}</span>
                <Github className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox for Documentation Screenshots */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="showcase-card relative max-w-5xl w-full rounded-3xl border overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-black"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#09090D] flex items-center justify-center max-h-[78vh] overflow-hidden p-2">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="p-4 border-t border-white/10">
              <h4 className="font-display font-bold text-xl text-white">
                {lightboxImg.title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
