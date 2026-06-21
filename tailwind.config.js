/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121022",
        surface: "#1B1933",
        surface2: "#252245",
        line: "#332F5C",
        paper: "#F4F2EC",
        gold: "#E8B33D",
        mint: "#4ECDC4",
        coral: "#FF6B5B",
        indigo: "#6C63FF",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}
