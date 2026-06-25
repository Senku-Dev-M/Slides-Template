import { motion } from 'framer-motion'
import SlideShell from '../shared/SlideShell.jsx'

// Diapositiva de PORTADA de ejemplo. La IA la reemplaza con los datos reales
// del proyecto (título, equipo, materia…) tomados del brief y las fuentes.
// Sirve, además, para verificar que la plantilla arranca correctamente.
export default function TitleSlide() {
  return (
    <SlideShell>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-block bg-brand/10 border border-brand/25 text-brand-dark px-[1.4vw] py-[0.6vh] rounded-full text-[0.95vw] font-bold font-display uppercase tracking-widest">
          Slides as Code
        </span>
        <h1 className="mt-[3vh] text-[4.5vw] font-black font-display text-brand-deep leading-none">
          Título del Proyecto
        </h1>
        <p className="mt-[2vh] text-[1.4vw] text-slate-600 font-body">
          Plantilla lista — edita el <code className="font-mono text-brand-dark">brief.md</code> y
          pide a la IA que lea <code className="font-mono text-brand-dark">AGENTS.md</code> en la raíz.
        </p>
        <p className="mt-[4vh] text-[0.95vw] text-brand-dark/60 font-mono">
          ← / → para navegar · espacio avanza · Home / End extremos
        </p>
      </motion.div>
    </SlideShell>
  )
}
