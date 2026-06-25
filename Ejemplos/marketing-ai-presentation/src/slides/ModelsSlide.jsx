import { motion } from 'framer-motion'
import { Type, Image as ImageIcon } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 10 — MODELOS IA INTEGRADOS.
// Clasificación real de los 8 modelos OpenRouter (texto vs multimodal) + Gemini imagen.
const TEXT_MODELS = [
  { name: 'DeepSeek R1', provider: 'DeepSeek', note: '671B · razonamiento avanzado' },
  { name: 'Devstral Small', provider: 'Mistral', note: '24B · código + texto · 128k ctx' },
  { name: 'Nemotron Ultra 253B', provider: 'NVIDIA', note: 'reasoning + RAG · 128k' },
]
const MM_MODELS = [
  { name: 'Llama 4 Maverick', provider: 'Meta', note: '1M token ctx · texto + imagen' },
  { name: 'Llama 4 Scout', provider: 'Meta', note: 'multimodal instruction-tuned' },
  { name: 'Mistral 24B Instruct', provider: 'Mistral', note: 'reasoning interactivo' },
  { name: 'Gemini 2.0 Flash', provider: 'Google', note: 'multimodal rápido · default' },
  { name: 'Qwen 2.5 VL 72B', provider: 'Qwen', note: 'análisis visual experto' },
]

function ModelRow({ icon: Icon, name, provider, note, i, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + i * 0.07 }}
      className="flex items-center gap-[0.7vw] px-[1vw] py-[0.9vh] rounded-lg bg-white/60 border border-brand/10"
    >
      <Icon className={`w-[1.1vw] h-[1.1vw] shrink-0 ${accent ? 'text-accent-dark' : 'text-brand'}`} />
      <div className="flex-1 min-w-0">
        <div className="text-[0.92vw] font-display font-bold text-ink truncate">{name}</div>
        <div className="text-[0.72vw] text-slate-500 truncate">{note}</div>
      </div>
      <span className={`text-[0.68vw] font-mono px-[0.5vw] py-[0.2vh] rounded ${accent ? 'bg-accent/15 text-accent-dark' : 'bg-brand/10 text-brand-dark'}`}>
        {provider}
      </span>
    </motion.div>
  )
}

export default function ModelsSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="07 · Modelos IA"
        title="Modelos de lenguaje integrados"
        subtitle="8 modelos OpenRouter (texto y multimodales) + Gemini 2.0 Flash para generación de imagen, todos accesibles desde la interfaz."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1.6vw] w-full max-w-[88vw] mt-[1vh]">
        <Card className="p-[1.5vw] border-l-4 border-brand" delay={0.2}>
          <div className="flex items-center gap-[0.6vw] mb-[1.2vh]">
            <Type className="w-[1.4vw] h-[1.4vw] text-brand" />
            <h3 className="text-[1.15vw] font-display font-bold text-brand-deep">Solo texto</h3>
            <span className="ml-auto text-[0.7vw] font-mono text-slate-400">3 modelos</span>
          </div>
          <div className="space-y-[0.7vh]">
            {TEXT_MODELS.map((m, i) => (
              <ModelRow key={i} {...m} i={i} icon={Type} />
            ))}
          </div>
        </Card>

        <Card className="p-[1.5vw] border-l-4 border-accent" delay={0.35}>
          <div className="flex items-center gap-[0.6vw] mb-[1.2vh]">
            <ImageIcon className="w-[1.4vw] h-[1.4vw] text-accent-dark" />
            <h3 className="text-[1.15vw] font-display font-bold text-brand-deep">Multimodales (imagen)</h3>
            <span className="ml-auto text-[0.7vw] font-mono text-slate-400">5 modelos</span>
          </div>
          <div className="space-y-[0.7vh]">
            {MM_MODELS.map((m, i) => (
              <ModelRow key={i} {...m} i={i} icon={ImageIcon} accent />
            ))}
          </div>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-[1.4vh] w-full max-w-[88vw]"
      >
        <Card className="p-[1vw] bg-brand-deep text-white flex items-center justify-center gap-[1.5vw] text-center" delay={0.7}>
          <span className="text-[0.95vw]">Imagen generada por <strong className="text-accent">Gemini 2.0 Flash</strong> (gemini-2.0-flash-preview-image-generation)</span>
        </Card>
      </motion.div>

      <div className="mt-[1.2vh]">
        <Evidence source="MarketingIA/backend/models/openrouter_model_config.py:23-82 (SUPPORTED_MODELS)" />
      </div>
    </SlideShell>
  )
}
