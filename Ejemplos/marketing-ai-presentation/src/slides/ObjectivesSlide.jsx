import { motion } from 'framer-motion'
import { PenTool, Layers, Compass, Shuffle, Plug } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 3 — OBJETIVOS Y ALCANCE.
// Cinco objetivos generales del proyecto en tarjetas ricas (badges + iconos).
const OBJECTIVES = [
  {
    icon: PenTool,
    title: 'Generación de contenido',
    desc: 'Producir marketing coherente, persuasivo y alineado a la marca en múltiples formatos.',
    badge: 'Núcleo',
    tone: 'brand',
  },
  {
    icon: Layers,
    title: 'Interacción multimodal',
    desc: 'Procesar entradas combinadas de imagen + texto para generar salidas visuales o textuales.',
    badge: 'Texto + Imagen',
    tone: 'accent',
  },
  {
    icon: Compass,
    title: 'Asistencia estratégica',
    desc: 'Facilitar el desarrollo completo de estrategia de marca, del naming a la ejecución.',
    badge: 'End-to-end',
    tone: 'brand',
  },
  {
    icon: Shuffle,
    title: 'Flexibilidad de modelos',
    desc: 'Soportar experimentación con LLMs propietarios y de código abierto (model-agnostic).',
    badge: '8 modelos',
    tone: 'accent',
  },
  {
    icon: Plug,
    title: 'Diseño API-First',
    desc: 'Habilitar integración con diversos clientes: web, móvil y escritorio.',
    badge: 'REST',
    tone: 'brand',
  },
]

const toneMap = {
  brand: 'bg-brand/10 text-brand-dark border-brand/30',
  accent: 'bg-accent/15 text-accent-dark border-accent/40',
}

export default function ObjectivesSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="02 · Alcance"
        title="Objetivos generales del proyecto"
        subtitle="Cinco pilares que definen qué hace NeuroSynth y cómo entrega valor al usuario de marketing."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.4vw] w-full max-w-[88vw] mt-[1vh]">
        {OBJECTIVES.map((o, i) => (
          <Card
            key={i}
            delay={0.2 + i * 0.1}
            className={`p-[1.6vw] border-l-4 ${i === 4 ? 'lg:col-start-2' : ''} ${
              o.tone === 'brand' ? 'border-brand' : 'border-accent'
            }`}
          >
            <div className="flex items-center justify-between mb-[1vh]">
              <span className={`w-[2.4vw] h-[2.4vw] rounded-xl flex items-center justify-center border ${toneMap[o.tone]}`}>
                <o.icon className="w-[1.3vw] h-[1.3vw]" />
              </span>
              <span className={`text-[0.7vw] font-bold font-display uppercase tracking-wider px-[0.7vw] py-[0.3vh] rounded-full border ${toneMap[o.tone]}`}>
                {o.badge}
              </span>
            </div>
            <h3 className="text-[1.15vw] font-display font-bold text-ink mb-[0.6vh]">{o.title}</h3>
            <p className="text-[0.88vw] text-slate-600 leading-snug">{o.desc}</p>
          </Card>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-[2vh]"
      >
        <Evidence source="csai-353-deep-learning-vault-1.wiki/home.md:23-30 (General Objectives)" />
      </motion.div>
    </SlideShell>
  )
}
