import type { Config } from "tailwindcss";

/**
 * Tailwind v4 uses CSS-first configuration via @theme in globals.css.
 * This file provides a JS-side mirror that references the same CSS variables,
 * giving IDE tooling and any plugin that reads JS config the same source of truth.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "deep-indigo": "var(--color-deep-indigo)",
        midnight: "var(--color-midnight)",
        iris: "var(--color-iris)",
        "amber-glow": "var(--color-amber-glow)",
        "cyan-mist": "var(--color-cyan-mist)",
        "soft-white": "var(--color-soft-white)",
        "lavender-gray": "var(--color-lavender-gray)",
      },
      fontFamily: {
        sans: ["var(--font-pretendard)", "var(--font-inter)", "sans-serif"],
        display: ["var(--font-cormorant)", "serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
