/** @type {import('tailwindcss').Config} */
// ─────────────────────────────────────────────────────────────────────────────
// TEMA DEL PROYECTO — La IA edita SOLO estos valores por presentación.
// Los colores son semánticos (no atados a un proyecto concreto):
//   brand   → color primario de la marca/proyecto
//   accent  → color de acento para resaltar
//   surface → fondo de las diapositivas
//   ink     → texto principal
// Cambiando estos hex + las fuentes del index.html + AnimatedBackground.jsx,
// toda la presentación cambia de identidad visual.
// ─────────────────────────────────────────────────────────────────────────────
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#008F8F',
          dark: '#006B6B',
          deep: '#063D3D',
          soft: '#9AD9D6',
        },
        accent: '#FFC42A',
        surface: '#F0F9F9',
        ink: '#0B1F1F',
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
