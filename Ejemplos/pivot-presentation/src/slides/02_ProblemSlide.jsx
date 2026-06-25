import { motion } from "framer-motion";
import { AlertTriangle, Search, BarChart2, Building2 } from "lucide-react";
import { Slide, SlideHeader, Card, Bullet } from "../components/SlideShell.jsx";

export default function ProblemSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="01 · Problema y usuario objetivo"
        title="Declaración del"
        accent=" problema"
        subtitle="Las señales del mercado ya existen, pero están dispersas, son difíciles de interpretar y rara vez se analizan de forma sistemática antes de construir."
      />

      {/* Stat impactante */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="mb-[3vh] inline-flex items-baseline gap-[0.8vw]"
      >
        <span className="font-display font-bold text-[4.5vw] text-accent leading-none">
          35–42%
        </span>
        <span className="text-[1.1vw] text-zinc-400 max-w-[32vw]">
          de las startups fracasa por falta de Product-Market Fit
          <span className="ml-[0.4vw] font-mono text-[0.72vw] text-zinc-600">(CB Insights)</span>
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-[1.4vw]">
        {/* Problema 1 */}
        <Card delay={0.2} className="p-[1.6vw]">
          <div className="flex items-center gap-[0.8vw] mb-[1.4vh]">
            <div className="w-[2.6vw] h-[2.6vw] rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
              <Search className="w-[1.2vw] h-[1.2vw] text-amber-400" />
            </div>
            <div>
              <p className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-500">
                Usuario · Fundador
              </p>
              <p className="font-display font-semibold text-[1vw] text-zinc-100">
                Decisión basada en intuición
              </p>
            </div>
          </div>
          <ul className="space-y-[1vh]">
            <Bullet tone="amber">
              Decide qué construir <strong className="text-zinc-100">sin evidencia objetiva</strong> del mercado.
            </Bullet>
            <Bullet tone="amber">
              Las herramientas actuales (Strategyzer, Leanstack) son{" "}
              <strong className="text-zinc-100">estáticas y sin datos reales</strong>.
            </Bullet>
            <Bullet tone="amber">
              Invierte meses de capital y tiempo antes de descubrir que no hay demanda.
            </Bullet>
          </ul>
        </Card>

        {/* Problema 2 */}
        <Card delay={0.3} className="p-[1.6vw]">
          <div className="flex items-center gap-[0.8vw] mb-[1.4vh]">
            <div className="w-[2.6vw] h-[2.6vw] rounded-xl bg-rose-400/10 border border-rose-400/20 flex items-center justify-center">
              <Building2 className="w-[1.2vw] h-[1.2vw] text-rose-400" />
            </div>
            <div>
              <p className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-500">
                Cliente · Aceleradora
              </p>
              <p className="font-display font-semibold text-[1vw] text-zinc-100">
                Diagnóstico sin datos
              </p>
            </div>
          </div>
          <ul className="space-y-[1vh]">
            <Bullet tone="rose">
              Invierte mentoría y reputación en cohortes cuyas ideas{" "}
              <strong className="text-zinc-100">no han sido validadas</strong> con evidencia.
            </Bullet>
            <Bullet tone="rose">
              No tiene forma <strong className="text-zinc-100">sistemática ni comparable</strong> de
              diagnosticar la viabilidad de cada proyecto.
            </Bullet>
            <Bullet tone="rose">
              Falta de benchmarking entre ideas de la cohorte para enfocar la mentoría.
            </Bullet>
          </ul>
        </Card>

        {/* Asimetría de información */}
        <Card delay={0.4} className="col-span-2 p-[1.4vw]">
          <div className="flex items-center gap-[2vw]">
            <div className="flex items-center gap-[0.8vw]">
              <BarChart2 className="w-[1.3vw] h-[1.3vw] text-accent shrink-0" />
              <p className="font-display font-semibold text-[0.96vw] text-zinc-100">
                La asimetría de información estructural
              </p>
            </div>
            <div className="flex-1 border-l border-white/[0.07] pl-[2vw] grid grid-cols-3 gap-[1.5vw]">
              {[
                { signal: "Volumen de búsquedas", source: "Google Trends" },
                { signal: "Saturación publicitaria", source: "Estimado (ads)" },
                { signal: "Quejas de usuarios", source: "Reddit / Reseñas" },
              ].map(({ signal, source }) => (
                <div key={signal} className="text-center">
                  <p className="text-[0.85vw] text-zinc-300 font-medium">{signal}</p>
                  <p className="font-mono text-[0.7vw] text-accent mt-[0.3vh]">{source}</p>
                </div>
              ))}
            </div>
            <div className="shrink-0 font-mono text-[0.78vw] text-zinc-500 border border-white/[0.07] rounded-lg px-[1vw] py-[0.8vh]">
              Dispersas e<br />ininterpretables
            </div>
          </div>
        </Card>
      </div>
    </Slide>
  );
}
