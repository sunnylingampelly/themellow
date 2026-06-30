import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-deep": "#07120D",
        "bg-mid": "#0E1A14",
        "bg-surface": "#122019",
        gold: "#D4AF37",
        "gold-light": "#E8C84A",
        mellow: {
          red: "#FF6B6B",
          orange: "#FFB347",
          yellow: "#FFD93D",
          green: "#7AE582",
          cyan: "#48CAE4",
          indigo: "#6C63FF",
          violet: "#B5179E",
        },
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        rainbow:
          "linear-gradient(135deg,#FF6B6B,#FFB347,#FFD93D,#7AE582,#48CAE4,#6C63FF,#B5179E)",
        "rainbow-x":
          "linear-gradient(90deg,#FF6B6B,#FFB347,#FFD93D,#7AE582,#48CAE4,#6C63FF,#B5179E)",
        "gold-gradient": "linear-gradient(135deg,#D4AF37,#E8C84A,#D4AF37)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulse_slow: "pulse 4s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
