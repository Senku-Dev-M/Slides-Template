import { motion } from 'framer-motion'
import { Sparkles, Brain, Image, MessageSquare } from 'lucide-react'
import SlideShell from '../shared/SlideShell.jsx'

// Diapositiva 1 — PORTADA.
// Identidad: NeuroSynth, asistente multimodal de marketing/branding con LLMs.
// Evidencia: nombre extraído de backend/prompts/templates.py:6 y ChatPage.tsx:271.
export default function TitleSlide() {
  const icons = [
    { Icon: Brain, delay: 0.5, x: '8vw', y: '24vh' },
    { Icon: MessageSquare, delay: 0.7, x: '88vw', y: '30vh' },
    { Icon: Image, delay: 0.9, x: '12vw', y: '68vh' },
    { Icon: Sparkles, delay: 1.1, x: '86vw', y: '64vh' },
  ]
  return (
    <SlideShell>
      {/* Iconos decorativos flotantes de la marca */}
      {icons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute text-brand/25"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay, duration: 0.6 }}
        >
          <Icon className="w-[3.2vw] h-[3.2vw]" strokeWidth={1.2} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-[70vw]"
      >
        <span className="inline-flex items-center gap-[0.6vw] bg-brand/10 border border-brand/30 text-brand-dark px-[1.4vw] py-[0.7vh] rounded-full text-[0.95vw] font-bold font-display uppercase tracking-widest">
          <Sparkles className="w-[1vw] h-[1vw]" /> Proyecto Deep Learning
        </span>

        <h1 className="mt-[3.5vh] text-[5vw] font-black font-display leading-none">
          <span className="bg-gradient-to-r from-brand via-[#7c6cd6] to-accent bg-clip-text text-transparent">
            NeuroSynth
          </span>
        </h1>

        <p className="mt-[1vh] text-[1.7vw] font-display font-bold text-ink/90">
          Asistente Multimodal de Marketing &amp; Branding con LLMs
        </p>

        <p className="mt-[2.5vh] text-[1.05vw] text-slate-600 font-body max-w-[52vw] mx-auto leading-relaxed">
          Una plataforma full-stack de IA generativa que combina procesamiento de
          lenguaje natural, generación de imágenes y edición visual en una sola
          herramienta para creadores, emprendedores y pequeñas marcas.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-[4.5vh] flex items-center justify-center gap-[1.4vw] text-[0.9vw] text-brand-dark/70 font-mono"
        >
          <span>CSAI-353 · Deep Learning</span>
          <span className="w-[0.3vw] h-[0.3vw] rounded-full bg-brand/40" />
          <span>FastAPI + React + OpenRouter + Gemini</span>
        </motion.div>
      </motion.div>
    </SlideShell>
  )
}
