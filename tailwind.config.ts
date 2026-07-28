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
        ink: "#1d2b28",
        forest: "#174f43",
        mint: "#dff3e8",
        lime: "#d9ef63",
        canvas: "#f5f6f0",
        warm: "#fcfbf7",
        coral: "#ff775f",
      },
      boxShadow: {
        soft: "0 20px 45px rgba(30, 57, 48, 0.08)",
        card: "0 8px 24px rgba(31, 49, 43, 0.07)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontFamily: {
        sans: ["Avenir Next", "Avenir", "Segoe UI", "sans-serif"],
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
