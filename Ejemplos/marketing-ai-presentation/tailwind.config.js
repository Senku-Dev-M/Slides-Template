/** @type {import('tailwindcss').Config} */
// ─────────────────────────────────────────────────────────────────────────────
// TEMA DEL PROYECTO — NeuroSynth · Asistente Multimodal de Marketing & Branding
// Paleta extraída de MarketingIA/frontend/src/index.css y ChatPage.tsx:
//   --color-accent  #6a5acd  (slate blue / púrpura) → brand
//   --color-secondary #00d4ff (cyan)               → accent
//   --color-bg-alt  #1a1a2e  (azul-noche)          → ink
// ─────────────────────────────────────────────────────────────────────────────
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6a5acd',
          dark: '#5548b5',
          deep: '#2d2370',
          soft: '#c3baf0',
        },
        accent: {
          DEFAULT: '#00d4ff',
          dark: '#00b4d8',
        },
        surface: '#f5f4fc',
        ink: '#1a1a2e',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
