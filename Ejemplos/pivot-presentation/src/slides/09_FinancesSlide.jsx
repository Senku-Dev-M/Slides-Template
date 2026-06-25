import { Slide, SlideHeader, Card, Stat } from "../components/SlideShell.jsx";

const PROJ = [
  {
    year: "Año 1", programs: 4,
    arr: "USD 19.200", costs: "USD 29.880",
    ebitda: "−USD 10.680", ebitdaColor: "text-rose-400",
    note: "Personal · Servicio · Marketing",
  },
  {
    year: "Año 2", programs: 14,
    arr: "USD 67.200", costs: "USD 56.080",
    ebitda: "+USD 11.120", ebitdaColor: "text-emerald-400",
    note: "Fundador + 1 hire · escala B2B",
  },
  {
    year: "Año 3", programs: 28,
    arr: "USD 134.400", costs: "USD 85.160",
    ebitda: "+USD 49.240", ebitdaColor: "text-emerald-400",
    note: "Fundador + 2 hires · red regional",
  },
];

const SENS = [
  { label: "Tasa de renovación",    pest: "50%",      base: "70%",      opt: "90%" },
  { label: "ARR estimado Año 3",    pest: "USD 62K",  base: "USD 135K", opt: "USD 210K" },
  { label: "LTV / CAC resultante",  pest: "3,2×",     base: "6,1×",     opt: "9,8×" },
];

export default function FinancesSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="06 · Proyecciones financieras"
        title="Proyecciones"
        accent=" financieras"
        subtitle="Salarios LATAM · servicio = 15 % del ARR · único año en rojo: el Año 1."
      />

      {/* KPI pills */}
      <div className="grid grid-cols-3 gap-[1.2vw] mb-[1.4vh]">
        <Stat value="Año 2" label="Breakeven operativo" sub="Primer año con EBITDA positivo" delay={0.12} tone="emerald" />
        <Stat value="85 %" label="Margen bruto" sub="Inferencia gratuita · fase MVP" delay={0.18} />
        <Stat value="6,1×" label="LTV / CAC" sub="Umbral saludable: ≥ 3×" delay={0.24} />
      </div>

      {/* Year cards */}
      <div className="grid grid-cols-3 gap-[1.2vw] mb-[1.4vh]">
        {PROJ.map((p, i) => (
          <Card key={p.year} delay={0.3 + i * 0.07} className="p-[1.4vw]">
            <div className="flex items-baseline justify-between mb-[1.2vh]">
              <span className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-500">{p.year}</span>
              <span className="font-mono text-[0.72vw] text-zinc-600">{p.programs} prog.</span>
            </div>

            <div className="flex flex-col gap-[0.6vh]">
              <div className="flex justify-between items-baseline">
                <span className="text-[0.8vw] text-zinc-400">ARR</span>
                <span className="font-mono text-[0.9vw] font-semibold text-zinc-100">{p.arr}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[0.8vw] text-zinc-500">Costos</span>
                <span className="font-mono text-[0.82vw] text-zinc-400">{p.costs}</span>
              </div>
              <div className="h-px bg-white/[0.06] my-[0.4vh]" />
              <div className="flex justify-between items-baseline">
                <span className="text-[0.82vw] font-semibold text-zinc-300">EBITDA</span>
                <span className={`font-mono text-[1vw] font-bold ${p.ebitdaColor}`}>{p.ebitda}</span>
              </div>
            </div>

            <p className="mt-[1vh] text-[0.68vw] text-zinc-600 leading-snug">{p.note}</p>
          </Card>
        ))}
      </div>

      {/* Sensitivity */}
      <Card delay={0.52} className="p-[1.2vw]">
        <p className="eyebrow mb-[1vh]">Sensibilidad (variables B2B críticas)</p>
        <table className="w-full text-[0.78vw]">
          <thead>
            <tr>
              <th className="text-left font-mono text-zinc-600 text-[0.7vw] pb-[0.6vh] w-[38%]">Variable</th>
              <th className="text-center font-mono text-rose-400/80 text-[0.7vw] pb-[0.6vh]">Pesimista</th>
              <th className="text-center font-mono text-accent text-[0.7vw] pb-[0.6vh]">Base</th>
              <th className="text-center font-mono text-emerald-400 text-[0.7vw] pb-[0.6vh]">Optimista</th>
            </tr>
          </thead>
          <tbody>
            {SENS.map((s) => (
              <tr key={s.label} className="border-t border-white/[0.05]">
                <td className="py-[0.55vh] text-zinc-400">{s.label}</td>
                <td className="text-center font-mono text-rose-300">{s.pest}</td>
                <td className="text-center font-mono font-bold text-zinc-100">{s.base}</td>
                <td className="text-center font-mono text-emerald-400">{s.opt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Slide>
  );
}
