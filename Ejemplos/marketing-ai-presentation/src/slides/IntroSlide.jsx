import { motion } from 'framer-motion'
import { Sparkles, Zap, Target, Workflow } from 'lucide-react'
import SlideShell, { SlideHeader } from '../shared/SlideShell.jsx'
import Card from '../shared/Card.jsx'
import Evidence from '../shared/Evidence.jsx'

// Diapositiva 2 — INTRODUCCIÓN Y PROBLEMA.
// Layout split asimétrico: problema a la izquierda, propuesta de valor a la derecha.
export default function IntroSlide() {
  const challenges = [
    { icon: Workflow, text: 'Tareas de creación de contenido repetitivas y lentas' },
    { icon: Zap, text: 'Ciclos de desarrollo de campañas prolongados' },
    { icon: Target, text: 'Dificultad para mantener consistencia de marca' },
  ]
  return (
    <SlideShell align="top">
      <SlideHeader
        section="01 · Introducción"
        title="El problema que resolvemos"
        subtitle="Crear contenido de marca de calidad demanda tiempo, especialización y consistencia — recursos escasos para creadores y pequeñas marcas."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[1.8vw] w-full max-w-[86vw] mt-[1vh]">
        {/* Columna izquierda 40% — Desafíos */}
        <Card className="lg:col-span-2 p-[2vw] border-t-2 border-accent" delay={0.2}>
          <h3 className="text-[1.15vw] font-display font-bold text-ink mb-[1.6vh] flex items-center gap-[0.5vw]">
            <span className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent" /> Desafíos del dominio
          </h3>
          <ul className="space-y-[1.4vh]">
            {challenges.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.12 }}
                className="flex items-start gap-[0.7vw]"
              >
                <span className="mt-[0.3vh] shrink-0 w-[1.8vw] h-[1.8vw] rounded-lg bg-brand/10 text-brand-dark flex items-center justify-center">
                  <Icon className="w-[1vw] h-[1vw]" />
                </span>
                <span className="text-[0.95vw] text-slate-700 leading-snug pt-[0.2vh]">{text}</span>
              </motion.li>
            ))}
          </ul>
        </Card>

        {/* Columna derecha 60% — Propuesta de valor */}
        <Card className="lg:col-span-3 p-[2vw] border-l-4 border-brand bg-gradient-to-br from-white to-brand/5" delay={0.4}>
          <div className="flex items-center gap-[0.6vw] mb-[1.2vh]">
            <Sparkles className="w-[1.4vw] h-[1.4vw] text-brand" />
            <h3 className="text-[1.3vw] font-display font-bold text-brand-deep">La solución: NeuroSynth</h3>
          </div>
          <p className="text-[1vw] text-slate-700 leading-relaxed mb-[1.8vh]">
            Una <strong className="text-brand-dark">aplicación full-stack de IA</strong> que funciona como
            asistente especializado <strong>exclusivamente en marketing y branding</strong>, con
            capacidades multimodales (texto + imagen). Su propósito es:
          </p>
          <div className="grid grid-cols-2 gap-[1vw]">
            {[
              { t: 'Automatizar', d: 'tareas repetitivas de creación de contenido' },
              { t: 'Acelerar', d: 'ciclos de desarrollo de campañas' },
              { t: 'Mejorar', d: 'la calidad creativa con colaboración IA' },
              { t: 'Mantener', d: 'consistencia de marca en todas las salidas' },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="bg-white/70 border border-brand/15 rounded-xl px-[1vw] py-[1.1vh]"
              >
                <div className="text-[1vw] font-display font-bold text-brand-dark">{f.t}</div>
                <div className="text-[0.82vw] text-slate-600 leading-snug">{f.d}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-[1.6vh]">
            <Evidence source="csai-353-deep-learning-vault-1.wiki/home.md:9-19 · MarketingIA/README.md:2-4" />
          </div>
        </Card>
      </div>
    </SlideShell>
  )
}
