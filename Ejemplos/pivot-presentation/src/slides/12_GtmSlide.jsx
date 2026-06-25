import { motion } from "framer-motion";
import { Mail, Mic, Handshake, ArrowRight } from "lucide-react";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const CHANNELS = [
  {
    icon: Mail,
    label: "Canal 1 · Venta directa",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    goal: "4 programas · Año 1",
    steps: [
      "Prospección LinkedIn a gestores de programa",
      "Demo 30 min con idea real de la cohorte",
      "Piloto gratuito 60 días → contrato USD 4.800",
    ],
  },
  {
    icon: Mic,
    label: "Canal 2 · Ecosistema",
    color: "text-blue-300",
    bg: "bg-blue-400/10 border-blue-400/25",
    goal: "20 leads por evento",
    steps: [
      "GALI · ASELA · Demo Days clave",
      "Madrid, Ciudad de México, Bogotá, Buenos Aires",
      "< USD 200 costo por lead calificado",
    ],
  },
  {
    icon: Handshake,
    label: "Canal 3 · Alianzas",
    color: "text-purple-300",
    bg: "bg-purple-400/10 border-purple-400/25",
    goal: "Multiplicar alcance sin +CAC",
    steps: [
      "Co-marketing con redes paraguas de aceleradoras",
      "Acceso preferente a benchmark del ecosistema",
      "Recomendación a programas miembro",
    ],
  },
];

const JOURNEY = [
  { label: "Descubrimiento", sub: "Conferencia o referido" },
  { label: "Demo 30 min", sub: "Con idea real de su cohorte" },
  { label: "Piloto 60 días", sub: "Sin cargo · Datos de uso" },
  { label: "Contrato anual", sub: "USD 4.800 · Renovación ≥ 70%" },
];

export default function GtmSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="05b · Go-to-market"
        title="Estrategia de"
        accent=" captación"
        subtitle="El ciclo B2B de 3–6 meses produce contratos anuales de alta renovación. El piloto gratuito es la táctica clave para reducir la fricción de entrada."
      />

      <div className="grid grid-cols-3 gap-[1.2vw] mb-[1.6vh]">
        {CHANNELS.map((c, i) => (
          <Card key={c.label} delay={0.15 + i * 0.1} className="p-[1.4vw]">
            <div className="flex items-center gap-[0.7vw] mb-[1.2vh]">
              <div className={`w-[2.4vw] h-[2.4vw] rounded-xl border ${c.bg} flex items-center justify-center`}>
                <c.icon className={`w-[1.1vw] h-[1.1vw] ${c.color}`} />
              </div>
              <div>
                <p className={`font-mono text-[0.65vw] uppercase tracking-caps ${c.color}`}>{c.label}</p>
                <p className="font-mono text-[0.62vw] text-zinc-600">{c.goal}</p>
              </div>
            </div>
            <ul className="space-y-[0.8vh]">
              {c.steps.map((s) => (
                <li key={s} className="relative pl-[1.1vw] text-[0.8vw] text-zinc-400 leading-snug">
                  <span className={`absolute left-0 top-[0.7vh] w-[0.4vw] h-[0.4vw] rounded-full ${c.color === "text-accent" ? "bg-accent" : c.color === "text-blue-300" ? "bg-blue-400" : "bg-purple-400"}`} />
                  {s}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* Customer journey */}
      <Card delay={0.45} className="p-[1.4vw]">
        <p className="eyebrow mb-[1.4vh]">Customer journey</p>
        <div className="flex items-center gap-0">
          {JOURNEY.map((j, i) => (
            <div key={j.label} className="flex items-center gap-0 flex-1">
              <div className="flex-1 text-center">
                <div className="w-[2.4vw] h-[2.4vw] rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-[0.8vh]">
                  <span className="font-mono text-[0.65vw] font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="text-[0.85vw] font-semibold text-zinc-200">{j.label}</p>
                <p className="font-mono text-[0.65vw] text-zinc-600 mt-[0.3vh]">{j.sub}</p>
              </div>
              {i < JOURNEY.length - 1 && (
                <ArrowRight className="w-[1.2vw] h-[1.2vw] text-zinc-700 shrink-0 mx-[0.3vw]" />
              )}
            </div>
          ))}
        </div>
      </Card>
    </Slide>
  );
}
