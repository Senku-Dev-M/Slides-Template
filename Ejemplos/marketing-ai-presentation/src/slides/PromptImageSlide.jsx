import { motion } from 'framer-motion'
import { ShieldAlert, ImageDown, FileJson } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import CodeBlock from '../shared/CodeBlock.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 12 — PROMPT ENGINEERING (II): imagen y control de dominio.
// Mecanismo DOMAIN_ERROR: el modelo rechaza peticiones fuera de marketing/branding.
const snippet = `# Composición del prompt con control de dominio
full_prompt = (
    f"{IMAGE_SYSTEM_PROMPT}\\n\\n"
    f"User request: {prompt}\\n\\n"
    "Generate the image AND provide a JSON metadata with:\\n"
    "- style_description: brief style analysis\\n"
    "- color_palette: main colors used\\n"
    "- usage_guidance: recommended applications\\n"
    "If the request is outside our domain, respond ONLY with 'DOMAIN_ERROR'"
)

text_response = self._extract_text(response)
if text_response and "DOMAIN_ERROR" in text_response:
    return None, "I specialize only in marketing and branding visuals..."`

const guards = [
  { icon: ShieldAlert, t: 'Control de dominio', d: 'Si la petición no es de branding/marketing, el modelo responde solo DOMAIN_ERROR y se rechaza.' },
  { icon: FileJson, t: 'Metadatos JSON', d: 'Cada imagen generada incluye style_description, color_palette y usage_guidance.' },
  { icon: ImageDown, t: 'Scope de imagen', d: 'Permite logos, identidad, packaging, anuncios; rechaza retratos, paisajes o arte abstracto.' },
]

export default function PromptImageSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="08 · Prompt Engineering"
        title="Imagen & control de dominio"
        subtitle="El IMAGE_SYSTEM_PROMPT restringe la generación a branding comercial y añade un mecanismo de auto-rechazo (DOMAIN_ERROR) para peticiones fuera de alcance."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {/* Izquierda 45% — mecanismos de seguridad */}
        <div className="lg:col-span-2 space-y-[1.2vh]">
          {guards.map((g, i) => (
            <Card key={i} delay={0.25 + i * 0.12} className="p-[1.3vw] border-l-4 border-accent bg-accent/5">
              <div className="flex items-center gap-[0.5vw] mb-[0.4vh]">
                <g.icon className="w-[1.2vw] h-[1.2vw] text-accent-dark" />
                <h3 className="text-[1vw] font-display font-bold text-ink">{g.t}</h3>
              </div>
              <p className="text-[0.82vw] text-slate-600 leading-snug">{g.d}</p>
            </Card>
          ))}
        </div>

        {/* Derecha 55% — código del mecanismo */}
        <div className="lg:col-span-3">
          <CodeBlock
            file="MarketingIA/backend/services/image_service.py:96-123"
            code={snippet}
            delay={0.4}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-[1.2vh]"
          >
            <Evidence source="MarketingIA/backend/prompts/templates.py:105-145 (IMAGE_SYSTEM_PROMPT) · image_service.py:96-123" />
          </motion.div>
        </div>
      </div>
    </SlideShell>
  )
}
