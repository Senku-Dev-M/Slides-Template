import { Slide, SlideHeader, Card, Bullet } from "../components/SlideShell.jsx";
import { motion } from "framer-motion";

const EXPERIMENTS = [
  {
    id: "H1",
    hyp: "Demanda verificable",
    method: "Análisis de señales reales: Trends + Reddit",
    signal: "Volumen de búsqueda > umbral en ≥ 2 geografías meta",
    status: "validando",
    tone: "amber",
  },
  {
    id: "H2",
    hyp: "Veredicto más fiable que intuición",
    method: "Sesiones de usuario con fundadores beta",
    signal: "NPS de confianza ≥ 60 · completitud ≥ 70%",
    status: "validando",
    tone: "amber",
  },
  {
    id: "H3",
    hyp: "Disposición a pagar (aceleradora)",
    method: "Piloto gratuito 60 días → negociación de contrato",
    signal: "≥ 1 compromiso de pago a USD 4.800/año antes del mes 6",
    status: "próximo",
    tone: "zinc",
  },
];

const ROADMAP = [
  { phase: "MVP", months: "Meses 1–6", items: ["Flujo idea → score → pivote", "OpenRouter + Google Trends", "React dashboard", "30–40 fundadores beta"] },
  { phase: "Crecimiento", months: "Meses 7–12", items: ["Señales Reddit + saturación estimada", "Redis cache + worker async", "Facturación Stripe", "Piloto aceleradoras"] },
  { phase: "Escala", months: "Meses 13–18", items: ["Panel institucional cohorte", "API pública de validación", "Alianzas GALI / ASELA", "> 28 programas"] },
];

export default function ValidationSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="03d · Validación y hoja de ruta"
        title="Validación de"
        accent=" hipótesis"
        subtitle="Cada supuesto de riesgo tiene su experimento, su señal de éxito y su criterio de invalidación."
      />

      <div className="grid grid-cols-2 gap-[1.4vw]">
        {/* Hipótesis */}
        <div className="flex flex-col gap-[0.9vh]">
          <p className="eyebrow">Supuestos críticos bajo prueba</p>
          {EXPERIMENTS.map((e, i) => (
            <Card key={e.id} delay={0.15 + i * 0.1} className="p-[1.2vw]">
              <div className="flex items-center gap-[0.7vw] mb-[0.8vh]">
                <span className="font-mono text-[0.72vw] font-bold text-accent">{e.id}</span>
                <span className="font-display font-semibold text-[0.9vw] text-zinc-100">{e.hyp}</span>
                <span className={`ml-auto font-mono text-[0.62vw] uppercase tracking-caps ${
                  e.status === "validando" ? "text-amber-400" : "text-zinc-600"
                }`}>{e.status}</span>
              </div>
              <p className="text-[0.78vw] text-zinc-400 mb-[0.5vh]">
                <span className="text-zinc-600">Método: </span>{e.method}
              </p>
              <p className="font-mono text-[0.72vw] text-zinc-500">
                <span className="text-zinc-600">Señal: </span>{e.signal}
              </p>
            </Card>
          ))}
        </div>

        {/* Roadmap */}
        <div>
          <p className="eyebrow mb-[1vh]">Hoja de ruta a 18 meses</p>
          <div className="flex flex-col gap-[0.9vh]">
            {ROADMAP.map((r, i) => (
              <Card key={r.phase} delay={0.22 + i * 0.1} className="p-[1.2vw]">
                <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
                  <span className={`font-mono text-[0.65vw] font-bold uppercase tracking-caps rounded-md px-[0.7vw] py-[0.3vh] ${
                    i === 0 ? "bg-accent/15 text-accent border border-accent/30" :
                    i === 1 ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" :
                    "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                  }`}>{r.phase}</span>
                  <span className="font-mono text-[0.65vw] text-zinc-600">{r.months}</span>
                </div>
                <div className="flex flex-wrap gap-[0.4vw]">
                  {r.items.map((it) => (
                    <span key={it} className="font-mono text-[0.65vw] text-zinc-400 bg-ink-800 border border-white/[0.06] rounded-md px-[0.6vw] py-[0.25vh]">
                      {it}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Métricas clave */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-[1.2vh] panel-spot p-[1.2vw]"
          >
            <p className="eyebrow mb-[0.8vh]">KPIs de éxito del MVP</p>
            <div className="grid grid-cols-2 gap-x-[1.5vw] gap-y-[0.5vh]">
              {[
                "Activación en 7 días ≥ 70%",
                "Renovación anual ≥ 70%",
                "NPS gestores ≥ 40",
                "ARR Año 3: USD 135K",
              ].map((m) => (
                <div key={m} className="flex items-center gap-[0.5vw]">
                  <span className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent shrink-0" />
                  <span className="text-[0.78vw] text-zinc-300">{m}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
