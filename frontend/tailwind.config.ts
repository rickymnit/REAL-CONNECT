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
        // Brand colors — Jaipur "Pink City" palette
        // primary: terracotta pink of Jaipur's old-city walls (Hawa Mahal)
        primary: {
          DEFAULT: "#BE4F5C",
          50: "#FDF4F3",
          100: "#FBE6E3",
          200: "#F5C9C3",
          300: "#E3887A",
          400: "#BE4F5C",
          500: "#A8424F",
          600: "#923845",
          700: "#752C37",
          800: "#571F29",
          900: "#3A141B",
        },
        // secondary: rani pink — the vivid magenta of Rajasthani textiles
        secondary: {
          DEFAULT: "#A8325E",
          50: "#FCF1F5",
          100: "#F8E0E9",
          200: "#F0BCD0",
          300: "#E08AAD",
          400: "#A8325E",
          500: "#932A52",
          600: "#7E2346",
          700: "#661C39",
          800: "#4D152B",
          900: "#340E1D",
        },
        // accent: deep plum-maroon for contrast and headings
        accent: {
          DEFAULT: "#7A1F3D",
          50: "#F8EFF2",
          100: "#F0DCE3",
          200: "#E0B6C4",
          300: "#C784A0",
          400: "#7A1F3D",
          500: "#661A33",
          600: "#521529",
          700: "#3E101F",
          800: "#2A0B15",
          900: "#16050B",
        },
        // Background colors — soft pink-tinted ivory
        cream: {
          DEFAULT: "#FDF7F5",
          50: "#FFFFFF",
          100: "#FDF7F5",
          200: "#FAEDE9",
          300: "#F5E0DA",
        },
        // Text colors
        charcoal: {
          DEFAULT: "#2D2D2D",
          50: "#F5F5F5",
          100: "#E5E5E5",
          200: "#CCCCCC",
          300: "#B3B3B3",
          400: "#999999",
          500: "#6B6B6B",
          600: "#4D4D4D",
          700: "#2D2D2D",
          800: "#1A1A1A",
          900: "#0D0D0D",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
