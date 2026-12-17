"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { playPopSound, playPaperSound, playTapeSound } from "@/lib/sound";
import { Pin, Send, Trash2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";

interface StickyNote {
  id: string;
  author: string;
  message: string;
  color: "yellow" | "cyan" | "pink" | "green";
  date: string;
  rotation: number;
}

const DEFAULT_NOTES: StickyNote[] = [
  {
    id: "1",
    author: "Alex Rivers (Staff Designer)",
    message:
      "The Wrapped card & tactile physics micro-interactions are legendary! Super sharp attention to detail.",
    color: "yellow",
    date: "Feb 2026",
    rotation: -2,
  },
  {
    id: "2",
    author: "Sarah Lin (VP Engineering)",
    message:
      "Mention's 60fps canvas sync and CRDT architecture is textbook excellence. Incredible craft!",
    color: "cyan",
    date: "Jan 2026",
    rotation: 2,
  },
  {
    id: "3",
    author: "Devin K. (Creative Director)",
    message:
      "Baetul solves the hardest bridge problem in tech: authentic design aesthetics + high-performance code.",
    color: "pink",
    date: "Dec 2025",
    rotation: -1.5,
  },
];

export function StickyBoardSection() {
  const [notes, setNotes] = useState<StickyNote[]>(DEFAULT_NOTES);
  const [authorInput, setAuthorInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [selectedColor, setSelectedColor] = useState<
    "yellow" | "cyan" | "pink" | "green"
  >("yellow");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("baetul_sticky_notes");
      if (saved) {
        setNotes(JSON.parse(saved));
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    playTapeSound();

    const newNote: StickyNote = {
      id: Date.now().toString(),
      author: authorInput.trim() || "Anonymous Listener",
      message: messageInput.trim(),
      color: selectedColor,
      date: "Just now",
      rotation: (Math.random() - 0.5) * 4,
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    try {
      localStorage.setItem("baetul_sticky_notes", JSON.stringify(updated));
    } catch {
      // Ignore
    }

    setMessageInput("");
    setAuthorInput("");

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#1ED760", "#F6C86E", "#5C5CE6", "#FF4D9D"],
    });
  };

  const handleDeleteNote = (id: string) => {
    playPopSound();
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    try {
      localStorage.setItem("baetul_sticky_notes", JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const colorGradients = {
    yellow: "linear-gradient(145deg, #F6C86E 0%, #D97706 100%)",
    cyan: "linear-gradient(145deg, #67E8F9 0%, #5C5CE6 100%)",
    pink: "linear-gradient(145deg, #FF4D9D 0%, #7C3AED 100%)",
    green: "linear-gradient(145deg, #1ED760 0%, #059669 100%)",
  };

  const colorDots = {
    yellow: "bg-[#F6C86E]",
    cyan: "bg-[#67E8F9]",
    pink: "bg-[#FF4D9D]",
    green: "bg-[#1ED760]",
  };

  return (
    <section
      id="sticky-board"
      className="relative py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Section Header */}
      <div className="mb-7">
        <p className="font-extended font-extrabold text-xs uppercase tracking-[0.16em] text-[#B4B6FF]">
          FAN CLUB &amp; NOTES
        </p>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
          Shoutout Board
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Leave a note or feedback. Cards are draggable.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Drop a Shoutout */}
        <div className="lg:col-span-4 rounded-2xl border border-white/12 bg-[#14141C]/95 p-6 space-y-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3.5">
            <Pin className="w-4 h-4 text-[#1ED760]" />
            <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
              DROP A SHOUTOUT
            </h3>
          </div>

          <form onSubmit={handleAddNote} className="space-y-4 font-mono text-xs">
            {/* Card Gradient Picker */}
            <div className="space-y-2">
              <label className="block font-extended text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                CARD VIBE
              </label>
              <div className="flex items-center gap-2.5">
                {(["yellow", "cyan", "pink", "green"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      playPopSound();
                      setSelectedColor(c);
                    }}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-transform",
                      colorDots[c],
                      selectedColor === c
                        ? "border-white scale-110 shadow-[0_0_16px_rgba(255,255,255,0.4)]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    )}
                    aria-label={`Select ${c} card gradient`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-extended text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                YOUR NAME / HANDLE
              </label>
              <input
                type="text"
                placeholder="e.g. Alex (Design Lead)"
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                className="w-full p-3 rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-zinc-500 focus:border-[#1ED760] outline-hidden transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-extended text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                MESSAGE *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Write something memorable..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="w-full p-3 rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-zinc-500 focus:border-[#1ED760] outline-hidden resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-full bg-[#1ED760] text-[#0B0B10] font-extended font-extrabold text-xs uppercase tracking-wider hover:bg-[#3be477] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(30,215,96,0.25)]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>PIN SHOUTOUT</span>
            </button>
          </form>
        </div>

        {/* Right Board: Draggable Wrapped Shoutout Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {notes.map((note) => (
            <motion.div
              key={note.id}
              drag
              dragConstraints={{ left: -12, right: 12, top: -12, bottom: 12 }}
              whileHover={{ scale: 1.02, zIndex: 20 }}
              whileDrag={{ scale: 1.05, zIndex: 30 }}
              onDragStart={playPaperSound}
              style={{
                background: colorGradients[note.color],
                rotate: `${note.rotation}deg`,
              }}
              className="relative p-6 rounded-2xl border border-white/25 text-[#0B0B10] shadow-[0_18px_40px_rgba(0,0,0,0.45)] cursor-grab active:cursor-grabbing flex flex-col justify-between min-h-[180px] overflow-hidden"
            >
              <div className="absolute inset-0 wrapped-sparkles opacity-50 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between border-b border-black/15 pb-2.5 mb-3">
                <div className="flex items-center gap-1.5 font-extended text-[10px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{note.date}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteNote(note.id);
                  }}
                  className="p-1 rounded-full hover:bg-black/15 transition-colors"
                  title="Remove shoutout"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="relative z-10 font-body font-semibold text-sm sm:text-base leading-snug mb-4">
                “{note.message}”
              </p>

              <div className="relative z-10 font-display font-black text-xl uppercase tracking-tight">
                — {note.author}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
