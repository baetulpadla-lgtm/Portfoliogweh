export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Flagship App" | "Creative Tech" | "Design System" | "Developer Tool";
  year: string;
  role: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  tapeColor: string;
  tilt: number;
  featured: boolean;
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  keyFeatures: { title: string; desc: string }[];
  diagramCode?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "mention",
    slug: "mention",
    title: "Mention",
    tagline: "Contextual Visual Feedback & Annotation Canvas for Distributed Product Teams",
    category: "Flagship App",
    year: "2025",
    role: "Lead Creative Technologist & Architect",
    accentColor: "#FACC15",
    accentBg: "bg-amber-100 dark:bg-amber-950/40",
    accentBorder: "border-amber-500",
    tapeColor: "bg-[#FEF08A]/90",
    tilt: -1.2,
    featured: true,
    metrics: [
      { label: "Realtime Latency", value: "< 18ms" },
      { label: "Active Reviewers", value: "24,000+" },
      { label: "Sync Fidelity", value: "99.99%" },
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "CRDT (Yjs)", "WebSockets", "Framer Motion", "Web Audio"],
    liveUrl: "https://mention.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/mention-canvas",
    summary: "Mention eliminates ambiguity in design reviews by letting teams drop sticky pins, record screen snips with synthesized spatial audio notes, and co-browse live Figma and Web builds seamlessly.",
    challenge: "Traditional screenshot annotations lose interactive context (hover states, animations, dynamic layouts) and degrade when viewed on different screen viewports.",
    solution: "Engineered an overlay viewport proxy using Web Workers and CRDT synchronization, enabling multi-user live cursors, DOM node pinpoint anchoring, and interactive audio feedback cues.",
    outcomes: [
      "Reduced product design feedback cycle times by 62% across beta teams.",
      "Achieved 60fps synchronous cursor interpolation with sub-20ms WebSocket broadcast.",
      "Engineered an offline-first indexedDB storage layer with seamless conflict resolution.",
    ],
    keyFeatures: [
      {
        title: "Multiplayer Cursor Stream",
        desc: "High-frequency spring-smoothed live cursor tracking with member avatars and typing bubbles.",
      },
      {
        title: "DOM Node Pinning",
        desc: "Pins attach to CSS selector hierarchies so annotations stay affixed even across responsive re-layouts.",
      },
      {
        title: "Tactile Audio Cues",
        desc: "Spatial audio synthesizer providing real-time micro-feedback on pins, resolutions, and mentions.",
      },
    ],
  },
  {
    id: "terbangin",
    slug: "terbangin",
    title: "Terbangin (Fly)",
    tagline: "High-Velocity Edge Deployment Platform & Realtime Telemetry Cockpit",
    category: "Developer Tool",
    year: "2025",
    role: "Full-Stack Design Engineer",
    accentColor: "#3B82F6",
    accentBg: "bg-blue-100 dark:bg-blue-950/40",
    accentBorder: "border-blue-500",
    tapeColor: "bg-[#BAE6FD]/90",
    tilt: 1.1,
    featured: true,
    metrics: [
      { label: "Cold Start Build", value: "1.4s" },
      { label: "Global Edge Nodes", value: "320+" },
      { label: "Log Stream FPS", value: "120 FPS" },
    ],
    stack: ["Next.js 15", "Go (Edge Proxy)", "TypeScript", "Tailwind CSS", "Server-Sent Events", "Lucide React"],
    liveUrl: "https://terbangin.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/terbangin-engine",
    summary: "A developer cockpit crafted for lightning-fast deployments. Features zero-config Git hooks, real-time terminal streaming over SSE, and visual canary traffic shifting with physical toggle switches.",
    challenge: "Cloud dashboards are bloated with nested submenus and delayed deployment indicators, leaving engineers guessing whether their push succeeded.",
    solution: "Designed a clean, high-contrast monochrome flight-control interface inspired by aerospace telemetry and vintage audio switchboards.",
    outcomes: [
      "Zero-latency streaming deployment logs with virtualized terminal window.",
      "Instant 1-click rollback with visual diffing and instant DNS edge routing switch.",
      "Recognized with Product of the Day honor in creative developer tool communities.",
    ],
    keyFeatures: [
      {
        title: "Aerospace Telemetry View",
        desc: "Real-time edge health, throughput bandwidth, and error rates visualized in high-density graphs.",
      },
      {
        title: "Live Terminal Streamer",
        desc: "Hardware-accelerated ANSI terminal emulator with instant log search and regex filtering.",
      },
      {
        title: "Canary Flight Switch",
        desc: "Interactive slider to split production traffic between builds with zero downtime.",
      },
    ],
  },
  {
    id: "kinetix",
    slug: "kinetix",
    title: "Kinetix OS",
    tagline: "Generative Audio-Visual Synthesis Canvas & Shader Playground in WebGL",
    category: "Creative Tech",
    year: "2024",
    role: "Creative Coder & Shader Developer",
    accentColor: "#A855F7",
    accentBg: "bg-purple-100 dark:bg-purple-950/40",
    accentBorder: "border-purple-500",
    tapeColor: "bg-[#FBCFE8]/90",
    tilt: -0.9,
    featured: true,
    metrics: [
      { label: "Render Performance", value: "144 FPS" },
      { label: "Shader Node Library", value: "85+ Nodes" },
      { label: "Community Presets", value: "1,200+" },
    ],
    stack: ["WebGL", "GLSL Shaders", "Web Audio API", "React 19", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://kinetix.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/kinetix-synth",
    summary: "An interactive browser-based generative art studio connecting modular audio oscillators to real-time fragment shader raymarchers with tactile patch cables.",
    challenge: "Creative coding tools often suffer from high barrier of entry and disconnected feedback between audio frequencies and visual mesh deformations.",
    solution: "Built a tactile node-graph canvas where audio spectrum FFT bands plug directly into shader uniform parameters with live preview rendering.",
    outcomes: [
      "Used by international digital artists and VJs for live festival stage visuals.",
      "Achieved rock-solid 144hz rendering on integrated GPUs via GLSL shader optimization.",
      "Export capabilities to high-res 4K PNG sequences and WebM video with zero frame drops.",
    ],
    keyFeatures: [
      {
        title: "Modular Patchboard",
        desc: "Drag-and-drop spline patch cords to route LFOs, pitch envelope followers, and noise generators.",
      },
      {
        title: "Realtime Raymarching",
        desc: "Signed Distance Field (SDF) 3D primitives rendered in real-time GLSL with screen-space reflections.",
      },
      {
        title: "MIDI Controller Sync",
        desc: "WebMIDI integration allowing hardware knobs and faders to control any canvas parameter instantly.",
      },
    ],
  },
  {
    id: "tactile-ui",
    slug: "tactile-ui",
    title: "Tactile UI System",
    tagline: "Neo-Brutalist & Skeuo-Tactile React Component System with Spring Physics",
    category: "Design System",
    year: "2024",
    role: "Author & Core Maintainer",
    accentColor: "#10B981",
    accentBg: "bg-emerald-100 dark:bg-emerald-950/40",
    accentBorder: "border-emerald-500",
    tapeColor: "bg-[#BBF7D0]/90",
    tilt: 1.4,
    featured: true,
    metrics: [
      { label: "Bundle Size", value: "4.2 kB" },
      { label: "Component Count", value: "48+" },
      { label: "A11y Compliance", value: "WCAG AAA" },
    ],
    stack: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Audio API", "Storybook"],
    liveUrl: "https://tactile-ui.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/tactile-ui",
    summary: "A delightful design system bringing physical stationery, mechanical switches, washi tape labels, and SD memory card motifs into modern accessible web applications.",
    challenge: "Modern web design has become overly sterilized and flat, stripping away the tactile joy and affordance of physical tools.",
    solution: "Created an opinionated library of spring-animated cards, mechanical toggles, textured stickers, and procedural audio haptics.",
    outcomes: [
      "Adopted by 500+ indie developers and creative studios for distinct brand identities.",
      "100% keyboard navigable with high contrast ratios and full screen-reader compliance.",
      "Zero layout shifts with strict CSS custom property tokenization.",
    ],
    keyFeatures: [
      {
        title: "Procedural Haptic Audio",
        desc: "Synthesized audio feedback triggers on physical interactions without requiring external WAV files.",
      },
      {
        title: "Washi Tape & Pin Layouts",
        desc: "SVG procedural tape edges, staple pins, stamp seals, and customizable paper shadows.",
      },
      {
        title: "Accessible Stencils",
        desc: "High-contrast cutout typographic headers with full semantic HTML and screen-reader tags.",
      },
    ],
  },
  {
    id: "traceflow",
    slug: "traceflow",
    title: "Traceflow",
    tagline: "High-Density Distributed Tracing & Waterfall Visualizer for Microservices",
    category: "Developer Tool",
    year: "2024",
    role: "Frontend Lead",
    accentColor: "#FF5A36",
    accentBg: "bg-orange-100 dark:bg-orange-950/40",
    accentBorder: "border-orange-500",
    tapeColor: "bg-[#FED7AA]/90",
    tilt: -1.0,
    featured: false,
    metrics: [
      { label: "Spans / Sec", value: "1.2M" },
      { label: "Memory Overhead", value: "< 24MB" },
      { label: "Query Time", value: "12ms" },
    ],
    stack: ["TypeScript", "Canvas 2D", "OpenTelemetry", "Next.js", "Tailwind CSS"],
    liveUrl: "https://traceflow.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/traceflow",
    summary: "Visualizes deep distributed call hierarchies with an infinite canvas timeline, flamegraphs, and automated bottleneck anomaly detection.",
    challenge: "Rendering 50,000+ span spans in SVG crashes browser tabs and makes zoom navigation laggy.",
    solution: "Developed a custom high-performance HTML5 Canvas renderer with spatial indexing (R-Tree) for 60fps pan and pinch zoom.",
    outcomes: [
      "Decreased production incident triage duration from 45 minutes to under 4 minutes.",
      "Handles 100,000 concurrent span items with seamless 60fps scrubbing.",
    ],
    keyFeatures: [
      {
        title: "Spatial R-Tree Indexing",
        desc: "Only draws elements within the viewport frustum for maximum GPU efficiency.",
      },
      {
        title: "Critical Path Highlighting",
        desc: "Automatically isolates the slowest sequential execution branches.",
      },
    ],
  },
  {
    id: "pixelcraft",
    slug: "pixelcraft",
    title: "PixelCraft WASM",
    tagline: "Real-Time WebAssembly Image Vectorizer & Retro Dither Pipeline",
    category: "Creative Tech",
    year: "2023",
    role: "Author",
    accentColor: "#06B6D4",
    accentBg: "bg-cyan-100 dark:bg-cyan-950/40",
    accentBorder: "border-cyan-500",
    tapeColor: "bg-[#CFFAFE]/90",
    tilt: 1.3,
    featured: false,
    metrics: [
      { label: "WASM Speedup", value: "14x vs JS" },
      { label: "Export Formats", value: "SVG, EPS, PDF" },
      { label: "Algorithms", value: "8 Dithers" },
    ],
    stack: ["Rust", "WebAssembly", "React", "Tailwind CSS", "Canvas API"],
    liveUrl: "https://pixelcraft.baetul.dev",
    githubUrl: "https://github.com/baetulfadla/pixelcraft-wasm",
    summary: "A client-side image processing studio for generating stylized SVG vector art, Atkinson/Floyd-Steinberg dithers, and halftone risograph prints directly in browser.",
    challenge: "Image vectorization algorithms (Potrace) in JavaScript take seconds to execute on high-res camera photos.",
    solution: "Compiled high-performance Rust algorithms to WebAssembly, running multi-threaded inside dedicated Web Workers.",
    outcomes: [
      "Processed 4K resolution camera photos in under 180 milliseconds client-side.",
      "100% private: no user images ever uploaded to a remote server.",
    ],
    keyFeatures: [
      {
        title: "Rust SIMD Vector Engine",
        desc: "Ultra-fast edge tracing and Bézier curve optimization running on WASM.",
      },
      {
        title: "Vintage Print Simulation",
        desc: "Interactive ink density, CMYK misregistration, and paper grain simulation filters.",
      },
    ],
  },
];
