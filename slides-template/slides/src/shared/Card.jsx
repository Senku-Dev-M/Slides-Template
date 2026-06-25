import { motion } from 'framer-motion'

// Tarjeta con la animación de entrada de la casa. Úsala para agrupar
// contenido (texto, listas, métricas) sobre el fondo animado.
export default function Card({ children, className = '', delay = 0, x = 0, y = 24 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  )
}
