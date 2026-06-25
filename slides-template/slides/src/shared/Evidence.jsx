import { motion } from 'framer-motion'
import { FileCode2 } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// CITA DE FUENTE — el pilar de la regla "cero invención".
// Muestra de forma discreta DE DÓNDE salió la información de la diapositiva.
// `source` debe ser una referencia verificable real, p. ej.:
//   "proyecto/src/auth/AuthService.kt:42"
//   "fuentes/wiki/arquitectura.md"
//   "captura: npm run dev → /login"
// Si un punto NO tiene respaldo en las fuentes, NO se inventa: usa
// <Evidence source="sin evidencia en las fuentes" missing /> y deja claro el hueco.
// ─────────────────────────────────────────────────────────────────────────────
export default function Evidence({ source, missing = false, delay = 0.8, className = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className={`inline-flex items-center gap-[0.4vw] font-mono text-[0.72vw] ${
        missing ? 'text-red-500/80' : 'text-brand-dark/60'
      } ${className}`}
    >
      <FileCode2 className="w-[0.9vw] h-[0.9vw] shrink-0" strokeWidth={1.8} />
      {missing ? '⚠ ' : ''}
      {source}
    </motion.span>
  )
}
