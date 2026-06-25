import { motion } from "framer-motion";
import { Slide, SlideHeader, Card, Stat } from "../components/SlideShell.jsx";

const TIERS = [
  {
    id: "TAM",
    label: "Total Addressable Market",
    pop: "~7.000 programas (global)",
    value: "~USD 34 M / año",
    source: "market.us · Startup Accelerator Market 2024",
    w: "100%",
    tone: "zinc",
  },
  {
    id: "SAM",
    label: "Serviceable Addressable Market",
    pop: "~700 programas (España + LATAM)",
    value: "~USD 3,4 M / año",
    source: "AEBAN · ASELA estimados",
    w: "40%",
    tone: "accent",
  },
  {
    id: "SOM",
    label: "Serviceable Obtainable Market",
    pop: "~28 programas (4% del SAM) · Año 3",
    value: "~USD 135 K ARR",
    source: "Objetivo conservador venta directa + alianzas",
    w: "15%",
    tone: "emerald",
  },
];

export default function MarketSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="03 · Oportunidad de mercado"
        title="Dimensionamiento del"
        accent=" mercado"
        subtitle="El mercado se dimensiona sobre el número de programas de aceleración e incubación que pagan la licencia — no sobre millones de usuarios hipotéticos."
      />

      <div className="grid grid-cols-3 gap-[1.4vw] mb-[2vh]">
        <Stat value="USD 4.800" label="Licencia anual / programa" sub="≈ USD 160 por fundador (cohorte 15 startups)" delay={0.15} />
        <Stat value="6×" label="LTV / CAC" sub="Umbral saludable de industria: 3×" delay={0.22} tone="emerald" />
        <Stat value="~5 m" label="Recuperación del CAC" sub="CAC B2B ≈ USD 2.000 · Margen 85%" delay={0.29} tone="accent" />
      </div>

      {/* Embudo TAM/SAM/SOM */}
      <Card delay={0.35} className="p-[1.6vw]">
        <p className="eyebrow mb-[1.8vh]">Progresión TAM → SAM → SOM (bottom-up)</p>
        <div className="flex flex-col gap-[0.9vh]">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-[1.4vw]"
            >
              <span className="font-mono text-[0.78vw] font-bold w-[3vw] text-zinc-400 shrink-0">
                {t.id}
              </span>
              {/* Barra proporcional */}
              <div className="flex-1 h-[5.5vh] relative rounded-lg bg-ink-800 overflow-hidden border border-white/[0.06]">
                <motion.div
                  className={`absolute left-0 inset-y-0 rounded-lg ${
                    t.id === "TAM"
                      ? "bg-zinc-700/60"
                      : t.id === "SAM"
                      ? "bg-accent/20 border-r border-accent/30"
                      : "bg-emerald-400/20 border-r border-emerald-400/30"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: t.w }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.7, ease: "easeOut" }}
                />
                <div className="absolute inset-0 flex items-center justify-between px-[1vw]">
                  <div>
                    <span className="text-[0.78vw] font-semibold text-zinc-200">{t.pop}</span>
                    <span className="ml-[0.8vw] font-mono text-[0.65vw] text-zinc-500">{t.label}</span>
                  </div>
                  <div className="text-right">
                    <span
                      className={`font-display font-bold text-[1vw] ${
                        t.id === "TAM" ? "text-zinc-300" : t.id === "SAM" ? "text-accent" : "text-emerald-400"
                      }`}
                    >
                      {t.value}
                    </span>
                  </div>
                </div>
              </div>
              <span className="font-mono text-[0.62vw] text-zinc-600 w-[14vw] leading-tight shrink-0">
                {t.source}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="mt-[1.4vh] font-mono text-[0.72vw] text-zinc-600">
          Captura inicial conservadora (4% del SAM a 3 años) · Coherente con proyecciones financieras de Parte 3.
        </p>
      </Card>
    </Slide>
  );
}
