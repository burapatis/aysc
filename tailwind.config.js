/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/app.js"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2942",
          light: "#1B3F61",
          dark: "#091A2B",
        },
        gold: {
          DEFAULT: "#C59B27",
          light: "#E0BA4A",
          ink: "#7A5B10",
          soft: "#FBF6E6",
        },
      },
      fontFamily: {
        heading: ['"Prompt"', "sans-serif"],
        sans: ['"IBM Plex Sans Thai"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(15, 41, 66, 0.06), 0 2px 6px -1px rgba(15, 41, 66, 0.04)",
        elevated: "0 12px 32px -4px rgba(15, 41, 66, 0.12), 0 4px 12px -2px rgba(15, 41, 66, 0.06)",
      },
    },
  },
  plugins: [],
};
