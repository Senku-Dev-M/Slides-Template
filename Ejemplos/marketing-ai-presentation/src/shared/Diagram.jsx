import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// ─────────────────────────────────────────────────────────────────────────────
// DIAGRAMA MERMAID EN VIVO — para flujos, secuencia, ER, clases, módulos, etc.
// Pasa el código Mermaid como `code`. Se renderiza en el navegador (sin generar
// imágenes). Para diagramas C4 usa PlantUML renderizado a PNG + <ImageSlide>,
// porque Mermaid no cubre C4 con la misma fidelidad (ver AGENTS.md).
//
// El `code` debe derivarse de la estructura REAL del proyecto, no inventarse.
// ─────────────────────────────────────────────────────────────────────────────
let mermaidPromise = null
function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((m) => {
      m.default.initialize({ startOnLoad: false, theme: 'neutral', securityLevel: 'loose' })
      return m.default
    })
  }
  return mermaidPromise
}

export default function Diagram({ code, delay = 0.2, className = '' }) {
  const ref = useRef(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    loadMermaid().then(async (mermaid) => {
      try {
        const id = `mmd-${Math.random().toString(36).slice(2)}`
        const { svg } = await mermaid.render(id, code.trim())
        if (!cancelled && ref.current) ref.current.innerHTML = svg
      } catch (e) {
        if (!cancelled) setError(e.message || String(e))
      }
    })
    return () => {
      cancelled = true
    }
  }, [code])

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`mermaid-host bg-white/95 rounded-2xl shadow-xl p-[2vw] flex items-center justify-center ${className}`}
    >
      {error ? (
        <pre className="font-mono text-[0.8vw] text-red-500 whitespace-pre-wrap">{error}</pre>
      ) : (
        <div ref={ref} className="w-full flex items-center justify-center" />
      )}
    </motion.div>
  )
}
