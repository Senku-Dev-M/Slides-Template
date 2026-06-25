import { motion } from "framer-motion";
import { Rocket, TrendingUp, Globe } from "lucide-react";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const PHASES = [
  {
    icon: Rocket,
    phase: "MVP",
    months: "Meses 1–6",
    tone: "accent",
    dot: "bg-accent",
    badge: "bg-accent/15 text-accent border-accent/30",
    tech: [
      "Flujo núcleo: idea → score → pivote",
      "OpenRouter (modelo gratuito) + Google Trends",
      "Tablero React + despliegue en capas gratuitas",
    ],
    goal: "Validar los 3 supuestos críticos · 30–40 fundadores beta",
  },
  {
    icon: TrendingUp,
    phase: "Crecimiento",
    months: "Meses 7–12",
    tone: "amber",
    dot: "bg-amber-400",
    badge: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    tech: [
      "Señales Reddit + saturación estimada",
      "Worker asíncrono + caché Redis",
      "Facturación Stripe y planes por niveles",
    ],
    goal: "Piloto con 3–5 aceleradoras · 14 programas (~USD 67K ARR)",
  },
  {
    icon: Globe,
    phase: "Escala",
    months: "Meses 13–18",
    tone: "emerald",
    dot: "bg-emerald-400",
    badge: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
    tech: [
      "Panel institucional de cohorte",
      "API pública de validación",
      "Modelo propietario afinado con datos de uso",
    ],
    goal: "≥ 28 programas (~USD 135K ARR) · Alianzas GALI / ASELA",
  },
];

export default function RoadmapSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="05 · Hoja de ruta"
        title="Hoja de ruta de"
        accent=" desarrollo · 18 meses"
        subtitle="Tres fases consecutivas con hitos técnicos y de negocio. Cada fase desbloquea la siguiente solo si cumple su criterio de salida."
      />

      <div className="relative grid grid-cols-3 gap-[1.4vw]">
        {/* línea de tiempo */}
        <div className="absolute left-0 right-0 top-[1.1vw] h-px bg-white/[0.08]" />

        {PHASES.map((p, i) => (
          <Card key={p.phase} delay={0.18 + i * 0.12} className="p-[1.5vw] relative">
            <div className="flex items-center gap-[0.8vw] mb-[1.4vh]">
              <div className={`w-[2.2vw] h-[2.2vw] rounded-xl border ${p.badge} flex items-center justify-center`}>
                <p.icon className={`w-[1vw] h-[1vw] ${p.tone === "accent" ? "text-accent" : p.tone === "amber" ? "text-amber-400" : "text-emerald-400"}`} />
              </div>
              <div>
                <p className={`font-display font-bold text-[1.1vw] ${p.tone === "accent" ? "text-accent" : p.tone === "amber" ? "text-amber-400" : "text-emerald-400"}`}>
                  {p.phase}
                </p>
                <p className="font-mono text-[0.7vw] text-zinc-500">{p.months}</p>
              </div>
            </div>

            <p className="eyebrow mb-[0.8vh]">Hitos técnicos</p>
            <ul className="space-y-[0.8vh] mb-[1.4vh]">
              {p.tech.map((t) => (
                <li key={t} className="relative pl-[1.1vw] text-[0.82vw] leading-snug text-zinc-300">
                  <span className={`absolute left-0 top-[0.7vh] w-[0.4vw] h-[0.4vw] rounded-full ${p.dot}`} />
                  {t}
                </li>
              ))}
            </ul>

            <div className="pt-[1vh] border-t border-white/[0.07]">
              <p className="font-mono text-[0.65vw] uppercase tracking-caps text-zinc-600 mb-[0.5vh]">
                Objetivo de negocio
              </p>
              <p className="text-[0.82vw] text-zinc-200 leading-snug">{p.goal}</p>
            </div>
          </Card>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-[2vh] panel-spot px-[1.6vw] py-[1.2vh] flex items-center gap-[1.2vw]"
      >
        <span className="font-mono text-[0.72vw] text-accent uppercase tracking-caps shrink-0">
          Criterio de salida
        </span>
        <span className="w-px h-[3vh] bg-white/[0.08]" />
        <p className="text-[0.85vw] text-zinc-300">
          Cada fase avanza solo si cumple su meta de validación o de ingresos. La ronda pre-semilla de{" "}
          <strong className="text-zinc-100">USD 50.000</strong> financia los 18 meses hasta el breakeven operativo en el Año 2.
        </p>
      </motion.div>
    </Slide>
  );
}
