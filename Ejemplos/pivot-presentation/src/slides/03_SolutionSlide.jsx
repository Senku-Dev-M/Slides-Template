import { motion } from "framer-motion";
import { Gauge, Wand2, LayoutDashboard, ArrowRight } from "lucide-react";
import { Slide, SlideHeader, Card, Bullet, Pill } from "../components/SlideShell.jsx";

const FLOW = [
  { step: "01", label: "Idea en lenguaje natural", color: "border-zinc-700 text-zinc-300" },
  { step: "02", label: "Extracción de keywords con LLM", color: "border-accent/40 text-accent" },
  { step: "03", label: "Señales reales de mercado", color: "border-zinc-700 text-zinc-300" },
  { step: "04", label: "Score de viabilidad (0–100)", color: "border-emerald-400/40 text-emerald-300" },
  { step: "05", label: "Pivote accionable prescrito", color: "border-accent/60 text-accent" },
];

export default function SolutionSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="02 · Solución y diferenciadores"
        title="Solución y"
        accent=" diferenciación"
        subtitle="MarketLens agrega señales heterogéneas de mercado y emite un veredicto cuantificado, junto con una recomendación de pivote concreta cuando la idea no resulta viable."
      />

      {/* Flujo */}
      <Card delay={0.18} className="mb-[1.6vh] p-[1.4vw]">
        <div className="flex items-center gap-0">
          {FLOW.map((f, i) => (
            <div key={f.step} className="flex items-center gap-0 flex-1">
              <div className={`flex-1 rounded-xl border ${f.color} bg-ink-800/50 px-[1vw] py-[1.4vh] text-center`}>
                <p className="font-mono text-[0.65vw] text-zinc-600 mb-[0.4vh]">{f.step}</p>
                <p className="text-[0.82vw] font-medium leading-tight">{f.label}</p>
              </div>
              {i < FLOW.length - 1 && (
                <ArrowRight className="w-[1vw] h-[1vw] text-zinc-600 shrink-0 mx-[0.3vw]" />
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-[1.2vw]">
        <Card delay={0.28} className="p-[1.5vw]">
          <div className="flex items-center gap-[0.7vw] mb-[1.2vh]">
            <div className="w-[2.4vw] h-[2.4vw] rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Gauge className="w-[1.2vw] h-[1.2vw] text-accent" />
            </div>
            <p className="font-display font-semibold text-[0.96vw] text-zinc-100">
              Componente diagnóstico
            </p>
          </div>
          <ul className="space-y-[0.9vh]">
            <Bullet>Score de viabilidad <strong className="text-zinc-100">0–100</strong> generado con IA.</Bullet>
            <Bullet>Tres dimensiones: demanda, saturación y dolor del mercado.</Bullet>
            <Bullet>Indicador de confianza por señal (EN VIVO / ESTIMADO).</Bullet>
          </ul>
        </Card>

        <Card delay={0.38} spot className="p-[1.5vw]">
          <div className="flex items-center gap-[0.7vw] mb-[1.2vh]">
            <div className="w-[2.4vw] h-[2.4vw] rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center">
              <Wand2 className="w-[1.2vw] h-[1.2vw] text-accent" />
            </div>
            <p className="font-display font-semibold text-[0.96vw] text-accent">
              Componente prescriptivo ✦
            </p>
          </div>
          <ul className="space-y-[0.9vh]">
            <Bullet>No dice solo "inviable" — propone el <strong className="text-zinc-100">pivote concreto</strong>.</Bullet>
            <Bullet>Reorienta el segmento, canal o propuesta de valor con evidencia.</Bullet>
            <Bullet>Ej: B2C saturado → <strong className="text-zinc-100">B2B desatendido</strong>.</Bullet>
          </ul>
        </Card>

        <Card delay={0.48} className="p-[1.5vw]">
          <div className="flex items-center gap-[0.7vw] mb-[1.2vh]">
            <div className="w-[2.4vw] h-[2.4vw] rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
              <LayoutDashboard className="w-[1.2vw] h-[1.2vw] text-emerald-400" />
            </div>
            <p className="font-display font-semibold text-[0.96vw] text-zinc-100">
              Panel institucional
            </p>
          </div>
          <ul className="space-y-[0.9vh]">
            <Bullet tone="emerald">Vista de portafolio: score comparado de toda la cohorte.</Bullet>
            <Bullet tone="emerald">Enfocar mentoría donde más impacta.</Bullet>
            <Bullet tone="emerald">Datos de benchmark entre cohortes.</Bullet>
          </ul>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-[1.8vh] panel-spot px-[1.6vw] py-[1.2vh] flex items-center gap-[1vw]"
      >
        <span className="font-mono text-[0.72vw] text-accent uppercase tracking-caps shrink-0">
          Diferenciadores vs. Strategyzer / LEANSTACK
        </span>
        <span className="w-px h-[3vh] bg-white/[0.08]" />
        <div className="flex flex-wrap gap-[0.7vw]">
          {[
            "Señales de mercado en vivo",
            "Veredicto cuantitativo 0–100",
            "Pivote prescriptivo",
            "Licencia para aceleradoras",
          ].map((t) => (
            <Pill key={t} tone="accent">{t}</Pill>
          ))}
        </div>
      </motion.div>
    </Slide>
  );
}
