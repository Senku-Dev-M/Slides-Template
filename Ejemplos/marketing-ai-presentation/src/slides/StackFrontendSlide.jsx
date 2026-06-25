import { motion } from 'framer-motion'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import TechIcon from '../shared/TechIcon.jsx'
import CodeBlock from '../shared/CodeBlock.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 5 — STACK TECNOLÓGICO: FRONTEND & INFRAESTRUCTURA.
// Split layout: chips a la izquierda, snippet de docker-compose a la derecha.
const FRONT = [
  { label: 'React 19', devicon: 'react' },
  { label: 'TypeScript', devicon: 'typescript' },
  { label: 'Vite', devicon: 'vitejs' },
  { label: 'Tailwind CSS', devicon: 'tailwindcss' },
  { label: 'Framer Motion', simpleSlug: 'framer', simpleColor: '6a5acd' },
  { label: 'React Router', simpleSlug: 'reactrouter', simpleColor: '00d4ff' },
]
const INFRA = [
  { label: 'Docker', devicon: 'docker' },
  { label: 'Nginx / Serve', simpleSlug: 'nginx', simpleColor: '009639' },
  { label: 'Node 20', devicon: 'nodejs' },
  { label: 'Supabase JS', simpleSlug: 'supabase', simpleColor: '6a5acd' },
]

const composeSnippet = `services:
  backend:
    build: { context: ., dockerfile: Dockerfile.backend }
    ports: ["8000:8000"]
    volumes: [./backend:/app/backend]

  frontend:
    build: { context: ./frontend, dockerfile: ../Dockerfile.frontend }
    ports: ["8080:8080"]
    volumes: [./frontend:/app/frontend]`

export default function StackFrontendSlide() {
  return (
    <SlideShell align="top">
      <SlideHeader
        section="03 · Stack"
        title="Frontend & Infraestructura"
        subtitle="SPA en React + TypeScript con UI de chat en tiempo real, desplegada en contenedores Docker orquestados con Compose."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.6vw] w-full max-w-[90vw] mt-[1vh]">
        {/* Izquierda 60% — chips de frontend e infra */}
        <div className="lg:col-span-3 space-y-[1.4vh]">
          <Card className="p-[1.5vw] border-l-4 border-brand" delay={0.2}>
            <h3 className="text-[0.8vw] font-display font-bold uppercase tracking-widest text-brand-dark mb-[1.2vh]">
              Interfaz (Frontend)
            </h3>
            <div className="flex flex-wrap gap-[0.6vw]">
              {FRONT.map((t, i) => (
                <TechIcon key={i} {...t} />
              ))}
            </div>
          </Card>
          <Card className="p-[1.5vw] border-l-4 border-accent" delay={0.35}>
            <h3 className="text-[0.8vw] font-display font-bold uppercase tracking-widest text-accent-dark mb-[1.2vh]">
              Empaquetado & Despliegue
            </h3>
            <div className="flex flex-wrap gap-[0.6vw]">
              {INFRA.map((t, i) => (
                <TechIcon key={i} {...t} />
              ))}
            </div>
          </Card>
        </div>

        {/* Derecha 40% — snippet de docker-compose */}
        <div className="lg:col-span-2 flex flex-col">
          <CodeBlock
            file="MarketingIA/docker-compose.yml"
            code={composeSnippet}
            delay={0.4}
            className="flex-1"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-[1.2vh]"
          >
            <Evidence source="MarketingIA/frontend/package.json · docker-compose.yml · Dockerfile.frontend" />
          </motion.div>
        </div>
      </div>
    </SlideShell>
  )
}
