import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F3",
        "paper-warm": "#FAFAF8",
        cream: "#F7F2EA",
        "cream-dark": "#F3EAD8",
        charcoal: "#2C2C2C",
        "charcoal-light": "#4A4A4A",
        "charcoal-muted": "#6B6B6B",
        ink: "#3D3D3D",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        greeting: "0.02em",
        wide: "0.04em",
      },
      keyframes: {
        "stroke-redraw": {
          "0%, 30%": { strokeDashoffset: "0" },
          "34%": { strokeDashoffset: "100" },
          "58%": { strokeDashoffset: "0" },
          "78%, 100%": { strokeDashoffset: "0" },
        },
        "stroke-redraw-delayed": {
          "0%, 48%": { strokeDashoffset: "0" },
          "52%": { strokeDashoffset: "100" },
          "74%": { strokeDashoffset: "0" },
          "90%, 100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "stroke-redraw": "stroke-redraw 3.8s ease-in-out infinite",
        "stroke-redraw-delayed":
          "stroke-redraw-delayed 4.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
