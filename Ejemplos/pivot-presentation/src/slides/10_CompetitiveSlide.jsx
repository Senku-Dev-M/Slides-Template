import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const MATRIX = [
  { feature: "Ingesta de señales de mercado en vivo", strategyzer: false, leanstack: false, forms: false, pivot: true },
  { feature: "Veredicto cuantitativo (0–100)", strategyzer: false, leanstack: false, forms: false, pivot: true },
  { feature: "Pivote prescriptivo basado en evidencia", strategyzer: false, leanstack: false, forms: false, pivot: true },
  { feature: "Licencia para programas de aceleración", strategyzer: false, leanstack: false, forms: false, pivot: true },
  { feature: "Panel comparativo de cohorte", strategyzer: false, leanstack: false, forms: false, pivot: true },
  { feature: "Funciones de IA", strategyzer: true, leanstack: true, forms: false, pivot: true },
  { feature: "Plantilla / lienzo visual", strategyzer: true, leanstack: true, forms: false, pivot: false },
  { feature: "Suscripción individual de bajo costo", strategyzer: false, leanstack: true, forms: true, pivot: false },
];

function Chk({ v }) {
  return v ? (
    <Check className="w-[0.9vw] h-[0.9vw] text-emerald-400 mx-auto" />
  ) : (
    <X className="w-[0.9vw] h-[0.9vw] text-zinc-700 mx-auto" />
  );
}

export default function CompetitiveSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="04b · Competencia"
        title="Análisis"
        accent=" competitivo"
        subtitle="Strategyzer y LEANSTACK son plataformas de plantillas y formación por suscripción que ya incorporan IA; ninguna ingiere señales de mercado en vivo, emite un veredicto cuantitativo ni opera con licencia para programas de aceleración."
      />

      <div className="grid grid-cols-5 gap-[1.4vw] mb-[1.6vh]">
        {/* Posicionamiento */}
        <Card delay={0.18} className="col-span-2 p-[1.4vw] flex flex-col justify-between">
          <p className="eyebrow mb-[1.4vh]">Mapa de posicionamiento</p>
          <div className="flex-1 relative border border-white/[0.07] rounded-xl overflow-hidden bg-ink-800/40">
            {/* Ejes */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.08]" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/[0.08]" />
            {/* Labels ejes */}
            <span className="absolute top-[0.8vh] left-1/2 -translate-x-1/2 font-mono text-[0.6vw] text-zinc-600">Prescriptivo</span>
            <span className="absolute bottom-[0.8vh] left-1/2 -translate-x-1/2 font-mono text-[0.6vw] text-zinc-600">Solo diagnóstico</span>
            <span className="absolute left-[0.8vw] top-1/2 -translate-y-1/2 font-mono text-[0.6vw] text-zinc-600">Estático</span>
            <span className="absolute right-[0.8vw] top-1/2 -translate-y-1/2 font-mono text-[0.6vw] text-zinc-600">Datos reales</span>
            {/* Puntos competidores */}
            {[
              { x: "20%", y: "65%", label: "Strategyzer", cls: "text-zinc-500" },
              { x: "25%", y: "72%", label: "Leanstack", cls: "text-zinc-500" },
              { x: "15%", y: "78%", label: "Forms/Sheets", cls: "text-zinc-500" },
            ].map((p) => (
              <div key={p.label} className="absolute" style={{ left: p.x, top: p.y }}>
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-zinc-600 -translate-x-1/2 -translate-y-1/2" />
                <span className={`font-mono text-[0.58vw] ${p.cls} whitespace-nowrap ml-[0.5vw]`}>{p.label}</span>
              </div>
            ))}
            {/* MarketLens */}
            <motion.div
              className="absolute"
              style={{ left: "78%", top: "22%" }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
            >
              <div className="w-[1.2vw] h-[1.2vw] rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 shadow-lg shadow-accent/30" />
              <span className="font-mono text-[0.65vw] font-bold text-accent whitespace-nowrap ml-[0.5vw]">MarketLens</span>
            </motion.div>
          </div>
        </Card>

        {/* Tabla */}
        <Card delay={0.25} className="col-span-3 p-[1.4vw]">
          <p className="eyebrow mb-[1.2vh]">Comparativa de capacidades</p>
          <table className="w-full text-[0.78vw]">
            <thead>
              <tr>
                <th className="text-left font-mono text-zinc-600 pb-[0.8vh] text-[0.7vw]">Capacidad</th>
                <th className="text-center font-mono text-zinc-500 pb-[0.8vh] text-[0.7vw]">Strategyzer</th>
                <th className="text-center font-mono text-zinc-500 pb-[0.8vh] text-[0.7vw]">Leanstack</th>
                <th className="text-center font-mono text-zinc-500 pb-[0.8vh] text-[0.7vw]">Forms+Sheets</th>
                <th className="text-center font-mono text-accent pb-[0.8vh] text-[0.7vw]">MarketLens</th>
              </tr>
            </thead>
            <tbody>
              {MATRIX.map((row) => (
                <tr key={row.feature} className="border-t border-white/[0.05]">
                  <td className="py-[0.6vh] text-zinc-400">{row.feature}</td>
                  <td className="py-[0.6vh]"><Chk v={row.strategyzer} /></td>
                  <td className="py-[0.6vh]"><Chk v={row.leanstack} /></td>
                  <td className="py-[0.6vh]"><Chk v={row.forms} /></td>
                  <td className="py-[0.6vh]"><Chk v={row.pivot} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="panel-spot px-[1.6vw] py-[1.2vh] flex items-center gap-[1.2vw]"
      >
        <span className="font-mono text-[0.72vw] text-accent uppercase tracking-caps shrink-0">
          Barrera de entrada
        </span>
        <span className="w-px h-[3vh] bg-white/[0.08]" />
        <p className="text-[0.85vw] text-zinc-300">
          Activo de datos propietario acumulado con el uso: cada análisis calibra los modelos de puntuación con señales reales de cohortes de aceleradoras.{" "}
          <strong className="text-zinc-100">Un activo que los incumbentes no pueden replicar retroactivamente.</strong>
        </p>
      </motion.div>
    </Slide>
  );
}
