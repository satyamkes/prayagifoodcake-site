import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F7F2F4",
          dark: "#EDE3E6",
          light: "#FCF9FA",
        },
        maroon: {
          DEFAULT: "#6B213A",
          dark: "#52172B",
          light: "#8A2E4E",
        },
        espresso: {
          DEFAULT: "#34232A",
          deep: "#261A1F",
        },
        terracotta: {
          DEFAULT: "#A85068",
          light: "#C06980",
        },
        gold: {
          DEFAULT: "#C9A26B",
          light: "#E2C799",
          dark: "#9F7B45",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Brush Script MT", "cursive"],
        calligraphy: [
          "var(--font-calligraphy)",
          "Apple Chancery",
          "Lucida Calligraphy",
          "cursive",
        ],
        heading: ["var(--font-heading)", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        warm: "0 14px 36px -12px rgba(107, 33, 58, 0.10)",
        card: "0 20px 50px -18px rgba(42, 24, 32, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
