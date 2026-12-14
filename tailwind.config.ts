import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "barrys-black": "#10180D",
        "barrys-red": "#65C900",
        "barrys-orange": "#B2F02E",
        "barrys-bg": "#182216",
        "barrys-surface": "#263421",
        "barrys-gray": "#9BA895",
        "barrys-light": "#45543D",
        "barrys-white": "#E5F0DF",
        "barrys-ink": "#192416",
        "barrys-neon": "#65C900",
        "barrys-lime": "#B2F02E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Helvetica", "Arial", "sans-serif"],
      },
      fontSize: {
        "2xs": ["12px", { lineHeight: "18px" }],
        sm: ["14px", { lineHeight: "18.2px" }],
        base: ["16px", { lineHeight: "24px" }],
        lg: ["32px", { lineHeight: "38.4px" }],
        xl: ["48px", { lineHeight: "52.8px" }],
        "2xl": ["64px", { lineHeight: "1.1" }],
        "3xl": ["80px", { lineHeight: "1.0" }],
      },
      spacing: {
        "s1": "8px",
        "s2": "12px",
        "s3": "16px",
        "s4": "20px",
        "s5": "24px",
        "s6": "32px",
        "s7": "40px",
        "s8": "56px",
        "s9": "112px",
        "s10": "160px",
      },
      borderRadius: {
        sm: "8px",
        md: "40px",
      },
      boxShadow: {
        sm: "rgba(0,0,0,0.15) 0px 4px 16px 0px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        "800": "800ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scroll-pulse": {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "50%": { opacity: "0.4", transform: "scaleY(0.6)" },
        },
        "bg-pulse": {
          "0%, 100%": { opacity: "0.8" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        "scroll-pulse": "scroll-pulse 2s ease-in-out infinite",
        "bg-pulse": "bg-pulse 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
