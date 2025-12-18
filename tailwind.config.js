/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
  colors: {
    primary: "#7C6CFF",
    primarySoft: "#A89CFF",
    primaryDark: "#5B4DCC",

    surface: "#0B0E14",
    surfaceSoft: "#11151F",

    borderSoft: "rgba(255,255,255,0.08)",

    text: {
      primary: "#E5E7EB",
      muted: "#9CA3AF",
    },
  },
  boxShadow: {
    glow: "0 0 40px rgba(124,108,255,0.35)",
  },
},
  },
  plugins: [],
};