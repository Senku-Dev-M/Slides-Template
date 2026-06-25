import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from './SlideShell.jsx'
import Evidence from './Evidence.jsx'

// Diapositiva de imagen a pantalla casi completa: ideal para CAPTURAS de la app
// en ejecución y para DIAGRAMAS ya renderizados a PNG (Mermaid, C4/PlantUML).
// `src` apunta a /public (p. ej. '/generados/login.png').
// `source` es la cita: comando/URL de la captura o el .puml/.mmd de origen.
export default function ImageSlide({ src, alt = '', title, section, caption, source }) {
  return (
    <SlideShell align={title ? 'top' : 'center'}>
      {title && <SlideHeader section={section} title={title} subtitle={caption} />}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex-1 min-h-0 w-full flex items-center justify-center"
      >
        <img
          src={src}
          alt={alt}
          className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl border border-brand/15 bg-white"
        />
      </motion.div>
      {!title && caption && (
        <p className="mt-[2vh] text-[1.1vw] font-display font-bold text-brand-deep">{caption}</p>
      )}
      {source && <Evidence source={source} className="mt-[1.5vh]" />}
    </SlideShell>
  )
}
