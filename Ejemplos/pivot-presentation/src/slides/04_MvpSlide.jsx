import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { Slide, SlideHeader, Card, Bullet } from "../components/SlideShell.jsx";

const HYPOTHESES = [
  {
    id: "H1",
    text: "Los fundadores aceptarán un veredicto cuantitativo de viabilidad.",
    exp: "Tasas de completitud ≥ 70% al final del flujo de análisis.",
    status: "validating",
  },
  {
    id: "H2",
    text: "El veredicto se percibe más fiable que la intuición propia.",
    exp: "NPS de confianza ≥ 60 en sesiones de usuario.",
    status: "validating",
  },
  {
    id: "H3",
    text: "Las aceleradoras están dispuestas a pagar USD 4.800/año por la licencia.",
    exp: "Compromiso de pago por parte de ≥ 1 programa en piloto.",
    status: "validating",
  },
];

const FEATURES = [
  { done: true, label: "Wizard de proyecto con sugerencia de keywords (IA)" },
  { done: true, label: "Análisis en tiempo real: demanda (Trends), saturación (estimado), dolor (Reddit)" },
  { done: true, label: "Score de viabilidad 0–100 con desglose por dimensión" },
  { done: true, label: "Recomendaciones de pivote generadas por LLM" },
  { done: true, label: "Indicadores EN VIVO / ESTIMADO por señal" },
  { done: true, label: "Historial de proyectos y comparativa de scores" },
  { done: false, label: "Panel institucional comparativo de cohorte (Fase 2)" },
  { done: false, label: "API pública de validación (Fase 3)" },
];

export default function MvpSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="03 · MVP y pensamiento de producto"
        title="Producto"
        accent=" mínimo viable"
        subtitle="El alcance del MVP se define a partir de los supuestos de mayor riesgo del modelo de negocio, no de las funcionalidades más atractivas."
      />

      <div className="grid grid-cols-5 gap-[1.4vw]">
        {/* Funcionalidades */}
        <Card delay={0.2} className="col-span-3 p-[1.5vw]">
          <p className="eyebrow mb-[1.4vh]">Funcionalidades del MVP</p>
          <ul className="space-y-[0.95vh]">
            {FEATURES.map((f) => (
              <li key={f.label} className="flex items-start gap-[0.7vw]">
                {f.done ? (
                  <CheckCircle2 className="w-[1vw] h-[1vw] text-emerald-400 mt-[0.4vh] shrink-0" />
                ) : (
                  <Circle className="w-[1vw] h-[1vw] text-zinc-600 mt-[0.4vh] shrink-0" />
                )}
                <span
                  className={`text-[0.88vw] leading-snug ${
                    f.done ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Hipótesis */}
        <div className="col-span-2 flex flex-col gap-[1vh]">
          <p className="eyebrow">Supuestos críticos bajo prueba</p>
          {HYPOTHESES.map((h, i) => (
            <Card key={h.id} delay={0.28 + i * 0.1} className="p-[1.2vw] flex-1">
              <div className="flex items-center gap-[0.6vw] mb-[0.8vh]">
                <span className="font-mono text-[0.72vw] font-bold text-accent">{h.id}</span>
                <span className="w-[1.6vw] h-px bg-accent/30" />
                <span className="font-mono text-[0.62vw] uppercase tracking-caps text-zinc-500">
                  validando
                </span>
              </div>
              <p className="text-[0.85vw] text-zinc-200 leading-snug mb-[0.8vh]">
                {h.text}
              </p>
              <p className="font-mono text-[0.72vw] text-zinc-500">{h.exp}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* UX central */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-[1.8vh] border border-white/[0.07] rounded-xl bg-ink-900/60 px-[2vw] py-[1.2vh] flex items-center justify-between"
      >
        <span className="font-mono text-[0.75vw] text-zinc-500 uppercase tracking-caps">
          Flujo de usuario:
        </span>
        {[
          "Describe tu idea",
          "→ IA extrae señales",
          "→ Score en 2 min",
          "→ Pivote accionable",
          "→ Decisión informada",
        ].map((s) => (
          <span
            key={s}
            className={`text-[0.82vw] ${
              s.startsWith("→") ? "text-zinc-600" : "text-zinc-200 font-medium"
            }`}
          >
            {s}
          </span>
        ))}
      </motion.div>
    </Slide>
  );
}
