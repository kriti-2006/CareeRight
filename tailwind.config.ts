import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F4EFE6",   // warm ivory page background
        cloud: "#FCFAF5",   // card / near-white
        forest: {
          DEFAULT: "#2A3226", // deep panel
          deep: "#20281D",
          soft: "#3A4633",
        },
        moss: "#6E7D5B",     // mid green
        sage: "#A9B598",     // light green
        honey: "#C69B4B",    // brass / ochre accent
        honeydeep: "#A97F30",
        ink: "#1B1D18",      // primary text
        stone: "#6E7264",    // muted text
        line: "#E4DDCF",     // hairline borders on paper
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
        "6xl": "3.5rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(27,29,24,0.04), 0 18px 40px -20px rgba(27,29,24,0.18)",
        lift: "0 4px 14px rgba(27,29,24,0.06), 0 30px 60px -28px rgba(27,29,24,0.28)",
        card: "0 1px 2px rgba(27,29,24,0.04), 0 10px 30px -18px rgba(27,29,24,0.22)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.5)",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s var(--ease, cubic-bezier(0.16,1,0.3,1)) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
