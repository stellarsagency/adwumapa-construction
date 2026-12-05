import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "2.5rem",
      },
      screens: {
        "2xl": "1240px",
      },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          950: "#08080A",
          900: "#0F1012",
          800: "#15161A",
          700: "#1D1F24",
          600: "#2A2D34",
        },
        gold: {
          DEFAULT: "#C9A227",
          200: "#F1E3B4",
          300: "#E7CF8A",
          400: "#D9B94E",
          500: "#C9A227",
          600: "#A8851B",
          700: "#7F6414",
        },
        cream: {
          DEFAULT: "#F7F3EA",
          100: "#FBF8F2",
          200: "#EFE8DA",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 18px 45px -25px rgba(10,10,11,0.35)",
        card: "0 30px 60px -35px rgba(10,10,11,0.45)",
        gold: "0 18px 40px -18px rgba(201,162,39,0.55)",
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
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s ease-out both",
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
