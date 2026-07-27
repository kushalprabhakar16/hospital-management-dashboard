/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        base: {
          950: "#050914",
          900: "#0a0f1f",
          800: "#0f1629",
          700: "#151d33",
        },
        cyan: {
          glow: "#22d3ee",
        },
        vital: {
          teal: "#2dd4bf",
          indigo: "#818cf8",
          rose: "#fb7185",
          amber: "#fbbf24",
          emerald: "#34d399",
        },
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        "glow-teal": "0 0 24px rgba(45, 212, 191, 0.35)",
        "glow-rose": "0 0 24px rgba(251, 113, 133, 0.35)",
        "glow-indigo": "0 0 24px rgba(129, 140, 248, 0.35)",
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 0%, rgba(45,212,191,0.12), transparent 40%), radial-gradient(circle at 80% 0%, rgba(129,140,248,0.12), transparent 40%)",
      },
      keyframes: {
        pulse-line: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-line": "pulse-line 2.4s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
