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
        gold: {
          DEFAULT: "#C9A84C",
          2: "#E8C97A",
          3: "#F5E0A0",
          dim: "#8B6F2E",
          subtle: "rgba(201,168,76,0.08)",
        },
        bg: {
          DEFAULT: "#0A0A0B",
          2: "#111114",
          3: "#161619",
          4: "#1C1C21",
        },
        surface: {
          DEFAULT: "#1E1E24",
          2: "#25252D",
          3: "#2E2E38",
        },
        text: {
          DEFAULT: "#F0EDE6",
          2: "#B8B4AA",
          3: "#6B6860",
          4: "#3D3C3A",
        },
      },
      fontFamily: {
        en: ["Geist", "system-ui", "sans-serif"],
        ar: ["Cairo", "Tajawal", "system-ui", "sans-serif"],
      },
      fontSize: {
        "10": ["10px", { lineHeight: "1.4" }],
        "11": ["11px", { lineHeight: "1.4" }],
        "13": ["13px", { lineHeight: "1.6" }],
        "15": ["15px", { lineHeight: "1.6" }],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
        tight: "-0.02em",
        normal: "0em",
        wide: "0.06em",
        wider: "0.12em",
        widest: "0.3em",
      },
      borderRadius: {
        "4": "4px",
        "10": "10px",
        "20": "20px",
        "24": "24px",
        "40": "40px",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "page-flip": "pageFlipIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "none" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.75)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pageFlipIn: {
          from: {
            opacity: "0",
            transform: "perspective(1200px) rotateY(-12deg) scale(0.97)",
          },
          to: {
            opacity: "1",
            transform: "perspective(1200px) rotateY(0deg) scale(1)",
          },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)",
        "gold-gradient": "linear-gradient(135deg, #C9A84C, #E8C97A, #F5E0A0)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0B 0%, #111114 100%)",
        "radial-gold":
          "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-60": "60px 60px",
      },
      boxShadow: {
        gold: "0 0 40px rgba(201,168,76,0.15)",
        "gold-lg": "0 0 80px rgba(201,168,76,0.2)",
        "gold-btn": "0 16px 40px rgba(201,168,76,0.25)",
        dark: "0 32px 60px rgba(0,0,0,0.4)",
        "dark-lg": "0 48px 80px rgba(0,0,0,0.5)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16,1,0.3,1)",
        "in-out-expo": "cubic-bezier(0.65,0,0.35,1)",
        spring: "cubic-bezier(0.34,1.56,0.64,1)",
      },
    },
  },
  plugins: [],
};

export default config;
