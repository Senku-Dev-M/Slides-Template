import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Circle, Square, Triangle, Hexagon } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// FONDO ANIMADO — La IA REESCRIBE este motif por presentación.
// Es lo ÚNICO decorativo que cambia entre proyectos: elige íconos/formas/colores
// acordes al tema del proyecto (p. ej. íconos de pagos para una fintech, hojas
// para algo "eco", chips/engranajes para algo de hardware…) manteniendo:
//   • z-0 y pointer-events-none (siempre detrás del contenido)
//   • opacidades bajas (0.05–0.25) para no competir con el texto
//   • movimiento lento y en bucle (sensación calmada, estilo de la casa)
//
// Este es solo el motif POR DEFECTO (formas geométricas neutras).
// ─────────────────────────────────────────────────────────────────────────────
const SHAPES = [Circle, Square, Triangle, Hexagon]
const COLORS = ['text-brand', 'text-accent', 'text-brand-soft', 'text-brand-dark']

export default function AnimatedBackground() {
  const items = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        Shape: SHAPES[i % SHAPES.length],
        color: COLORS[i % COLORS.length],
        size: 26 + Math.random() * 44,
        // Distribución vertical uniforme para cubrir toda la pantalla con jitter
        top: `${(i * 4) + (Math.random() * 6 - 3)}%`,
        // Opacidad sutil directa en JS para evitar problemas de compilación de Tailwind
        opacity: 0.05 + (i % 4) * 0.04, // Da entre 0.05 y 0.17
        delay: -(i * 9 + Math.random() * 14),
        duration: 70 + Math.random() * 50,
        rotation: Math.random() * 90 - 45,
      })),
    [],
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map(({ id, Shape, color, size, top, opacity, delay, duration, rotation }) => (
        <motion.div
          key={id}
          className={`absolute ${color}`}
          style={{ top, left: 0, width: size, height: size, opacity }}
          initial={{ x: '-12vw', rotate: rotation }}
          animate={{ x: '112vw', rotate: rotation + 40 }}
          transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
        >
          <Shape className="w-full h-full" strokeWidth={1.4} />
        </motion.div>
      ))}
    </div>
  )
}
