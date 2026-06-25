import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import TechIcon from '../shared/TechIcon.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 4 — STACK TECNOLÓGICO: BACKEND & IA.
// Chips con logos oficiales agrupados por categoría (Lenguaje/Framework, IA/ML, Datos/Servicios).
const GROUPS = [
  {
    cat: 'Lenguaje & Framework',
    techs: [
      { label: 'Python 3.11', devicon: 'python' },
      { label: 'FastAPI', devicon: 'fastapi' },
      { label: 'Uvicorn', simpleSlug: 'uvicorn', simpleColor: '6a5acd' },
    ],
  },
  {
    cat: 'IA & Modelos',
    techs: [
      { label: 'OpenRouter', simpleSlug: 'openrouter', simpleColor: '6a5acd' },
      { label: 'Google Gemini', simpleSlug: 'googlegemini', simpleColor: '00d4ff' },
      { label: 'Google GenAI', devicon: 'google' },
    ],
  },
  {
    cat: 'Almacenamiento & Auth',
    techs: [
      { label: 'MongoDB', devicon: 'mongodb' },
      { label: 'Supabase', simpleSlug: 'supabase', simpleColor: '6a5acd' },
      { label: 'Cloudinary', simpleSlug: 'cloudinary', simpleColor: '00d4ff' },
    ],
  },
]

export default function StackBackendSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="03 · Stack"
        title="Backend & Inteligencia Artificial"
        subtitle="API Python construida con FastAPI que orquesta múltiples LLMs vía OpenRouter y Gemini para generación de texto e imagen."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {GROUPS.map((g, gi) => (
          <motion.div
            key={gi}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + gi * 0.15 }}
          >
            <Card className="p-[1.6vw] h-full border-t-2 border-brand" delay={0.25 + gi * 0.15}>
              <h3 className="text-[0.78vw] font-display font-bold uppercase tracking-widest text-brand-dark mb-[1.4vh]">
                {g.cat}
              </h3>
              <div className="flex flex-wrap gap-[0.7vw]">
                {g.techs.map((t, ti) => (
                  <TechIcon key={ti} {...t} />
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-[2.2vh] w-full max-w-[90vw]"
      >
        <Card className="p-[1.4vw] bg-brand-deep text-white" delay={0.8}>
          <div className="flex flex-wrap items-center justify-around gap-[1.5vw] text-center">
            {[
              { n: '3.11', l: 'Python (slim)' },
              { n: '8', l: 'modelos LLM' },
              { n: '3', l: 'servicios IA' },
              { n: 'FastAPI', l: 'framework' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-[1.8vw] font-black font-display bg-gradient-to-r from-brand-soft to-accent bg-clip-text text-transparent">{s.n}</div>
                <div className="text-[0.78vw] font-mono text-brand-soft/80 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <div className="mt-[1.6vh]">
        <Evidence source="MarketingIA/backend/requirements.txt · MarketingIA/Dockerfile.backend:1" />
      </div>
    </SlideShell>
  )
}
