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
        brand: {
          slate: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a",
            950: "#020617",
          },
          gold: {
            50: "#fbfaf7",
            100: "#f4f1e8",
            200: "#e5ddc5",
            300: "#d1c198",
            400: "#bca46c",
            500: "#a98a4d",
            600: "#93733e",
            700: "#7a5e34",
            800: "#634c2b",
            900: "#523e25",
            950: "#302213",
          },
          steel: {
            50: "#f4f7fa",
            100: "#e6eef4",
            200: "#c7dbe8",
            300: "#97bed8",
            400: "#5f9bc2",
            500: "#3f7fa9",
            600: "#31668b",
            700: "#295371",
            800: "#25475e",
            900: "#223c50",
            950: "#132332",
          }
        }
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in-left": "fadeInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in-right": "fadeInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
