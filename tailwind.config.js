/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B00",
        secondary: "#FF9D00",
        accent: "#FFD54A",
        base: "#223247",
        card: "#35506D",
        text: "#F8FAFC",
        success: "#00D26A",
      },
      boxShadow: {
        glow: "0 0 30px rgba(255,107,0,0.35)",
        glowStrong: "0 0 40px rgba(255,107,0,0.65)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 0.75, transform: "scale(1.06)" },
        },
        ringSoft: {
          "0%": { transform: "scale(1)", opacity: 0.28 },
          "70%": { transform: "scale(1.28)", opacity: 0.1 },
          "100%": { transform: "scale(1.36)", opacity: 0 },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        ringSoft: "ringSoft 2.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};
