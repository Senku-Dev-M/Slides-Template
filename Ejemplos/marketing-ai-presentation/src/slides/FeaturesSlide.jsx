import { motion } from 'framer-motion'
import { MessageSquare, Image, Wand2, History, ShieldCheck, UserCog } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 9 — FEATURES / CAPACIDADES de la aplicación.
// Tarjetas ricas con badges de estado y bordes de acento por categoría.
const FEATURES = [
  {
    icon: MessageSquare,
    title: 'Generación de texto',
    desc: 'Copy, naming, taglines y estrategia de marca con 8 LLMs vía OpenRouter y respuesta estructurada en 3 partes.',
    badge: '✓ 8 modelos',
    tone: 'brand',
    src: 'services/text_service.py · openrouter_model_config.py',
  },
  {
    icon: Image,
    title: 'Generación de imágenes',
    desc: 'Logos, packaging, anuncios y sistemas de identidad visual generados con Gemini 2.0 Flash y devueltos en base64.',
    badge: '⚡ Gemini 2.0',
    tone: 'accent',
    src: 'services/image_service.py',
  },
  {
    icon: Wand2,
    title: 'Editor de imágenes IA',
    desc: '5 transformaciones Cloudinary: enhance, remove background, recolor, remove object y replace background, con historial y undo.',
    badge: '✓ 5 transformaciones',
    tone: 'brand',
    src: 'controllers/image_controller_cloudinary.py:41-47 · ImageEditorModal.tsx',
  },
  {
    icon: History,
    title: 'Chat con contexto',
    desc: 'ConversationManager mantiene historial y contexto de los últimos 3 mensajes por sesión para respuestas coherentes.',
    badge: '⚡ Sesiones',
    tone: 'accent',
    src: 'context/conversation_manager.py:108-126',
  },
  {
    icon: UserCog,
    title: 'Gestión de chats',
    desc: 'Creación, listado y recuperación del historial completo de conversaciones por usuario autenticado.',
    badge: '✓ CRUD chats',
    tone: 'brand',
    src: 'controllers/chat_controller.py · ChatSidebar.tsx',
  },
  {
    icon: ShieldCheck,
    title: 'Selección de modelo',
    desc: 'Dropdown en la UI para elegir entre modelos de texto o multimodales (con soporte de imagen) en tiempo real.',
    badge: '⚡ Switch en vivo',
    tone: 'accent',
    src: 'pages/ChatPage.tsx:18-52 (MODEL_INFO)',
  },
]

const toneBorder = { brand: 'border-t-2 border-brand', accent: 'border-t-2 border-accent' }
const toneBadge = {
  brand: 'bg-brand/10 text-brand-dark border-brand/30',
  accent: 'bg-accent/15 text-accent-dark border-accent/40',
}

export default function FeaturesSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="06 · Features"
        title="Capacidades de la aplicación"
        subtitle="Seis funcionalidades centrales que cubren todo el ciclo: generar, editar, conversar y gestionar contenido de marca."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.3vw] w-full max-w-[90vw] mt-[1vh]">
        {FEATURES.map((f, i) => (
          <Card
            key={i}
            delay={0.2 + i * 0.09}
            className={`p-[1.4vw] ${toneBorder[f.tone]}`}
          >
            <div className="flex items-start justify-between mb-[0.9vh]">
              <span className={`w-[2.2vw] h-[2.2vw] rounded-xl flex items-center justify-center border ${toneBadge[f.tone]}`}>
                <f.icon className="w-[1.2vw] h-[1.2vw]" />
              </span>
              <span className={`text-[0.62vw] font-bold font-display px-[0.6vw] py-[0.3vh] rounded-full border ${toneBadge[f.tone]}`}>
                {f.badge}
              </span>
            </div>
            <h3 className="text-[1.05vw] font-display font-bold text-ink mb-[0.5vh]">{f.title}</h3>
            <p className="text-[0.82vw] text-slate-600 leading-snug mb-[0.8vh]">{f.desc}</p>
            <p className="text-[0.66vw] font-mono text-brand-dark/50 truncate">{f.src}</p>
          </Card>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95 }}
        className="mt-[1.4vh]"
      >
        <Evidence source="MarketingIA/backend/controllers/ · frontend/src/pages/ChatPage.tsx · ImageEditorModal.tsx" />
      </motion.div>
    </SlideShell>
  )
}
