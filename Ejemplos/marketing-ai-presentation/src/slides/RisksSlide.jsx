import { motion } from 'framer-motion'
import { ShieldCheck, Eraser, Lock, FolderX, Ban } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import CodeBlock from '../shared/CodeBlock.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 13 — MITIGACIÓN DE RIESGOS.
// Doble columna: 5 mecanismos de seguridad a la izquierda + código del filtro a la derecha.
const MECHANISMS = [
  { icon: Ban, t: 'Filtro de contenido inseguro', d: 'Lista de palabras clave bloqueadas (NSFW, violencia, drogas) revisada antes de generar.', tone: 'brand', src: 'utils/filters.py:29-66' },
  { icon: Eraser, t: 'Limpieza de <think>', d: 'Elimina bloques de razonamiento interno del modelo antes de devolver la respuesta.', tone: 'accent', src: 'utils/filters.py:5-26' },
  { icon: FolderX, t: 'Control de dominio', d: 'DOMAIN_ERROR rechaza peticiones fuera de marketing/branding en texto e imagen.', tone: 'brand', src: 'templates.py · image_service.py' },
  { icon: Lock, t: 'Autenticación JWT', d: 'HTTPBearer en backend + ProtectedRoute en frontend; token obligatorio en cada endpoint.', tone: 'accent', src: 'auth_service.py:177 · ProtectedRoute.tsx' },
  { icon: ShieldCheck, t: 'Validación de modelos', d: 'Sólo modelos de la whitelist (SUPPORTED_MODELS) pueden invocarse; validación de soporte de imagen.', tone: 'brand', src: 'text_service.py:64-77' },
]

const filterSnippet = `unsafe_keywords = [
    "nude", "naked", "sexual", "porn", "violence",
    "kill", "racist", "hate", "illegal", "drugs", "nsfw",
]

def check_content_safety(prompt: str) -> Optional[str]:
    prompt_lower = prompt.lower()
    for keyword in unsafe_keywords:
        if keyword in prompt_lower:
            return f"Prompt contains restricted content: {keyword}"
    return None

def clean_llm_response(text: str) -> str:
    # Elimina bloques <think>...</think> del modelo
    text = re.sub(r"<think>.*?</think>", "", text, flags=re.DOTALL)
    return text.strip()`

const toneMap = {
  brand: 'border-l-brand',
  accent: 'border-l-accent',
}

export default function RisksSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="09 · Mitigación"
        title="Mitigación de riesgos y seguridad"
        subtitle="Cinco capas de defensa aplicadas en backend y frontend para acotar el dominio, filtrar contenido dañino y proteger los endpoints."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {/* Izquierda 50% — mecanismos */}
        <div className="lg:col-span-3 space-y-[1vh]">
          {MECHANISMS.map((m, i) => (
            <Card key={i} delay={0.2 + i * 0.08} className={`p-[1.1vw] border-l-4 ${toneMap[m.tone]}`}>
              <div className="flex items-center gap-[0.8vw]">
                <span className={`shrink-0 w-[2vw] h-[2vw] rounded-lg flex items-center justify-center border ${m.tone === 'brand' ? 'bg-brand/10 text-brand-dark border-brand/30' : 'bg-accent/15 text-accent-dark border-accent/40'}`}>
                  <m.icon className="w-[1.1vw] h-[1.1vw]" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-[0.5vw]">
                    <h3 className="text-[0.98vw] font-display font-bold text-ink">{m.t}</h3>
                    <span className="text-[0.62vw] font-mono text-brand-dark/50 shrink-0">{m.src}</span>
                  </div>
                  <p className="text-[0.8vw] text-slate-600 leading-snug">{m.d}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Derecha 50% — código del filtro */}
        <div className="lg:col-span-2">
          <CodeBlock
            file="MarketingIA/backend/utils/filters.py:5-66"
            code={filterSnippet}
            delay={0.4}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-[1.2vh]"
          >
            <Evidence source="MarketingIA/backend/utils/filters.py · auth_service.py:177-212 · ProtectedRoute.tsx:19-25" />
          </motion.div>
        </div>
      </div>
    </SlideShell>
  )
}
