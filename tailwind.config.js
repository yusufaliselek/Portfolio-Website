/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0A0A0F",
          secondary: "#0F0F17",
          elevated: "#161621",
        },
        neon: {
          pink: "#FF00C8",
          cyan: "#00E5FF",
          purple: "#A400FF",
          green: "#39FF14",
          yellow: "#F5FF3D",
        },
        ui: {
          border: "#2A2A3A",
          borderNeon: "#7A00FF",
          glow: "#5500FF",
          glowPink: "#FF00D4",
        },
        text: {
          DEFAULT: "#E0E0E3",
          muted: "#9A9AAF",
          neon: "#F500FF",
          cyan: "#00E5FF",
        },
        gradients: {
          pinkCyan: ["#FF00C8", "#00E5FF"],
          purpleBlue: ["#A400FF", "#0047FF"],
          neonSpectrum: ["#FF00C8", "#A400FF", "#00E5FF"],
        },
      },
    },
  },
  plugins: [],
}

