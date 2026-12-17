"use client";

import React, { useState, useEffect, useRef } from "react";
import { WrappedSectionHeader } from "@/components/wrapped/WrappedSectionHeader";
import { EXPERIMENTS, Experiment } from "@/data/experiments";
import { playClickSound, playSwitchSound, playPopSound, playPaperSound } from "@/lib/sound";
import { FlaskConical, Play, RotateCcw, Volume2, Sparkles, Sliders, Activity, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function InteractiveLabSection() {
  const [activeExp, setActiveExp] = useState<string>("physics-sandbox");

  return (
    <section id="lab" className="relative py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <WrappedSectionHeader
          eyebrow="AUDIO & PHYSICS MIXTAPE"
          title="INTERACTIVE"
          accentWord="LAB"
          accentGradient="from-[#FF4D9D] via-[#B4B6FF] to-[#1ED760]"
          description="Live client-side sandboxes testing spring physics, Web Audio oscillator synthesis, shader optics, and mechanical hardware interfaces."
        />

        {/* Experiment Tab Switcher */}
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full border border-white/12 bg-[#14141C]/90 backdrop-blur-md">
          {EXPERIMENTS.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => {
                playClickSound();
                setActiveExp(exp.id);
              }}
              className={cn(
                "px-3.5 py-1.5 rounded-full font-extended text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5",
                activeExp === exp.id
                  ? "bg-[#5C5CE6] text-white shadow-[0_0_18px_rgba(92,92,230,0.45)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>{exp.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Workbench Container */}
      <div className="rounded-3xl border border-white/12 bg-[#14141C]/95 shadow-[0_24px_70px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Lab Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#1A1A26] font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D9D]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F6C86E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1ED760]" />
            <span className="ml-2 font-bold text-white tracking-wider">
              WRAPPED STUDIO // {activeExp.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#1ED760] animate-pulse" />
            <span>ENGINE: ACTIVE (60FPS)</span>
          </div>
        </div>

        {/* Experiment Component Renders */}
        <div className="p-4 sm:p-6">
          {activeExp === "physics-sandbox" && <PhysicsPlayground />}
          {activeExp === "audio-synth" && <AudioSynthPlayground />}
          {activeExp === "crt-matrix" && <CRTMatrixPlayground />}
          {activeExp === "tactile-switchboard" && <SwitchboardPlayground />}
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------
// 1. PHYSICS SANDBOX
// ----------------------------------------------------
function PhysicsPlayground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gravity, setGravity] = useState(true);
  const [particleCount, setParticleCount] = useState(8);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 360);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 360;
    };
    window.addEventListener("resize", handleResize);

    interface Body {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      label: string;
      isDragging?: boolean;
    }

    const colors = ["#FACC15", "#3B82F6", "#A855F7", "#10B981", "#FF5A36", "#06B6D4"];
    const labels = ["NEXT.JS", "REACT 19", "TAILWIND", "SHADERS", "MOTION", "AUDIO", "WASM", "CRDT"];

    const bodies: Body[] = [];
    for (let i = 0; i < particleCount; i++) {
      bodies.push({
        x: 60 + (i % 4) * 110,
        y: 40 + Math.floor(i / 4) * 80,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 2,
        size: 50,
        color: colors[i % colors.length],
        label: labels[i % labels.length],
      });
    }

    let draggedBody: Body | null = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    const onMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.x;
      const my = e.clientY - rect.y;

      for (let i = bodies.length - 1; i >= 0; i--) {
        const b = bodies[i];
        if (mx >= b.x && mx <= b.x + b.size && my >= b.y && my <= b.y + b.size) {
          draggedBody = b;
          dragOffsetX = mx - b.x;
          dragOffsetY = my - b.y;
          b.vx = 0;
          b.vy = 0;
          playPopSound();
          break;
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!draggedBody) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.x;
      const my = e.clientY - rect.y;
      draggedBody.vx = mx - dragOffsetX - draggedBody.x;
      draggedBody.vy = my - dragOffsetY - draggedBody.y;
      draggedBody.x = mx - dragOffsetX;
      draggedBody.y = my - dragOffsetY;
    };

    const onMouseUp = () => {
      if (draggedBody) {
        draggedBody = null;
      }
    };

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Canvas background grid
      ctx.strokeStyle = "rgba(100, 100, 100, 0.12)";
      ctx.lineWidth = 1;
      const gridSize = 24;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and Draw Bodies
      for (const b of bodies) {
        if (b !== draggedBody) {
          if (gravity) {
            b.vy += 0.35; // Gravity
          }
          b.x += b.vx;
          b.y += b.vy;

          b.vx *= 0.985; // Air friction
          b.vy *= 0.985;

          // Wall bounces
          if (b.x <= 0) {
            b.x = 0;
            b.vx = -b.vx * 0.75;
          } else if (b.x + b.size >= width) {
            b.x = width - b.size;
            b.vx = -b.vx * 0.75;
          }

          // Floor / Ceiling bounces
          if (b.y + b.size >= height) {
            b.y = height - b.size;
            b.vy = -b.vy * 0.75;
            if (Math.abs(b.vy) < 0.2) b.vy = 0;
          } else if (b.y <= 0) {
            b.y = 0;
            b.vy = -b.vy * 0.75;
          }
        }

        // Drop shadow
        ctx.fillStyle = "#121212";
        ctx.fillRect(b.x + 4, b.y + 4, b.size, b.size);

        // Body Box
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.size, b.size);
        ctx.strokeStyle = "#121212";
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.size, b.size);

        // Monospace text inside block
        ctx.fillStyle = "#121212";
        ctx.font = "bold 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, b.x + b.size / 2, b.y + b.size / 2);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(animId);
    };
  }, [gravity, particleCount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="font-display font-black text-lg text-charcoal dark:text-white">
            Verlet Interactive Physics Sandbox
          </h3>
          <p className="font-mono text-xs text-zinc-500">
            Grab, drag, and fling tactile blocks with momentum & spring restitution.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSwitchSound();
              setGravity(!gravity);
            }}
            className={cn(
              "px-3 py-1.5 rounded-lg border-2 border-charcoal font-mono text-xs font-bold shadow-tactile-sm transition-all",
              gravity ? "bg-accent-yellow text-charcoal" : "bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200"
            )}
          >
            GRAVITY: {gravity ? "ON (9.8m/s²)" : "ZERO-G"}
          </button>

          <button
            type="button"
            onClick={() => {
              playPopSound();
              setParticleCount((prev) => (prev >= 14 ? 6 : prev + 2));
            }}
            className="px-3 py-1.5 rounded-lg border-2 border-charcoal bg-white dark:bg-zinc-800 text-charcoal dark:text-white font-mono text-xs font-bold shadow-tactile-sm hover:shadow-tactile"
          >
            + SPAWN BLOCKS ({particleCount})
          </button>
        </div>
      </div>

      <div className="relative rounded-xl border-2 border-charcoal bg-zinc-50 dark:bg-zinc-950 overflow-hidden cursor-crosshair">
        <canvas ref={canvasRef} className="w-full h-80 block" />
        <div className="absolute bottom-2 right-3 font-mono text-[10px] text-zinc-400 pointer-events-none select-none">
          CLICK & DRAG BLOCKS TO TOSS
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. WEB AUDIO SYNTHESIZER
// ----------------------------------------------------
function AudioSynthPlayground() {
  const [waveType, setWaveType] = useState<OscillatorType>("sawtooth");
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const notes: { note: string; freq: number; key: string }[] = [
    { note: "C4", freq: 261.63, key: "A" },
    { note: "D4", freq: 293.66, key: "S" },
    { note: "E4", freq: 329.63, key: "D" },
    { note: "F4", freq: 349.23, key: "F" },
    { note: "G4", freq: 392.0, key: "G" },
    { note: "A4", freq: 440.0, key: "H" },
    { note: "B4", freq: 493.88, key: "J" },
    { note: "C5", freq: 523.25, key: "K" },
  ];

  const playTone = (freq: number, noteName: string) => {
    setActiveNote(noteName);
    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtxClass();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1800, ctx.currentTime);
      filter.Q.setValueAtTime(4.0, ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);

      // Draw Oscilloscope pulse
      drawWaveform(freq);
    } catch {
      // Ignore
    }
  };

  const drawWaveform = (freq: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    const height = (canvas.height = 120);

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#FACC15";
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const cycles = 4;
    for (let x = 0; x < width; x++) {
      const y = height / 2 + Math.sin((x / width) * Math.PI * 2 * cycles) * 35;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  useEffect(() => {
    drawWaveform(440);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="font-display font-black text-lg text-charcoal dark:text-white">
            Polyphonic Synthesizer & Oscilloscope
          </h3>
          <p className="font-mono text-xs text-zinc-500">
            Real-time Web Audio API frequency generator with harmonic shaping.
          </p>
        </div>

        {/* Waveform Selector */}
        <div className="flex items-center gap-1 p-1 rounded-lg border border-charcoal bg-zinc-100 dark:bg-zinc-800 font-mono text-xs font-bold">
          {(["sine", "square", "sawtooth", "triangle"] as OscillatorType[]).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => {
                playClickSound();
                setWaveType(w);
              }}
              className={cn(
                "px-2.5 py-1 rounded uppercase transition-colors",
                waveType === w
                  ? "bg-accent-yellow text-charcoal shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-charcoal"
              )}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Oscilloscope Screen */}
      <div className="rounded-xl border-2 border-charcoal bg-zinc-950 p-3 shadow-inner relative">
        <div className="flex items-center justify-between pb-1 border-b border-zinc-800 text-[10px] font-mono text-zinc-400">
          <span>OSCILLOSCOPE // REALTIME FFT</span>
          <span className="text-accent-yellow font-bold">
            ACTIVE NOTE: {activeNote || "READY"}
          </span>
        </div>
        <canvas ref={canvasRef} className="w-full h-24 block mt-1" />
      </div>

      {/* Piano / Pad Keys */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {notes.map((n) => (
          <button
            key={n.note}
            type="button"
            onClick={() => playTone(n.freq, n.note)}
            className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-charcoal bg-white dark:bg-zinc-800 hover:bg-accent-yellow dark:hover:bg-accent-yellow hover:text-charcoal active:translate-y-1 shadow-tactile-sm hover:shadow-tactile transition-all font-mono"
          >
            <span className="text-sm font-black font-display">{n.note}</span>
            <span className="text-[10px] text-zinc-400 font-bold mt-0.5">{n.freq.toFixed(0)}Hz</span>
            <span className="text-[9px] px-1.5 rounded-xs bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 font-mono mt-1">
              [{n.key}]
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 3. CRT PHOSPHOR GRID
// ----------------------------------------------------
function CRTMatrixPlayground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 280);

    let mouseX = width / 2;
    let mouseY = height / 2;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.x;
      mouseY = e.clientY - rect.y;
    };

    canvas.addEventListener("mousemove", onMouseMove);

    let time = 0;
    let animId: number;

    const render = () => {
      time += 0.04;
      ctx.fillStyle = "#0A100D";
      ctx.fillRect(0, 0, width, height);

      const spacing = 18;
      for (let x = 10; x < width; x += spacing) {
        for (let y = 10; y < height; y += spacing) {
          const dx = mouseX - x;
          const dy = mouseY - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          let factor = 0;
          if (dist < maxDist) {
            factor = (1 - dist / maxDist) * 12;
          }

          const angle = Math.atan2(dy, dx);
          const px = x - Math.cos(angle) * factor + Math.sin(time + x * 0.05) * 1.5;
          const py = y - Math.sin(angle) * factor + Math.cos(time + y * 0.05) * 1.5;

          const greenIntensity = Math.min(255, Math.floor(100 + (factor / 12) * 155));
          ctx.fillStyle = `rgb(16, ${greenIntensity}, 129)`;

          ctx.beginPath();
          ctx.arc(px, py, 1.8 + factor * 0.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // CRT Scanline overlay simulation
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      for (let y = 0; y < height; y += 4) {
        ctx.fillRect(0, y, width, 1.5);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      canvas.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <h3 className="font-display font-black text-lg text-charcoal dark:text-white">
          Phosphor Beam Distortion Grid
        </h3>
        <p className="font-mono text-xs text-zinc-500">
          Move cursor across the phosphor field to simulate magnetic electron deflection and lens warping.
        </p>
      </div>
      <div className="rounded-xl border-2 border-charcoal bg-black overflow-hidden shadow-tactile relative">
        <canvas ref={canvasRef} className="w-full h-72 block cursor-none" />
        <div className="absolute top-3 left-3 px-2 py-1 bg-emerald-950/80 border border-emerald-500 text-emerald-400 font-mono text-[10px] font-bold">
          ANODE VOLTAGE: 24.5kV // 60Hz
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. ANALOG MECHANICAL SWITCHBOARD
// ----------------------------------------------------
function SwitchboardPlayground() {
  const [switches, setSwitches] = useState({
    coreReactor: true,
    telemetryStream: true,
    audioSubsystem: false,
    overdriveBus: false,
  });

  const toggle = (key: keyof typeof switches) => {
    playSwitchSound();
    setSwitches((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-0.5">
        <h3 className="font-display font-black text-lg text-charcoal dark:text-white">
          Mechanical Flight Switchboard & Relays
        </h3>
        <p className="font-mono text-xs text-zinc-500">
          Tactile toggle switches simulating aerospace cockpit relays with synthesized haptic clicks.
        </p>
      </div>

      <div className="p-6 rounded-xl border-2 border-charcoal bg-zinc-900 text-white shadow-tactile grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Switch 1 */}
        <div className="flex flex-col items-center justify-between p-4 rounded-lg border border-zinc-800 bg-zinc-950/80 space-y-3">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full border border-charcoal shadow-xs",
                switches.coreReactor ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-zinc-700"
              )}
            />
            <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase">
              SYS // CORE
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggle("coreReactor")}
            className={cn(
              "w-12 h-20 rounded-md border-2 border-charcoal flex flex-col items-center justify-between p-1 shadow-md transition-colors",
              switches.coreReactor ? "bg-amber-500" : "bg-zinc-800"
            )}
          >
            <div
              className={cn(
                "w-10 h-8 rounded-sm bg-zinc-950 border border-zinc-700 shadow-md transition-transform duration-200",
                switches.coreReactor ? "translate-y-0" : "translate-y-9"
              )}
            />
          </button>

          <span className="font-mono text-xs font-bold text-zinc-300">
            {switches.coreReactor ? "ONLINE" : "ARMED"}
          </span>
        </div>

        {/* Switch 2 */}
        <div className="flex flex-col items-center justify-between p-4 rounded-lg border border-zinc-800 bg-zinc-950/80 space-y-3">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full border border-charcoal shadow-xs",
                switches.telemetryStream ? "bg-blue-400 shadow-[0_0_8px_#60a5fa]" : "bg-zinc-700"
              )}
            />
            <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase">
              TELEMETRY
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggle("telemetryStream")}
            className={cn(
              "w-12 h-20 rounded-md border-2 border-charcoal flex flex-col items-center justify-between p-1 shadow-md transition-colors",
              switches.telemetryStream ? "bg-blue-500" : "bg-zinc-800"
            )}
          >
            <div
              className={cn(
                "w-10 h-8 rounded-sm bg-zinc-950 border border-zinc-700 shadow-md transition-transform duration-200",
                switches.telemetryStream ? "translate-y-0" : "translate-y-9"
              )}
            />
          </button>

          <span className="font-mono text-xs font-bold text-zinc-300">
            {switches.telemetryStream ? "BROADCAST" : "STANDBY"}
          </span>
        </div>

        {/* Switch 3 */}
        <div className="flex flex-col items-center justify-between p-4 rounded-lg border border-zinc-800 bg-zinc-950/80 space-y-3">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full border border-charcoal shadow-xs",
                switches.audioSubsystem ? "bg-purple-400 shadow-[0_0_8px_#c084fc]" : "bg-zinc-700"
              )}
            />
            <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase">
              DSP SYNTH
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggle("audioSubsystem")}
            className={cn(
              "w-12 h-20 rounded-md border-2 border-charcoal flex flex-col items-center justify-between p-1 shadow-md transition-colors",
              switches.audioSubsystem ? "bg-purple-500" : "bg-zinc-800"
            )}
          >
            <div
              className={cn(
                "w-10 h-8 rounded-sm bg-zinc-950 border border-zinc-700 shadow-md transition-transform duration-200",
                switches.audioSubsystem ? "translate-y-0" : "translate-y-9"
              )}
            />
          </button>

          <span className="font-mono text-xs font-bold text-zinc-300">
            {switches.audioSubsystem ? "192 kHz" : "MUTED"}
          </span>
        </div>

        {/* Switch 4 */}
        <div className="flex flex-col items-center justify-between p-4 rounded-lg border border-zinc-800 bg-zinc-950/80 space-y-3">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full border border-charcoal shadow-xs",
                switches.overdriveBus ? "bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse" : "bg-zinc-700"
              )}
            />
            <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase">
              OVERDRIVE
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggle("overdriveBus")}
            className={cn(
              "w-12 h-20 rounded-md border-2 border-charcoal flex flex-col items-center justify-between p-1 shadow-md transition-colors",
              switches.overdriveBus ? "bg-red-600" : "bg-zinc-800"
            )}
          >
            <div
              className={cn(
                "w-10 h-8 rounded-sm bg-zinc-950 border border-zinc-700 shadow-md transition-transform duration-200",
                switches.overdriveBus ? "translate-y-0" : "translate-y-9"
              )}
            />
          </button>

          <span className="font-mono text-xs font-bold text-zinc-300">
            {switches.overdriveBus ? "144 FPS MAX" : "STANDARD"}
          </span>
        </div>
      </div>
    </div>
  );
}
