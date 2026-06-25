import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import CodeBlock from '../shared/CodeBlock.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 7 — ARQUITECTURA POR CAPAS DEL BACKEND.
// Split: capas explicativas a la izquierda, registro de routers (main.py) a la derecha.
const LAYERS = [
  { layer: 'Controllers', desc: 'Endpoints REST: /text, /image, /process-multimodal, /chats, /image-processing', tone: 'brand' },
  { layer: 'Services', desc: 'Lógica de negocio: llamadas a OpenRouter, Gemini y Cloudinary', tone: 'accent' },
  { layer: 'Context', desc: 'ConversationManager: historial y contexto por sesión', tone: 'brand' },
  { layer: 'Models · Prompts · Utils', desc: 'Schemas Pydantic, plantillas de prompt y filtros', tone: 'accent' },
]

const mainSnippet = `API_PREFIX = "/api/v1"

app.include_router(auth_controller.router, prefix=API_PREFIX)
app.include_router(text_controller.router, prefix=API_PREFIX)
app.include_router(image_controller.router, prefix=API_PREFIX)
app.include_router(multimodal_controller.router, prefix=API_PREFIX)
app.include_router(openrouter_controller.router, prefix=API_PREFIX)
app.include_router(chat_controller.router, prefix=API_PREFIX)
app.include_router(system_prompt_controller.router, prefix=API_PREFIX)
app.include_router(image_controller_cloudinary.router, prefix=API_PREFIX)`

const toneMap = {
  brand: 'border-l-brand bg-brand/5',
  accent: 'border-l-accent bg-accent/8',
}

export default function BackendLayersSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="04 · Arquitectura"
        title="Backend por capas (FastAPI)"
        subtitle="Separación de responsabilidades: cada capa delega hacia abajo. El entry-point registra 8 routers bajo el prefijo /api/v1."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {/* Izquierda 45% — capas */}
        <div className="lg:col-span-2 space-y-[1.2vh]">
          {LAYERS.map((l, i) => (
            <Card
              key={i}
              delay={0.25 + i * 0.12}
              className={`p-[1.3vw] border-l-4 ${toneMap[l.tone]}`}
            >
              <div className="flex items-baseline justify-between mb-[0.4vh]">
                <h3 className="text-[1.05vw] font-display font-bold text-ink">{l.layer}</h3>
                <span className="text-[0.65vw] font-mono text-slate-400">L{i + 1}</span>
              </div>
              <p className="text-[0.85vw] text-slate-600 leading-snug">{l.desc}</p>
            </Card>
          ))}
        </div>

        {/* Derecha 55% — código */}
        <div className="lg:col-span-3">
          <CodeBlock
            file="MarketingIA/backend/main.py:60-70"
            code={mainSnippet}
            delay={0.4}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-[1.2vh]"
          >
            <Evidence source="MarketingIA/backend/main.py:60-70 · estructura de carpetas backend/" />
          </motion.div>
        </div>
      </div>
    </SlideShell>
  )
}
