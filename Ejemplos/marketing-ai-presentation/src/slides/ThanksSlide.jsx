import { motion } from 'framer-motion'
import { Brain, MessageCircleQuestion, Sparkles } from 'lucide-react'
import SlideShell from '../shared/SlideShell.jsx'

// Diapositiva 15 — GRACIAS Y PREGUNTAS (cierre formal).
export default function ThanksSlide() {
  return (
    <SlideShell>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-[70vw]"
      >
        <motion.div
          initial={{ opacity: 0, y: -16, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
          className="inline-flex items-center justify-center w-[5vw] h-[5vw] rounded-2xl bg-gradient-to-br from-brand to-accent shadow-xl mb-[3vh]"
        >
          <Brain className="w-[2.6vw] h-[2.6vw] text-white" strokeWidth={1.6} />
        </motion.div>

        <h1 className="text-[5.5vw] font-black font-display leading-none">
          <span className="bg-gradient-to-r from-brand via-[#7c6cd6] to-accent bg-clip-text text-transparent">
            ¡Gracias!
          </span>
        </h1>

        <p className="mt-[1.5vh] text-[1.3vw] font-display font-bold text-ink/90">
          Preguntas y discusión
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-[3.5vh] inline-flex items-center gap-[0.6vw] bg-brand/10 border border-brand/25 text-brand-dark px-[1.4vw] py-[0.8vh] rounded-full text-[0.95vw] font-body"
        >
          <MessageCircleQuestion className="w-[1.1vw] h-[1.1vw]" />
          ¿Qué les gustaría profundizar de NeuroSynth?
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-[5vh] flex items-center justify-center gap-[1.4vw] text-[0.85vw] text-brand-dark/60 font-mono"
        >
          <Sparkles className="w-[1vw] h-[1vw]" />
          <span>CSAI-353 · Deep Learning · NeuroSynth</span>
        </motion.div>
      </motion.div>
    </SlideShell>
  )
}
