/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        ghost: "#F8F9FA",
        cobalt: "#2E5BFF",
        slate: "#636E72",
        panel: "#141417",
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.02em",
      }
    },
  },
  plugins: [],
}
