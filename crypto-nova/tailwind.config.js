/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Custom "Crypto Nova" color palette
        background: "#08050f", // near-black background
        surface: "#120c1f", // card / panel background
        surfaceLight: "#1b1330",
        primary: "#a855f7", // main purple accent
        primaryDark: "#7e22ce",
        primaryLight: "#c084fc",
        green: "#22c55e", // gains
        red: "#f43f5e", // losses
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(168, 85, 247, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
