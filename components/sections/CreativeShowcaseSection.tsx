"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { playClickSound, playPopSound } from "@/lib/sound";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Layout,
  Palette,
  ArrowUpRight,
  X,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CreativeTab = "graphic" | "uiux" | "photo" | "multimedia";
type GraphicCategory = "All" | "Publication" | "X-Banner" | "Poster Series";

interface MediaItem {
  id: string;
  title: string;
  category: Exclude<GraphicCategory, "All"> | string;
  year: string;
  src: string;
  desc: string;
  spineColor?: string;
}

const POSTER_NUMBERS = [
  "2",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
];

const SPINE_PALETTES = [
  "from-[#A9A0FF] via-[#5542B1] to-[#202441]",
  "from-[#8D9AF0] via-[#4A429F] to-[#9CE09D]",
  "from-[#B4A0F7] via-[#5142A5] to-[#303D75]",
  "from-[#A6B8F4] via-[#5D4AB8] to-[#353052]",
  "from-[#9CE09D] via-[#5A4EB7] to-[#24294B]",
];

const GRAPHIC_WORKS: MediaItem[] = [
  {
    id: "pub-2026-1",
    title: "Publication 2026 - Ed. I",
    category: "Publication",
    year: "2026",
    src: "/assets/graphic/publication-2026-1.png",
    desc: "2026 publication with a high-contrast editorial layout.",
    spineColor: "from-[#1ED760]/85 to-[#0B4F28]",
  },
  {
    id: "pub-2026-2",
    title: "Publication 2026 - Ed. II",
    category: "Publication",
    year: "2026",
    src: "/assets/graphic/publication-2026-2.png",
    desc: "2026 publication focused on typography and a clean composition.",
    spineColor: "from-[#5C5CE6]/90 to-[#232158]",
  },
  {
    id: "pub-2026-3",
    title: "Publication 2026 - Ed. III",
    category: "Publication",
    year: "2026",
    src: "/assets/graphic/publication-2026-3.png",
    desc: "2026 publication for the school's visual media series.",
    spineColor: "from-[#F6C86E]/90 to-[#785113]",
  },
  {
    id: "dg-k",
    title: "Visual Poster - K",
    category: "Poster Series",
    year: "2026",
    src: "/assets/graphic/dg-k.png",
    desc: "A graphic poster built around bold typography.",
    spineColor: "from-[#FF4D9D]/85 to-[#6E1742]",
  },
  {
    id: "dg-screen-2026",
    title: "Visual Layout 2026",
    category: "Poster Series",
    year: "2026",
    src: "/assets/graphic/dg-screen-2026.png",
    desc: "A 2026 graphic design selection from the visual archive.",
    spineColor: "from-[#67E8F9]/85 to-[#125568]",
  },
  {
    id: "pub-2026",
    title: "Publication 2026",
    category: "Publication",
    year: "2026",
    src: "/assets/graphic/publication-2026.png",
    desc: "The 2026 feature publication, with modern typography and strong contrast.",
    spineColor: "from-[#5C5CE6]/90 to-[#232158]",
  },
  {
    id: "kajianqu",
    title: "KajianQu Visual",
    category: "Publication",
    year: "2026",
    src: "/assets/graphic/kajianqu.png",
    desc: "Publication layouts and visual identity for KajianQu.",
    spineColor: "from-[#1ED760]/85 to-[#0B4F28]",
  },
  {
    id: "lepas-1",
    title: "Lepas Juang Banner I",
    category: "X-Banner",
    year: "2025",
    src: "/assets/graphic/lepas-juang-1.png",
    desc: "A Lepas Juang event banner designed for readability at a distance.",
    spineColor: "from-[#F6C86E]/90 to-[#785113]",
  },
  {
    id: "lepas-2",
    title: "Lepas Juang Banner II",
    category: "X-Banner",
    year: "2025",
    src: "/assets/graphic/lepas-juang-2.png",
    desc: "An alternate X-banner layout with event colors and schedule details.",
    spineColor: "from-[#FF4D9D]/85 to-[#6E1742]",
  },
  {
    id: "lepas-3",
    title: "Lepas Juang Banner III",
    category: "X-Banner",
    year: "2025",
    src: "/assets/graphic/lepas-juang-3.png",
    desc: "The third Lepas Juang banner, for registration and stage areas.",
    spineColor: "from-[#67E8F9]/85 to-[#125568]",
  },
  {
    id: "pub-2025",
    title: "Publication 2025",
    category: "Publication",
    year: "2025",
    src: "/assets/graphic/publication-2025.png",
    desc: "A 2025 visual campaign built on an editorial grid.",
    spineColor: "from-[#A78BFA]/85 to-[#3B1F70]",
  },
  {
    id: "dg-236",
    title: "Editorial Layout #236",
    category: "Publication",
    year: "2025",
    src: "/assets/graphic/dg-236.png",
    desc: "A structured visual layout for digital publishing.",
    spineColor: "from-[#F59E0B]/85 to-[#663509]",
  },
  ...POSTER_NUMBERS.map((num, idx) => ({
    id: `dg-${num}`,
    title: `Visual Series #${num.padStart(2, "0")}`,
    category: "Poster Series" as const,
    year: "2025",
    src: `/assets/graphic/dg-${num}.png`,
    desc: `Graphic design series #${num.padStart(2, "0")}, exploring composition, typography, and visual balance.`,
    spineColor: SPINE_PALETTES[idx % SPINE_PALETTES.length],
  })),
];

const UIUX_WORKS: MediaItem[] = [
  {
    id: "mention-ui-1",
    title: "Mention APPS - Screen 01",
    category: "UI / UX Case Study",
    year: "2026",
    src: "/assets/uiux/screen-1.png",
    desc: "The home screen and design-service booking flow.",
  },
  {
    id: "mention-ui-2",
    title: "Mention APPS - Screen 02",
    category: "UI / UX Case Study",
    year: "2026",
    src: "/assets/uiux/screen-2.png",
    desc: "Designer services, portfolios, and a clear project workflow.",
  },
  {
    id: "mention-ui-3",
    title: "Mention APPS - Screen 03",
    category: "UI / UX Case Study",
    year: "2026",
    src: "/assets/uiux/screen-3.png",
    desc: "Project briefs, milestones, and structured communication.",
  },
  {
    id: "mention-ui-4",
    title: "Mention APPS - Screen 04",
    category: "UI / UX Case Study",
    year: "2026",
    src: "/assets/uiux/screen-4.png",
    desc: "A designer workspace for managing active projects.",
  },
  {
    id: "mention-ui-5",
    title: "Mention APPS - Screen 05",
    category: "UI / UX Case Study",
    year: "2026",
    src: "/assets/uiux/screen-5.png",
    desc: "Designer ratings, client reviews, and project progress tracking.",
  },
];

const PHOTO_WORKS: MediaItem[] = [
  {
    id: "photo-01",
    title: "Event & Documentary Frame 01",
    category: "Photography",
    year: "2026",
    src: "/assets/photo/photo-01.png",
    desc: "A recent selection from the photography archive.",
  },
  {
    id: "photo-02",
    title: "Event & Documentary Frame 02",
    category: "Photography",
    year: "2026",
    src: "/assets/photo/photo-02.png",
    desc: "Composition and candid moments from the photo series.",
  },
  {
    id: "photo-03",
    title: "Event & Documentary Frame 03",
    category: "Photography",
    year: "2026",
    src: "/assets/photo/photo-03.png",
    desc: "Event coverage using natural light.",
  },
  {
    id: "photo-04",
    title: "Candid & Atmosphere 04",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-04.jpg",
    desc: "Field activity and behind-the-scenes team portraits.",
  },
  {
    id: "photo-05",
    title: "Candid & Atmosphere 05",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-05.jpg",
    desc: "Event moments with warm tones.",
  },
  {
    id: "photo-06",
    title: "Candid & Atmosphere 06",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-06.jpg",
    desc: "Wide-angle coverage of school activities.",
  },
  {
    id: "photo-07",
    title: "Candid & Atmosphere 07",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-07.jpg",
    desc: "Expressions and interactions captured in frame.",
  },
  {
    id: "photo-08",
    title: "Candid & Atmosphere 08",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-08.jpg",
    desc: "Stage moments and event lighting.",
  },
  {
    id: "photo-09",
    title: "Candid & Atmosphere 09",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-09.jpg",
    desc: "A portrait with a crisp sense of depth.",
  },
  {
    id: "photo-10",
    title: "Candid & Atmosphere 10",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-10.jpg",
    desc: "Moments from community and school activities.",
  },
  {
    id: "photo-11",
    title: "Candid & Atmosphere 11",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-11.jpg",
    desc: "Perspective and compositional lines.",
  },
  {
    id: "photo-12",
    title: "Candid & Atmosphere 12",
    category: "Photography",
    year: "2025",
    src: "/assets/photo/photo-12.jpg",
    desc: "The closing frame in the documentary photo series.",
  },
];

export function CreativeShowcaseSection() {
  const [activeTab, setActiveTab] = useState<CreativeTab>("graphic");
  const [graphicCategory, setGraphicCategory] = useState<GraphicCategory>("All");
  const [selectedArtwork, setSelectedArtwork] = useState<MediaItem>(GRAPHIC_WORKS[0]);
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);
  const reduceMotion = useReducedMotion();
  const graphicStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: graphicScrollProgress } = useScroll({
    target: graphicStageRef,
    offset: ["start end", "end start"],
  });
  const graphicDiscRotation = useTransform(graphicScrollProgress, [0, 1], [-16, 18]);
  const [uiuxProgress, setUiuxProgress] = useState(0.2);
  const uiuxTrackRef = useRef<HTMLDivElement>(null);

  const handleUiuxScroll = () => {
    const el = uiuxTrackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setUiuxProgress(1);
      return;
    }
    setUiuxProgress(Math.min(1, Math.max(0.15, el.scrollLeft / max)));
  };

  const scrollUiuxTrack = (dir: "prev" | "next") => {
    playClickSound();
    const el = uiuxTrackRef.current;
    if (!el) return;
    const delta = Math.min(460, el.clientWidth * 0.75);
    el.scrollBy({
      left: dir === "next" ? delta : -delta,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const tabs: { id: CreativeTab; label: string; icon: React.ElementType }[] = [
    { id: "graphic", label: "Graphic Design", icon: Palette },
    { id: "uiux", label: "UI / UX", icon: Layout },
    { id: "photo", label: "Photography", icon: Camera },
    { id: "multimedia", label: "Multimedia", icon: Film },
  ];

  const graphicCategories: GraphicCategory[] = [
    "All",
    "Publication",
    "X-Banner",
    "Poster Series",
  ];

  const featuredGraphicWorks = [
    GRAPHIC_WORKS[0],
    GRAPHIC_WORKS[3],
    GRAPHIC_WORKS[4],
    GRAPHIC_WORKS[6],
  ];

  const filteredGraphic =
    graphicCategory === "All"
      ? GRAPHIC_WORKS
      : GRAPHIC_WORKS.filter((item) => item.category === graphicCategory);

  return (
    <section
      id="creative"
      className="relative py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Section Header + Discipline Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-extended font-extrabold text-[11px] uppercase tracking-[0.2em] text-[#B4B6FF]">
            SELECTED WORK / 2025 - 2026
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mt-1">
            Selected work
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5">
            Choose a category to explore the work.
          </p>
        </div>

        {/* Discipline Switcher */}
        <div className="flex flex-wrap gap-1 p-1.5 rounded-full border border-white/10 bg-[#121218]/90 backdrop-blur-md">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => {
                playClickSound();
                setActiveTab(tab.id);
              }}
              aria-pressed={activeTab === tab.id}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className={cn(
                "relative isolate inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                activeTab === tab.id ? "text-[#11121A]" : "text-zinc-400 hover:text-white"
              )}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="creative-tab-indicator"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-full bg-[#9CE09D]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <tab.icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      {/* TAB 1: DESIGN GRAPHIC */}
      {activeTab === "graphic" && (
        <motion.div
          key="graphic"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(5px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: reduceMotion ? 0.16 : 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-10"
        >
          <motion.div
            ref={graphicStageRef}
            initial={reduceMotion ? false : { opacity: 0, y: 32, clipPath: "inset(8% 0 8% 0 round 30px)" }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, clipPath: "inset(0% 0 0% 0 round 30px)" }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="graphic-wrapped-stage relative isolate min-h-[530px] overflow-hidden rounded-[26px] border border-white/20 px-5 py-6 shadow-[0_24px_64px_rgba(14,4,36,0.42)] sm:min-h-[540px] sm:px-8 sm:py-8 lg:min-h-[500px]"
          >
            <div aria-hidden="true" className="graphic-stage-stars" />
            <div className="graphic-stage-heading relative z-10 max-w-[570px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#101329]/20 bg-[#FFF4E9]/90 px-3 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.18em] text-[#16152B] shadow-[3px_3px_0_#16152B] sm:text-[10px]">
                <span className="h-2 w-2 rounded-full bg-[#1ED760]" />
                GRAPHIC DESIGN / FEATURED
              </div>
              <h3 className="mt-4 font-display text-[clamp(2.8rem,7vw,6.2rem)] font-black uppercase leading-[0.86] tracking-[-0.065em] text-[#FFF8EB] [text-shadow:0_3px_24px_rgba(12,10,35,0.3)]">
                Visuals<br /><span className="text-[#B8F58A] [text-shadow:3px_4px_0_#27205B]">on repeat</span>
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="graphic-stage-blue-tag">POSTER / PRINT / EDITORIAL</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2EEFF]/90">{featuredGraphicWorks.length} selected pieces</span>
              </div>
              <p className="mt-3 max-w-sm text-sm font-medium leading-relaxed text-[#F2EEFF]/90 sm:text-base">
                Posters, publications, and editorial design.
              </p>
            </div>

            <div className="graphic-vinyl-orbit" aria-hidden="true">
              <motion.div className="graphic-vinyl" style={reduceMotion ? undefined : { rotate: graphicDiscRotation }}>
                <div className="graphic-vinyl-label">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={selectedArtwork.id}
                      src={selectedArtwork.src}
                      alt=""
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.82, rotate: -16 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 1.12, rotate: 12 }}
                      transition={{ duration: reduceMotion ? 0.12 : 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {featuredGraphicWorks.map((work, index) => (
              <motion.button
                key={`player-${work.id}`}
                type="button"
                onClick={() => {
                  playPopSound();
                  setSelectedArtwork(work);
                }}
                aria-pressed={selectedArtwork.id === work.id}
                aria-label={`View featured work: ${work.title}`}
                className={`graphic-player-card graphic-player-${index + 1}`}
                whileHover={reduceMotion ? undefined : { y: -8, rotate: index % 2 ? -3 : 3, scale: 1.05 }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <span className="graphic-player-screen"><img src={work.src} alt="" loading="lazy" /></span>
                <span className="graphic-player-controls" aria-hidden="true">PREV &middot; PLAY &middot; PAUSE &middot; REPLAY</span>
                <span className="graphic-player-label">{work.title}</span>
              </motion.button>
            ))}

            <div className="graphic-stage-footer" aria-hidden="true">
              <span>BAETUL FADLA / VISUAL ARCHIVE</span>
              <span>POSTER / EDITORIAL / PRINT</span>
            </div>
          </motion.div>

          {/* Category filters and full graphic design gallery */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {graphicCategories.map((cat) => {
                  const count =
                    cat === "All"
                      ? GRAPHIC_WORKS.length
                      : GRAPHIC_WORKS.filter((i) => i.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={graphicCategory === cat}
                      onClick={() => {
                        playClickSound();
                        setGraphicCategory(cat);
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border",
                        graphicCategory === cat
                          ? "bg-[#5C5CE6] text-white border-[#5C5CE6] shadow-[3px_3px_0_#1ED760]"
                          : "bg-[#15162B]/70 text-white/75 border-[#5C5CE6]/35 hover:border-[#9CE09D]/75 hover:text-white"
                      )}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Poster Wall Gallery */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredGraphic.map((item, index) => (
                  <motion.button
                    layout={!reduceMotion}
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setLightboxItem(item);
                    }}
                    initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.94, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94, filter: "blur(4px)" }}
                    transition={{ duration: reduceMotion ? 0.12 : 0.42, delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.21), ease: [0.16, 1, 0.3, 1], layout: { duration: 0.46 } }}
                    whileHover={reduceMotion ? undefined : { y: -6, rotate: index % 2 ? -0.7 : 0.7 }}
                    className="graphic-gallery-card group text-left rounded-2xl border overflow-hidden focus-visible:outline"
                  >
                    <div className="aspect-[4/5] bg-[#0A0A0F] overflow-hidden relative">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-[#FF76C8]">
                            {item.category}
                          </span>
                          <h4 className="font-body font-bold text-xs sm:text-sm text-white truncate mt-0.5">
                            {item.title}
                          </h4>
                        </div>
                        <span className="p-1.5 rounded-full bg-white/10 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: UI / UX — ARTHA-INSPIRED EDITORIAL HORIZONTAL SHOWCASE FOR MENTION APPS */}
      {activeTab === "uiux" && (
        <motion.div
          key="uiux"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(5px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: reduceMotion ? 0.16 : 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="showcase-card rounded-3xl border overflow-hidden relative"
        >
          {/* Top Subtle Controls Bar */}
          <div className="flex items-center justify-between px-6 sm:px-8 pt-6 pb-2">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1ED760]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                UI / UX CASE STUDY / 01
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollUiuxTrack("prev")}
                aria-label="Previous panel"
                className="p-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollUiuxTrack("next")}
                aria-label="Next panel"
                className="p-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Editorial Story Track */}
          <div
            ref={uiuxTrackRef}
            onScroll={handleUiuxScroll}
            className="flex gap-5 overflow-x-auto px-6 sm:px-8 py-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Panel 1: Hero Intro & Metadata (Artha Style) */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="showcase-card snap-start shrink-0 w-[86vw] sm:w-[460px] rounded-2xl border p-7 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <span className="inline-block font-extended text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4B6FF]">
                  UI/UX · MENTION APPS
                </span>
                <h3 className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight leading-[0.9]">
                  Mention APPS
                </h3>
                <p className="font-body text-sm text-zinc-300 leading-relaxed">
                  Mention helps clients find designers and manage briefs,
                  revisions, and project progress in one app.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10 font-mono text-[11px]">
                <div>
                    <span className="block text-zinc-500 uppercase">Role</span>
                  <span className="block text-white font-semibold mt-1">
                    Product &amp; UI/UX
                  </span>
                </div>
                <div>
                    <span className="block text-zinc-500 uppercase">Year</span>
                  <span className="block text-[#1ED760] font-semibold mt-1">
                    2026
                  </span>
                </div>
                <div>
                    <span className="block text-zinc-500 uppercase">Type</span>
                  <span className="block text-white font-semibold mt-1">
                    Mobile App
                  </span>
                </div>
              </div>
            </motion.article>

            {/* Panel 2 & 3: Transparent-BG Mockup Stages with Hover Parallax Lift */}
            {UIUX_WORKS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
              whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                onClick={() => {
                  playClickSound();
                  setLightboxItem(item);
                }}
                className="showcase-card-accent snap-start shrink-0 w-[86vw] sm:w-[430px] rounded-2xl border p-6 flex flex-col justify-between text-left group cursor-pointer transition-colors"
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[11px] text-zinc-400">
                    0{idx + 1} / SCREEN
                  </span>
                  <ZoomIn className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                </div>

                <div className="w-full h-64 sm:h-72 flex items-center justify-center my-4">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="max-h-full w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.8)] group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>

                <div className="border-t border-white/10 pt-3.5">
                  <h4 className="font-display font-black text-2xl text-white tracking-tight">
                    {item.title.replace("Mention APPS - ", "")}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.button>
            ))}

            {/* Panel 4: Problem & Solution Numbered Editorial Cards */}
            <article className="showcase-card snap-start shrink-0 w-[82vw] sm:w-[360px] rounded-2xl border p-7 flex flex-col justify-between gap-6">
              <div className="flex items-baseline gap-3">
                <h4 className="font-display font-black text-3xl text-white tracking-tight">
                    Challenge
                </h4>
              </div>
              <p className="font-body text-sm text-zinc-300 leading-relaxed">
                Clients need a clear way to find and hire designers. Designers
                need organized briefs and clear revision limits.
              </p>
            </article>

            <article className="showcase-card snap-start shrink-0 w-[82vw] sm:w-[360px] rounded-2xl border p-7 flex flex-col justify-between gap-6">
              <div className="flex items-baseline gap-3">
                <h4 className="font-display font-black text-3xl text-white tracking-tight">
                    Approach
                </h4>
              </div>
              <p className="font-body text-sm text-zinc-300 leading-relaxed">
                The concept brings briefs, project milestones, escrow, and a
                designer workspace into one mobile app.
              </p>
            </article>

            {/* Award card */}
            <article className="showcase-card-accent snap-start shrink-0 w-[82vw] sm:w-[360px] rounded-2xl border p-5 text-white flex flex-col justify-between gap-5 relative overflow-hidden">
              <div className="absolute inset-0 wrapped-sparkles opacity-35 pointer-events-none" />
              <div className="relative z-10 flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                  WISE INNOVERA / 2026
                </span>
                <span className="rounded-full border border-white/35 bg-[#17152B]/40 px-2.5 py-1 font-mono text-[10px] font-bold text-white">
                  UI / UX
                </span>
              </div>
              <div className="relative z-10">
                <img
                  src="/assets/uiux/3rd-award-wise-01.jpg"
                  alt="Baetul Fadla and team's poster for 3rd place at the 2026 Innovera National UI/UX Competition"
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-xl border border-white/40 object-cover object-top shadow-[0_14px_30px_rgba(8,7,30,0.4)]"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-black text-white">3rd Place</span>
                  <span className="rounded-full border border-white/35 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold text-white">Mention / UI/UX</span>
                </div>
              </div>
            </article>
          </div>

          {/* Bottom Progress Bar & Scroll Hint (Artha Signature) */}
          <div className="px-6 sm:px-8 pb-5 pt-1 flex items-center justify-between gap-4">
            <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#1ED760] origin-left"
                animate={{ scaleX: uiuxProgress }}
                transition={{ type: "spring", stiffness: 180, damping: 26 }}
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 shrink-0">
              Swipe to explore
            </span>
          </div>
        </motion.div>
      )}

      {/* TAB 3: PHOTOGRAPHY COLLAGE */}
      {activeTab === "photo" && (
        <motion.div
          key="photo"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(5px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: reduceMotion ? 0.16 : 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="showcase-card relative isolate overflow-hidden rounded-3xl border px-4 py-8 text-white sm:px-8 sm:py-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-3 overflow-hidden whitespace-nowrap text-center font-display text-[clamp(5rem,15vw,12rem)] font-black leading-[0.75] tracking-[-0.08em] text-white/[0.07]">
            MOMENTS
          </div>
          <div className="relative z-10 mb-7 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">PHOTO ROLL / 2025-2026</span>
              <h3 className="font-display text-3xl font-black tracking-tight sm:text-4xl">Photo collection</h3>
            </div>
            <span className="font-mono text-xs text-zinc-500">{PHOTO_WORKS.length} photos</span>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-10">
            {PHOTO_WORKS.map((photo, index) => {
              const rotations = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-1", "-rotate-3", "rotate-2"];
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    playPopSound();
                    setLightboxItem(photo);
                  }}
                  aria-label={`Open photo: ${photo.title}`}
                  className={cn(
                    "group relative mx-auto w-full max-w-[260px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8323E]",
                    rotations[index % rotations.length],
                    index % 3 === 1 && "sm:translate-y-8",
                    index % 4 === 2 && "translate-y-3 sm:-translate-y-2"
                  )}
                >
                  <span aria-hidden="true" className="absolute -right-2 top-[42%] z-20 h-5 w-5 rounded-full bg-[#9CE09D] shadow-[0_0_18px_rgba(156,224,157,0.45)] transition-transform duration-200 group-hover:scale-125" />
                  <span className="showcase-card-accent showcase-photo-surface block overflow-hidden rounded-2xl border p-2 shadow-[0_14px_28px_rgba(0,0,0,0.28)] sm:p-2.5">
                    <span className="block aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2 block truncate font-body text-xs font-bold text-white sm:text-sm">{photo.title}</span>
                    <span className="mt-0.5 block truncate font-body text-[10px] text-white/60 sm:text-xs">{photo.desc}</span>
                  </span>
                  <span className="mt-1 block text-center font-body text-[10px] font-semibold text-violet-200">{photo.category} / {photo.year}</span>
                  <span className="absolute bottom-10 right-4 rounded-full bg-white/90 p-2 text-[#111] opacity-0 shadow transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* TAB 4: SCHOOL PROFILE VIDEO */}
      {activeTab === "multimedia" && (
        <motion.section
          key="multimedia"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, clipPath: "inset(5% 1% 5% 1% round 28px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, clipPath: "inset(4% 0 4% 0 round 28px)" }}
          transition={{ duration: reduceMotion ? 0.18 : 0.48, ease: [0.16, 1, 0.3, 1] }}
          aria-labelledby="school-film-title"
          className="relative isolate"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(94,75,202,0.32),transparent_68%)]" />
          <div className="showcase-card overflow-hidden rounded-3xl border p-3 shadow-[0_28px_72px_rgba(4,5,18,0.48)] sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-4 pt-2 sm:px-3 sm:pb-5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8B0FF]">SMK TI BAZMA</p>
                <h3 id="school-film-title" className="mt-1 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">School profile video</h3>
              </div>
              <a
                href="https://youtu.be/zOo0K7Dez9A?si=gNaBZ1887gKhTFxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#B5A8FF]/40 bg-[#17152B]/80 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#9CE09D]/70 hover:bg-[#252044] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9CE09D]"
              >
                <span>Watch on YouTube</span>
                <ArrowUpRight className="h-4 w-4 text-[#9CE09D]" />
              </a>
            </div>

            <div className="showcase-card-accent relative aspect-video overflow-hidden rounded-2xl border p-1 sm:p-1.5">
              <iframe
                src="https://www.youtube-nocookie.com/embed/zOo0K7Dez9A"
                title="SMK TI BAZMA school profile video"
                className="block h-full w-full rounded-xl"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </motion.section>
      )}
      </AnimatePresence>
      {/* Full-Resolution Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="showcase-card relative max-w-4xl w-full rounded-3xl border overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-black"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#09090D] flex items-center justify-center max-h-[72vh] overflow-hidden p-2">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="p-5 border-t border-white/10">
              <span className="font-mono text-[10px] text-[#1ED760] uppercase">
                {lightboxItem.category} • {lightboxItem.year}
              </span>
              <h3 className="font-display font-black text-2xl text-white mt-0.5">
                {lightboxItem.title}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">{lightboxItem.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
