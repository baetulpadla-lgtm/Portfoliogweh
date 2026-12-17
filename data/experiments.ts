export interface Experiment {
  id: string;
  title: string;
  category: string;
  year: string;
  badge: string;
  description: string;
  tech: string[];
  type: "physics" | "synth" | "crt" | "switchboard";
}

export const EXPERIMENTS: Experiment[] = [
  {
    id: "physics-sandbox",
    title: "Tactile Physics & Collision Sandbox",
    category: "Physics & Interaction",
    year: "2025",
    badge: "Interactive Demo",
    description: "Verlet integration physics engine with restitution springs, mouse drag-and-throw inertia, and particle collisions.",
    tech: ["HTML5 Canvas", "Verlet Physics", "Web Audio API", "RequestAnimationFrame"],
    type: "physics",
  },
  {
    id: "audio-synth",
    title: "Polyphonic Waveform Synthesizer & Oscilloscope",
    category: "Audio Engineering",
    year: "2025",
    badge: "Live Audio",
    description: "Modular Web Audio API oscillator with harmonic overtone shaping, low-pass filter envelope, and real-time FFT spectrum visualization.",
    tech: ["Web Audio API", "AnalyserNode", "Canvas 2D", "React State"],
    type: "synth",
  },
  {
    id: "crt-matrix",
    title: "Retro CRT Phosphor Grid & Ray Distortion",
    category: "Generative Shaders",
    year: "2024",
    badge: "Visual Lab",
    description: "Hardware-accelerated pixel distortion grid simulating 1980s green phosphor cathode-ray tube curvature and magnetic beam deflection.",
    tech: ["Canvas 2D", "Trigonometric Warping", "Chromatic Aberration"],
    type: "crt",
  },
  {
    id: "tactile-switchboard",
    title: "Analog Mechanical Switchboard & Relay Cockpit",
    category: "Tactile Hardware UI",
    year: "2024",
    badge: "Tactile Controls",
    description: "Physical instrument panel with rocker switches, aerospace arming covers, LED indicator relays, and precision potentiometer dials.",
    tech: ["Framer Motion", "Synthesized Haptics", "CSS 3D Transforms"],
    type: "switchboard",
  },
];
