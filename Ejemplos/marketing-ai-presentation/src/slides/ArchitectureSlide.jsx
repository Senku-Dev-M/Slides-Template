import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import { Box, Arrow, Defs } from '../shared/diagrams.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 6 — ARQUITECTURA GENERAL del sistema.
// Diagrama SVG a medida: Cliente React → API FastAPI → 3 servicios IA + 2 de persistencia.
export default function ArchitectureSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="04 · Arquitectura"
        title="Arquitectura general del sistema"
        subtitle="Comunicación cliente-servidor: el frontend React consume una API FastAPI que orquesta los modelos de IA y los servicios de datos."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-[90vw] bg-white/95 rounded-2xl shadow-xl p-[1.5vw] border border-brand/15"
      >
        <svg viewBox="0 0 820 380" className="w-full h-auto">
          <Defs />

          {/* Capa 1: Cliente */}
          <Box x={30} y={150} w={140} h={90} fill="url(#lavGrad)" stroke="#6a5acd" label="React SPA" sub="TypeScript · Vite" delay={0.2} />

          {/* Capa 2: API FastAPI */}
          <Box x={260} y={140} w={150} h={110} fill="url(#yellowGrad)" stroke="#00b4d8" label="FastAPI" sub="REST · /api/v1" delay={0.45} />

          {/* Capa 3: Servicios IA */}
          <Box x={500} y={20} w={140} h={70} fill="url(#lavGrad)" stroke="#6a5acd" label="OpenRouter" sub="8 LLMs" delay={0.7} />
          <Box x={500} y={110} w={140} h={70} fill="url(#lavGrad)" stroke="#6a5acd" label="Gemini 2.0" sub="Texto + Imagen" delay={0.8} />
          <Box x={500} y={200} w={140} h={70} fill="url(#lavGrad)" stroke="#6a5acd" label="Cloudinary" sub="Edición IA" delay={0.9} />

          {/* Capa 4: Persistencia */}
          <Box x={700} y={60} w={100} h={60} fill="url(#tealGrad)" stroke="#2d2370" label="Supabase" sub="Auth + Storage" delay={1.0} fontSize={12} subSize={9} />
          <Box x={700} y={160} w={100} h={60} fill="url(#tealGrad)" stroke="#2d2370" label="MongoDB" sub="Chats · Users" delay={1.1} fontSize={12} subSize={9} />

          {/* Flechas cliente → API */}
          <Arrow d="M170,195 C210,195 220,195 260,195" delay={0.6} label="fetch · Bearer JWT" lx={215} ly={185} />
          <Arrow d="M260,210 C220,210 215,210 175,210" delay={0.65} color="#00b4d8" dash label="JSON + base64" lx={215} ly={228} />

          {/* Flechas API → servicios IA */}
          <Arrow d="M410,160 C450,130 460,80 500,55" delay={0.85} label="texto" lx={455} ly={95} />
          <Arrow d="M410,195 C450,195 460,145 500,145" delay={0.9} />
          <Arrow d="M410,230 C450,250 460,235 500,235" delay={0.95} label="imagen" lx={455} ly={262} />

          {/* Flechas API → persistencia */}
          <Arrow d="M410,180 C520,120 600,95 700,90" delay={1.05} color="#2d2370" dash />
          <Arrow d="M410,225 C520,210 600,195 700,190" delay={1.1} color="#2d2370" dash />

          {/* Etiqueta de flujo */}
          <text x={410} y={350} textAnchor="middle" fill="#5b5680" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            ── flujo síncrono (HTTP)    ┄┄ async / almacenamiento
          </text>
        </svg>
      </motion.div>

      <div className="mt-[1.4vh]">
        <Evidence source="MarketingIA/backend/main.py:43-70 (CORS + routers) · frontend/src/lib/apiClient.ts:37" />
      </div>
    </SlideShell>
  )
}
