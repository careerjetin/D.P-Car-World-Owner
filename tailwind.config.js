/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B00",
        secondary: "#FF9D00",
        accent: "#FFD54A",
        base: "#080B12",
        card: "#111827",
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
      },
      animation: {
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
