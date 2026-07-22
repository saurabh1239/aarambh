import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17201c",
        muted: "#63706a",
        ivory: "#fbfaf6",
        pearl: "#f7f1e8",
        line: "#e7e1d5",
        sage: {
          50: "#eef4ee",
          100: "#dce9de",
          700: "#41624c"
        },
        clay: {
          50: "#fbede7",
          100: "#f5d8cc",
          600: "#a95f43",
          700: "#784632"
        },
        emerald: {
          50: "#edf7f3",
          100: "#d8eee6",
          600: "#0f6b55",
          700: "#0b5745",
          800: "#0a4438"
        },
        brass: {
          100: "#f1e3c6",
          500: "#b88942",
          700: "#7c5a27"
        }
      },
      boxShadow: {
        soft: "0 22px 60px rgba(23, 32, 28, 0.12)",
        card: "0 14px 38px rgba(23, 32, 28, 0.1)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
