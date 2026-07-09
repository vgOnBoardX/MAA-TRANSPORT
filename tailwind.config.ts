import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class" ],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-red": {
          DEFAULT: "#8B1A1A",
          50: "#FDF2F2",
          100: "#FBE4E4",
          200: "#F5BFBF",
          300: "#EC8585",
          400: "#E04B4B",
          500: "#C92B2B",
          600: "#8B1A1A",
          700: "#6B1414",
          800: "#4F0F0F",
          900: "#330A0A",
        },
        "brand-amber": {
          DEFAULT: "#F5A500",
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F5A500",
          600: "#D97706",
          700: "#B45309",
        },
        "brand-charcoal": "#1A1A1A",
        "brand-offwhite": "#F5F5F3",
        "brand-steel": "#6B7280",
        "brand-border": "#E2E2DC",
      },
      fontFamily: {
        oswald: ["var(--font-oswald)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
