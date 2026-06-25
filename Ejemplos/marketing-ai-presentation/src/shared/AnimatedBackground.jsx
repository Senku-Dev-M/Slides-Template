import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, MessageSquare, Image, Wand2, Palette, Brain, Shapes } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// FONDO ANIMADO — NeuroSynth · Asistente Multimodal de Marketing & Branding.
// Motif temático: iconos sutiles del dominio (chats, imágenes, destellos,
// paleta, cerebro) flotando en azul-noche/púrpura/cyan. Opacidades bajas
// (0.05–0.15) para no competir con el contenido. z-0 y pointer-events-none.
// ─────────────────────────────────────────────────────────────────────────────
const ICONS = [Sparkles, MessageSquare, Image, Wand2, Palette, Brain, Shapes]
const COLORS = ['text-brand', 'text-accent', 'text-brand-soft', 'text-brand-dark']

export default function AnimatedBackground() {
  const items = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        Icon: ICONS[i % ICONS.length],
        color: COLORS[i % COLORS.length],
        size: 24 + Math.random() * 42,
        top: `${(i * 4.4) + (Math.random() * 5 - 2.5)}%`,
        opacity: 0.05 + (i % 4) * 0.03, // 0.05–0.14
        delay: -(i * 10 + Math.random() * 16),
        duration: 80 + Math.random() * 55,
        rotation: Math.random() * 90 - 45,
      })),
    [],
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map(({ id, Icon, color, size, top, opacity, delay, duration, rotation }) => (
        <motion.div
          key={id}
          className={`absolute ${color}`}
          style={{ top, left: 0, width: size, height: size, opacity }}
          initial={{ x: '-12vw', rotate: rotation }}
          animate={{ x: '112vw', rotate: rotation + 35 }}
          transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
        >
          <Icon className="w-full h-full" strokeWidth={1.3} />
        </motion.div>
      ))}
    </div>
  )
}
