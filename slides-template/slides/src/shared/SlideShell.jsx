import { motion } from 'framer-motion'

// Contenedor estándar de una diapositiva: centra el contenido, aplica el
// padding consistente y el z-index correcto por encima del fondo animado.
// Úsalo como envoltura de TODA diapositiva para mantener el estilo uniforme.
export default function SlideShell({ children, className = '', align = 'center' }) {
  const alignment = align === 'top' ? 'justify-start pt-[8vh]' : 'justify-center'
  return (
    <section
      className={`relative z-10 w-full h-full flex flex-col items-center ${alignment} px-[6vw] pb-[8vh] ${className}`}
    >
      {children}
    </section>
  )
}

// Encabezado estándar: etiqueta de sección + título + subtítulo, con la
// animación de entrada de la casa.
export function SlideHeader({ section, title, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-[2.5vh] z-10 ${className}`}>
      {section && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-[0.6vw] bg-brand/10 border border-brand/25 text-brand-dark px-[1.2vw] py-[0.5vh] rounded-full text-[0.85vw] font-bold font-display uppercase tracking-widest"
        >
          {section}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-[2.6vw] font-black font-display text-brand-deep mt-[1vh] leading-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-[1.05vw] text-slate-600 max-w-[62vw] mx-auto mt-[0.8vh] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
