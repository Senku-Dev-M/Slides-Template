import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import { Box, Arrow, Defs } from '../shared/diagrams.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 8 — FLUJO MULTIMODAL INTELIGENTE.
// Diagrama SVG del orquestador MultimodalService: clasifica la modalidad
// (texto/imagen/ambos) y genera una pareja coherente texto+imagen.
const branches = [
  { mod: 'text', desc: 'OpenRouter LLM genera copy, naming, estrategia', color: 'bg-brand/10 text-brand-dark border-brand/30' },
  { mod: 'image', desc: 'Gemini 2.0 genera logos, packaging, visuales', color: 'bg-accent/15 text-accent-dark border-accent/40' },
  { mod: 'both', desc: 'Texto que guía la imagen para una pareja coherente', color: 'bg-brand/10 text-brand-dark border-brand/30' },
]

export default function MultimodalFlowSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="05 · Orquestación"
        title="Flujo multimodal inteligente"
        subtitle="El MultimodalService analiza cada prompt, decide la modalidad de respuesta y orquesta texto e imagen en una salida coherente."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-[86vw] bg-white/95 rounded-2xl shadow-xl p-[1.4vw] border border-brand/15"
      >
        <svg viewBox="0 0 820 230" className="w-full h-auto">
          <Defs />
          {/* Prompt entrante */}
          <Box x={20} y={80} w={120} h={70} fill="url(#lavGrad)" stroke="#6a5acd" label="Prompt" sub="usuario" delay={0.2} fontSize={14} />

          {/* Determinación de modalidad */}
          <Box x={210} y={70} w={170} h={90} fill="url(#yellowGrad)" stroke="#00b4d8" label="_determine_modality" sub="clasifica intención" delay={0.45} fontSize={13} />

          {/* 3 ramas */}
          <Box x={470} y={10} w={130} h={55} fill="url(#lavGrad)" stroke="#6a5acd" label="Texto" delay={0.75} fontSize={13} />
          <Box x={470} y={87} w={130} h={55} fill="url(#lavGrad)" stroke="#6a5acd" label="Imagen" delay={0.85} fontSize={13} />
          <Box x={470} y={165} w={130} h={55} fill="url(#lavGrad)" stroke="#6a5acd" label="Ambos" delay={0.95} fontSize={13} />

          {/* Resultado */}
          <Box x={670} y={70} w={130} h={90} fill="url(#tealGrad)" stroke="#2d2370" label="PromptResult" sub="text + base64" delay={1.15} fontSize={13} />

          {/* Flechas */}
          <Arrow d="M140,115 C175,115 180,115 210,115" delay={0.4} />
          <Arrow d="M380,100 C420,60 430,37 470,37" delay={0.7} label="text" lx={425} ly={55} />
          <Arrow d="M380,115 C420,115 430,115 470,115" delay={0.8} label="image" lx={425} ly={108} />
          <Arrow d="M380,130 C420,165 430,192 470,192" delay={0.9} label="both" lx={425} ly={170} />
          <Arrow d="M600,37 C640,60 645,90 670,100" delay={1.0} />
          <Arrow d="M600,115 C635,115 640,115 670,115" delay={1.05} />
          <Arrow d="M600,192 C640,165 645,140 670,130" delay={1.1} />
        </svg>
      </motion.div>

      <div className="grid grid-cols-3 gap-[1.2vw] w-full max-w-[86vw] mt-[1.6vh]">
        {branches.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 + i * 0.1 }}
            className={`rounded-xl border px-[1.1vw] py-[1vh] ${b.color}`}
          >
            <div className="text-[0.8vw] font-display font-bold uppercase tracking-wide">{b.mod}</div>
            <div className="text-[0.78vw] leading-snug mt-[0.3vh]">{b.desc}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-[1.2vh]">
        <Evidence source="MarketingIA/backend/services/multimodal_service.py:72-253 (_determine_modality · process_prompt)" />
      </div>
    </SlideShell>
  )
}
