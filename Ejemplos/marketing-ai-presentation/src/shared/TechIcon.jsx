import { useState } from 'react'
import { motion } from 'framer-motion'

// ─────────────────────────────────────────────────────────────────────────────
// TechIcon — chip de tecnología con su logo oficial (Devicon / Simple Icons).
// `name`  → slug del icono en la CDN de Devicon.
// `slug`  → slug alternativo en cdn.simpleicons.org (opcional).
// `color` → color hexadecimal para Simple Icons (sin '#').
// Si la imagen falla al cargar, muestra la inicial del nombre como fallback.
// ─────────────────────────────────────────────────────────────────────────────
export default function TechIcon({ name, devicon, simpleSlug, simpleColor = '6a5acd', label }) {
  const [failed, setFailed] = useState(false)
  const initial = (label || name).charAt(0).toUpperCase()

  const src = devicon
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${devicon}/${devicon}-original.svg`
    : `https://cdn.simpleicons.org/${simpleSlug}/${simpleColor}`

  return (
    <motion.div
      whileHover={{ x: 3 }}
      className="group inline-flex items-center gap-[0.6vw] bg-white/90 border border-brand/15 rounded-xl px-[0.9vw] py-[0.6vh] shadow-sm hover:shadow-md hover:border-brand/40 transition-all"
    >
      <span className="w-[1.5vw] h-[1.5vw] flex items-center justify-center shrink-0">
        {failed ? (
          <span className="font-display font-black text-[1vw] text-brand-dark">{initial}</span>
        ) : (
          <img
            src={src}
            alt={label || name}
            className="w-full h-full object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <span className="text-[0.85vw] font-display font-bold text-ink">{label || name}</span>
    </motion.div>
  )
}
