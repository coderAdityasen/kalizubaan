import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fffbea",
          100: "#fff3c4",
          200: "#ffe88a",
          300: "#ffdc4d",
          400: "#ffcf06",
          500: "#f5b800",
          600: "#d99a00",
        },
        ink: {
          400: "#8a8a8a",
          500: "#6b6b6b",
          600: "#4a4a4a",
          700: "#333333",
          800: "#262626",
          900: "#1a1a1a",
        },
        night: {
          950: "#0a0618",
          900: "#120a2a",
          800: "#1b1040",
          700: "#271657",
          600: "#3a2080",
        },
        gold: {
          100: "#fff6da",
          200: "#ffefc2",
          300: "#ffe8a3",
          400: "#f8d06a",
          500: "#e9b949",
          600: "#d19a2a",
        },
        saffron: {
          400: "#ff9f45",
          500: "#f97316",
        },
        mystic: {
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(233, 185, 73, 0.45)",
        "glow-mystic": "0 0 60px -10px rgba(139, 92, 246, 0.5)",
      },
      backgroundImage: {
        "radial-night":
          "radial-gradient(ellipse at top, #271657 0%, #120a2a 45%, #0a0618 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        "fade-up": "fade-up 0.7s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
