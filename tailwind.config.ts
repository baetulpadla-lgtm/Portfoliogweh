import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#F8F8F6",
          dark: "#121212",
          blueprint: "#0c1524",
          card: "#FFFFFF",
          "card-dark": "#18181b",
        },
        charcoal: {
          DEFAULT: "#121212",
          light: "#262626",
          muted: "#666666",
        },
        grid: {
          line: "#E2E2DF",
          "line-dark": "#27272a",
          "line-blueprint": "#1e3a5f",
        },
        accent: {
          yellow: "#FACC15",
          blue: "#3B82F6",
          red: "#EF4444",
          purple: "#A855F7",
          mint: "#10B981",
          coral: "#FF5A36",
          amber: "#F59E0B",
          cyan: "#06B6D4",
        },
        tape: {
          yellow: "rgba(254, 240, 138, 0.88)",
          cyan: "rgba(186, 230, 253, 0.88)",
          pink: "rgba(251, 207, 232, 0.88)",
          green: "rgba(187, 247, 208, 0.88)",
          cream: "rgba(245, 245, 235, 0.9)",
        }
      },
      boxShadow: {
        tactile: "4px 4px 0px 0px #121212",
        "tactile-sm": "2px 2px 0px 0px #121212",
        "tactile-lg": "6px 6px 0px 0px #121212",
        "tactile-xl": "8px 8px 0px 0px #121212",
        "tactile-pressed": "1px 1px 0px 0px #121212",
        "tactile-white": "4px 4px 0px 0px #FFFFFF",
        "tactile-yellow": "4px 4px 0px 0px #CA8A04",
        "tactile-blue": "4px 4px 0px 0px #1D4ED8",
        "tactile-mint": "4px 4px 0px 0px #047857",
        "tactile-purple": "4px 4px 0px 0px #7E22CE",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        extended: ["Outfit", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, #E2E2DF 1px, transparent 1px), linear-gradient(to bottom, #E2E2DF 1px, transparent 1px)",
        "grid-pattern-dark": "linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)",
        "grid-pattern-blueprint": "linear-gradient(to right, #1e3a5f 1px, transparent 1px), linear-gradient(to bottom, #1e3a5f 1px, transparent 1px)",
        "dot-pattern": "radial-gradient(#C4C4C0 1.2px, transparent 1.2px)",
        "dot-pattern-dark": "radial-gradient(#3f3f46 1.2px, transparent 1.2px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(1deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        tapeJiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "tape-jiggle": "tapeJiggle 4s ease-in-out infinite",
      }
    },
  },
  plugins: [],
};
export default config;
