/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Identidad tomada del frontend de MarketLens:
        // grafito casi negro + acento lima. emerald/amber/rose => veredicto.
        ink: {
          950: "#09090b",
          900: "#0f0f11",
          850: "#131316",
          800: "#18181c",
          700: "#212126",
        },
        accent: {
          DEFAULT: "#d4f462",
          dim: "#aac94e",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        caps: "0.14em",
      },
    },
  },
  plugins: [],
};
