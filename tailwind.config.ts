import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Cairo", "sans-serif"],
      },
      keyframes: {
        stars: {
          "0%": { "background-position": "0 0" },
          "100%": { "background-position": "0 -1000px" },
        },
      },
      animation: {
        starsFast: "stars 60s linear infinite",
        starsSlow: "stars 120s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
