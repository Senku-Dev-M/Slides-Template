import { motion } from 'framer-motion'
import { Rocket, Trophy, AlertTriangle, Sparkles } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 14 — FUTUROS PASOS Y CONCLUSIONES.
// Dos columnas: logros alcanzados (con evidencia) a la izquierda,
// roadmap futuro (sin evidencia documentada → marcado honestamente) a la derecha.
const ACHIEVEMENTS = [
  'Arquitectura full-stack modular: FastAPI + React + Docker',
  'Orquestación multimodal inteligente con detección de modalidad',
  '8 modelos LLM integrados vía OpenRouter + Gemini 2.0',
  'Editor de imágenes IA con 5 transformaciones y historial',
  'Prompt engineering con control de dominio y filtros de seguridad',
]
const ROADMAP = [
  'Edición de nombre de sesión (input ya presente, deshabilitado)',
  'RAG sobre documentos de marca para respuestas más contextuales',
  'Fine-tuning de modelos con datos de marketing propios',
  'Streaming de respuestas y soporte multi-tenant',
]

export default function FutureSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="10 · Cierre"
        title="Conclusiones y futuros pasos"
        subtitle="Lo que NeuroSynth ya entrega hoy, y la dirección técnica para evolucionarlo."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1.6vw] w-full max-w-[88vw] mt-[1vh]">
        {/* Logros */}
        <Card className="p-[1.7vw] border-t-2 border-brand bg-green-50/40" delay={0.2}>
          <div className="flex items-center gap-[0.6vw] mb-[1.4vh]">
            <Trophy className="w-[1.4vw] h-[1.4vw] text-brand" />
            <h3 className="text-[1.2vw] font-display font-bold text-brand-deep">Logros alcanzados</h3>
            <span className="ml-auto text-[0.65vw] font-bold font-display uppercase tracking-wider px-[0.6vw] py-[0.3vh] rounded-full bg-green-100 text-green-700 border border-green-200">
              ✓ Completado
            </span>
          </div>
          <ul className="space-y-[1vh]">
            {ACHIEVEMENTS.map((a, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.09 }}
                className="flex items-start gap-[0.6vw]"
              >
                <span className="mt-[0.5vh] shrink-0 text-brand">
                  <Sparkles className="w-[0.9vw] h-[0.9vw]" />
                </span>
                <span className="text-[0.88vw] text-slate-700 leading-snug">{a}</span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-[1.3vh]">
            <Evidence source="csai-353-deep-learning-vault-1.wiki/home.md:119-126 (Key Differentiators) · código backend/" />
          </div>
        </Card>

        {/* Roadmap */}
        <Card className="p-[1.7vw] border-t-2 border-accent bg-amber-50/40" delay={0.4}>
          <div className="flex items-center gap-[0.6vw] mb-[1.4vh]">
            <Rocket className="w-[1.4vw] h-[1.4vw] text-accent-dark" />
            <h3 className="text-[1.2vw] font-display font-bold text-brand-deep">Roadmap futuro</h3>
            <span className="ml-auto text-[0.65vw] font-bold font-display uppercase tracking-wider px-[0.6vw] py-[0.3vh] rounded-full bg-amber-100 text-amber-700 border border-amber-200">
              ⚡ Propuesta
            </span>
          </div>
          <ul className="space-y-[1vh]">
            {ROADMAP.map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.09 }}
                className="flex items-start gap-[0.6vw]"
              >
                <span className="mt-[0.5vh] shrink-0 text-accent-dark">
                  <Rocket className="w-[0.85vw] h-[0.85vw]" />
                </span>
                <span className="text-[0.88vw] text-slate-700 leading-snug">{r}</span>
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-[1.3vh] flex items-start gap-[0.4vw]"
          >
            <AlertTriangle className="w-[0.85vw] h-[0.85vw] text-red-500/70 shrink-0 mt-[0.2vh]" />
            <Evidence
              source="Sin roadmap documentado en código ni wiki — puntos propuestos por el equipo"
              missing
              className="!text-[0.68vw]"
            />
          </motion.div>
        </Card>
      </div>
    </SlideShell>
  )
}
