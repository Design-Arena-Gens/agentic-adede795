import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#0b0d15",
        "surface-alt": "#111322",
        neon: {
          cyan: "#39f3ff",
          blue: "#3b82f6"
        }
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at center, rgba(57,243,255,0.15) 0, rgba(59,130,246,0.05) 40%, transparent 65%)",
        "hero-gradient":
          "radial-gradient(circle at top, rgba(57,243,255,0.35), transparent 55%), radial-gradient(circle at bottom, rgba(59,130,246,0.25), transparent 60%)"
      },
      borderRadius: {
        xl: "1rem"
      },
      boxShadow: {
        glow: "0 0 30px rgba(57, 243, 255, 0.25)",
        "glow-blue": "0 0 40px rgba(59, 130, 246, 0.25)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"]
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        pulseGlow: "pulseGlow 6s ease-in-out infinite",
        float: "float 8s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
