import { motion } from "framer-motion";
import { Wand2, ArrowRight } from "lucide-react";
import { Slide } from "../components/SlideShell.jsx";

const FUNDS = [
  { label: "Equipo de desarrollo · 18 meses", pct: "54%", usd: "USD 27.000", w: "54%" },
  { label: "Marketing · BD · Conferencias", pct: "22%", usd: "USD 11.000", w: "22%" },
  { label: "Infraestructura + APIs", pct: "14%", usd: "USD 7.000", w: "14%" },
  { label: "Legal · Administrativo", pct: "10%", usd: "USD 5.000", w: "10%" },
];

const MILESTONES = [
  { when: "Mes 3", what: "Cierre de la ronda · seed USD 50K" },
  { when: "Mes 6", what: "4 programas licenciados · H1 + H2 validadas" },
  { when: "Mes 12", what: "8–10 programas · H3 validada · breakeven a la vista" },
  { when: "Mes 18", what: "14 programas · ARR USD 67K · EBITDA positivo" },
];

export default function AskSlide() {
  return (
    <Slide>
      {/* Cabecera minimalista */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-[2.5vh] z-10"
      >
        <p className="font-mono text-[0.78vw] uppercase tracking-caps text-zinc-600 mb-[0.8vh] flex items-center gap-[0.6vw]">
          <span className="inline-block w-[1.6vw] h-px bg-accent/60" />
          07 · Solicitud de financiamiento
        </p>
        <h2 className="font-display font-bold text-[2.8vw] leading-none text-zinc-50 tracking-tight">
          Pre-semilla <span className="text-accent">USD 50.000</span>
        </h2>
        <p className="text-[1.05vw] text-zinc-400 mt-[1vh]">
          18 meses de pista · Breakeven en Año 2 · Retorno 5×–8× según escenario
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-[1.6vw]">
        {/* Uso de fondos */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="panel p-[1.5vw]"
        >
          <p className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-600 mb-[1.4vh]">
            Uso de fondos
          </p>
          <div className="flex flex-col gap-[0.9vh]">
            {FUNDS.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.07 }}
              >
                <div className="flex justify-between mb-[0.4vh]">
                  <span className="text-[0.82vw] text-zinc-300">{f.label}</span>
                  <div className="flex gap-[0.7vw]">
                    <span className="font-mono text-[0.72vw] text-zinc-500">{f.pct}</span>
                    <span className="font-mono text-[0.72vw] font-medium text-zinc-200">{f.usd}</span>
                  </div>
                </div>
                <div className="h-[0.5vh] rounded-full bg-ink-700 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: f.w }}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-[1.4vh] pt-[1.2vh] border-t border-white/[0.07] flex justify-between">
            <span className="font-display font-bold text-[1.1vw] text-zinc-100">Total</span>
            <span className="font-display font-bold text-[1.1vw] text-accent">USD 50.000</span>
          </div>
        </motion.div>

        {/* Hitos + retorno */}
        <div className="flex flex-col gap-[1.2vw]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="panel p-[1.4vw] flex-1"
          >
            <p className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-600 mb-[1.2vh]">
              Hitos comprometidos
            </p>
            <div className="flex flex-col gap-[0.8vh]">
              {MILESTONES.map((m, i) => (
                <div key={m.when} className="flex items-start gap-[0.8vw]">
                  <span className="font-mono text-[0.65vw] font-bold text-accent w-[3.5vw] shrink-0 mt-[0.3vh]">
                    {m.when}
                  </span>
                  <ArrowRight className="w-[0.7vw] h-[0.7vw] text-zinc-700 mt-[0.5vh] shrink-0" />
                  <span className="text-[0.82vw] text-zinc-300 leading-snug">{m.what}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            className="panel-spot p-[1.4vw]"
          >
            <p className="font-mono text-[0.7vw] uppercase tracking-caps text-zinc-600 mb-[1vh]">
              Retorno para el inversor
            </p>
            <div className="grid grid-cols-3 gap-[0.8vw]">
              {[
                { label: "Valuación pre-money", value: "USD 200K", sub: "20% equity" },
                { label: "Retorno base (5× ARR)", value: "5×", sub: "ARR Año 4 ≥ USD 250K" },
                { label: "Retorno optimista", value: "8×", sub: "ARR Año 4 ≥ USD 400K" },
              ].map(({ label, value, sub }) => (
                <div key={label} className="text-center rounded-lg bg-ink-900/80 border border-white/[0.06] px-[0.8vw] py-[1vh]">
                  <p className="font-mono text-[0.62vw] text-zinc-600 mb-[0.4vh]">{label}</p>
                  <p className="font-display font-bold text-[1.3vw] text-accent">{value}</p>
                  <p className="font-mono text-[0.6vw] text-zinc-600 mt-[0.3vh]">{sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Cierre */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-[2vh] flex items-center justify-center gap-[1.4vw]"
      >
        <div className="w-[2.8vw] h-[2.8vw] rounded-xl bg-accent flex items-center justify-center">
          <Wand2 className="w-[1.5vw] h-[1.5vw] text-ink-950" strokeWidth={2.2} />
        </div>
        <div>
          <p className="font-display font-bold text-[1.4vw] text-zinc-100">
            Decisiones fundamentadas en evidencia, no en intuición.
          </p>
          <p className="text-[0.9vw] text-zinc-500 mt-[0.3vh]">
            MarketLens · Validación de modelos de negocio con IA · Rodrigo Machaca Aruquipa
          </p>
        </div>
      </motion.div>
    </Slide>
  );
}
