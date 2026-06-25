import { motion } from "framer-motion";
import { Cpu, TrendingUp } from "lucide-react";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const RISKS = [
  {
    group: "Técnico",
    icon: Cpu,
    tone: "text-blue-300",
    items: [
      {
        risk: "Dependencia del proveedor de inferencia (OpenRouter)",
        prob: "Media", impact: "Medio",
        mit: "OpenRouter abstrae múltiples modelos tras una API única; cambiar de modelo es trivial. Caché agresiva y plan de modelo propio.",
      },
      {
        risk: "Fragilidad de fuentes de datos (Trends, Ads, reseñas)",
        prob: "Alta", impact: "Alto",
        mit: "Adaptadores desacoplados, fuentes redundantes y degradación elegante con indicador de confianza (EN VIVO / ESTIMADO).",
      },
      {
        risk: "Agotamiento de cuotas en capas gratuitas",
        prob: "Alta", impact: "Medio",
        mit: "Arquitectura portable en Docker: migración directa a tier de pago. Monitoreo de consumo y alertas tempranas.",
      },
    ],
  },
  {
    group: "Mercado",
    icon: TrendingUp,
    tone: "text-accent",
    items: [
      {
        risk: "Baja confianza de los fundadores en pivotes de IA",
        prob: "Media", impact: "Alto",
        mit: "Modo human-in-the-loop opcional, transparencia de la evidencia y casos de éxito demostrables.",
      },
      {
        risk: "Entrada de un competidor con respaldo (incumbente + IA)",
        prob: "Media", impact: "Alto",
        mit: "Acelerar la ventaja de datos propietarios y asegurar alianzas con aceleradoras.",
      },
      {
        risk: "Ciclos de venta B2B largos (3–6 meses)",
        prob: "Alta", impact: "Medio",
        mit: "Pipeline de 10+ prospectos, presencia en conferencias y piloto gratuito de 60 días para reducir fricción.",
      },
    ],
  },
];

function Badge({ label, value }) {
  const tone =
    value === "Alto" || value === "Alta"
      ? "text-rose-300 border-rose-400/30 bg-rose-400/10"
      : value === "Medio" || value === "Media"
      ? "text-amber-300 border-amber-400/30 bg-amber-400/10"
      : "text-emerald-300 border-emerald-400/30 bg-emerald-400/10";
  return (
    <span className={`font-mono text-[0.6vw] rounded-md border px-[0.5vw] py-[0.2vh] ${tone}`}>
      {label} {value}
    </span>
  );
}

export default function RisksSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="08 · Riesgos"
        title="Análisis de riesgos"
        accent=" y mitigación"
        subtitle="Cada riesgo técnico y de mercado tiene su probabilidad, impacto y estrategia de mitigación. El diseño del sistema ya incorpora las mitigaciones clave."
      />

      <div className="grid grid-cols-2 gap-[1.4vw]">
        {RISKS.map((col, ci) => (
          <div key={col.group} className="flex flex-col gap-[1vh]">
            <div className="flex items-center gap-[0.6vw]">
              <col.icon className={`w-[1.1vw] h-[1.1vw] ${col.tone}`} />
              <p className="eyebrow">Riesgo {col.group}</p>
            </div>
            {col.items.map((r, i) => (
              <Card key={r.risk} delay={0.15 + ci * 0.1 + i * 0.07} className="p-[1.1vw]">
                <div className="flex items-start justify-between gap-[0.8vw] mb-[0.6vh]">
                  <p className="text-[0.84vw] font-semibold text-zinc-100 leading-snug">{r.risk}</p>
                  <div className="flex gap-[0.4vw] shrink-0">
                    <Badge label="P" value={r.prob} />
                    <Badge label="I" value={r.impact} />
                  </div>
                </div>
                <p className="text-[0.76vw] text-zinc-400 leading-snug">
                  <span className="font-mono text-[0.65vw] uppercase tracking-caps text-zinc-600">Mitigación: </span>
                  {r.mit}
                </p>
              </Card>
            ))}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-[1.8vh] flex items-center gap-[1vw] font-mono text-[0.68vw] text-zinc-600"
      >
        <span className="uppercase tracking-caps">Leyenda:</span>
        <span><span className="text-zinc-400">P</span> = probabilidad</span>
        <span><span className="text-zinc-400">I</span> = impacto</span>
        <span className="ml-auto">La variable más crítica es la renovación anual: cada punto vale ~USD 4.800 de ARR recurrente.</span>
      </motion.div>
    </Slide>
  );
}
