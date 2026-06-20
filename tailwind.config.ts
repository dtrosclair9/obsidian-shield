import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: { DEFAULT: "#0A0A0F", surface: "#14121C", elevated: "#1C1A28" },
        violet: { DEFAULT: "#A855F7", deep: "#7C22CE", glow: "#C084FC" },
        chrome: { DEFAULT: "#E5E7EB", dim: "#9CA3AF" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "violet-radial": "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.22), transparent 60%)",
        "chrome-text": "linear-gradient(180deg, #FFFFFF 0%, #C7CBD1 45%, #8A8F98 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
