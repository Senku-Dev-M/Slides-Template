import { motion } from 'framer-motion'
import { Brush, Cpu, GraduationCap, Languages } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import CodeBlock from '../shared/CodeBlock.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 11 — PROMPT ENGINEERING (I): el system prompt unificado "NeuroSynth".
// Split: 3 dominios + principios a la izquierda, fragmento del prompt a la derecha.
const DOMAINS = [
  { icon: Brush, t: 'Creative Brand Development', d: 'Naming, taglines, copy de alta conversión, voz de marca.' },
  { icon: Cpu, t: 'Visual Design Intelligence', d: 'Descripciones visuales, teoría del color, atributos de estilo.' },
  { icon: GraduationCap, t: 'Marketing Education & Strategy', d: 'Enseña conceptos con ejemplos del mundo real.' },
]

const promptSnippet = `UNIFIED_SYSTEM_PROMPT = """You are NeuroSynth — a
world-class, multilingual, multimodal AI assistant specialized
**exclusively** in marketing and branding.

### 🎯 Core Principles:
- **Always provide:**
  - A polished **creative output**
  - Clear and accurate **technical rationale**
  - Actionable and contextual **educational guidance**

### 📌 Output Structure (Always Follow This Format):
**Creative Output**
**Technical Breakdown**
**Educational Insight**

### ⚠️ Domain Scope:
You are strictly limited to **marketing and branding**..."""`

export default function PromptEngineeringSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="08 · Prompt Engineering"
        title="System prompt unificado · NeuroSynth"
        subtitle="Un único prompt de sistema define la identidad del asistente, sus 3 dominios de experiencia y una estructura de respuesta obligatoria en 3 partes."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {/* Izquierda 45% */}
        <div className="lg:col-span-2 space-y-[1.2vh]">
          <Card className="p-[1.4vw] border-l-4 border-brand" delay={0.2}>
            <h3 className="text-[0.8vw] font-display font-bold uppercase tracking-widest text-brand-dark mb-[1.2vh]">
              3 dominios interconectados
            </h3>
            <div className="space-y-[1vh]">
              {DOMAINS.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-[0.6vw]"
                >
                  <span className="mt-[0.2vh] shrink-0 w-[1.6vw] h-[1.6vw] rounded-lg bg-brand/10 text-brand-dark flex items-center justify-center">
                    <d.icon className="w-[0.95vw] h-[0.95vw]" />
                  </span>
                  <div>
                    <div className="text-[0.92vw] font-display font-bold text-ink">{d.t}</div>
                    <div className="text-[0.78vw] text-slate-600 leading-snug">{d.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
          <Card className="p-[1.3vw] border-l-4 border-accent bg-accent/5" delay={0.5}>
            <div className="flex items-center gap-[0.5vw]">
              <Languages className="w-[1.2vw] h-[1.2vw] text-accent-dark" />
              <span className="text-[0.92vw] font-display font-bold text-brand-deep">Multilingüe adaptativo</span>
            </div>
            <p className="text-[0.82vw] text-slate-600 leading-snug mt-[0.5vh]">
              Detecta el idioma del usuario y responde consistentemente, clarificando en consultas mixtas.
            </p>
          </Card>
        </div>

        {/* Derecha 55% — código */}
        <div className="lg:col-span-3">
          <CodeBlock
            file="MarketingIA/backend/prompts/templates.py:6-82"
            code={promptSnippet}
            delay={0.4}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-[1.2vh]"
          >
            <Evidence source="MarketingIA/backend/prompts/templates.py:6-82 · prompts/prompt_utils.py:11-58 (UnifiedPromptBuilder)" />
          </motion.div>
        </div>
      </div>
    </SlideShell>
  )
}
