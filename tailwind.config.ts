import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05050A",
        surface: "#0B0B12",
        elevated: "#0F0F17",
        glass: "rgba(255,255,255,0.045)",
        border: {
          DEFAULT: "rgba(255,255,255,0.08)",
          strong: "rgba(255,255,255,0.14)",
        },
        violet: {
          DEFAULT: "#7C6CFF",
          dim: "#5B4FCC",
          glow: "#9B8DFF",
        },
        cyan: {
          DEFAULT: "#00E5FF",
          dim: "#00A8BF",
        },
        ink: {
          DEFAULT: "#F2F2F7",
          muted: "#8A8A99",
          faint: "#55555F",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "aurora-gradient":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,108,255,0.25), transparent), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(0,229,255,0.12), transparent)",
        "signal-gradient": "linear-gradient(135deg, #7C6CFF 0%, #00E5FF 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124,108,255,0.25)",
        "glow-cyan": "0 0 40px rgba(0,229,255,0.18)",
        card: "0 1px 0 rgba(255,255,255,0.06) inset, 0 20px 60px -20px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        blink: "blink 1s step-end infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
