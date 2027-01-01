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
          DEFAULT: "#FBF3E7",
          dark: "#F2E4D0",
          light: "#FFF9F0",
        },
        maroon: {
          DEFAULT: "#5C1A2B",
          dark: "#42101D",
          light: "#7A263C",
        },
        espresso: {
          DEFAULT: "#3A1208",
          deep: "#2B1B1F",
        },
        terracotta: {
          DEFAULT: "#8A3A1B",
          light: "#A84C28",
        },
        gold: {
          DEFAULT: "#C59D5F",
          light: "#D9B982",
          dark: "#A67F44",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Brush Script MT", "cursive"],
        heading: ["var(--font-heading)", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        warm: "0 16px 40px -12px rgba(58, 18, 8, 0.12)",
        card: "0 20px 50px -15px rgba(43, 27, 31, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
