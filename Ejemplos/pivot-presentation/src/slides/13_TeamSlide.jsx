import { motion } from "framer-motion";
import { Code2, Brain, TrendingUp, Database, Shield } from "lucide-react";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const SKILLS = [
  { icon: Code2, label: "Full-stack", desc: "Python · FastAPI · React · TypeScript" },
  { icon: Brain, label: "IA / LLM", desc: "Prompt engineering · OpenRouter · JSON schema" },
  { icon: Database, label: "Datos", desc: "PostgreSQL · Redis · SQLAlchemy 2.0 · Alembic" },
  { icon: TrendingUp, label: "Señales de mercado", desc: "pytrends · Reddit API · Adapters async" },
  { icon: Shield, label: "Arquitectura", desc: "Clean Architecture · Domain-driven design" },
];

const UNFAIR = [
  "Activo de datos propietario: cada análisis calibra el modelo",
  "Relaciones con ecosistema de aceleradoras de LATAM y España",
  "Código 100% propio · sin dependencia de un proveedor de IA",
  "Arquitectura extensible: nuevas señales = nuevo adaptador",
];

export default function TeamSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="06 · Equipo"
        title="Equipo y"
        accent=" ventaja competitiva"
        subtitle="Un equipo técnico sólido con conocimiento del ecosistema latinoamericano de aceleración y capacidad de ejecución full-stack."
      />

      <div className="grid grid-cols-3 gap-[1.4vw]">
        {/* Fundador */}
        <Card delay={0.18} spot className="p-[1.6vw] flex flex-col gap-[1.4vh]">
          <div>
            <p className="font-mono text-[0.65vw] uppercase tracking-caps text-zinc-500 mb-[0.5vh]">
              Fundador · CEO
            </p>
            <p className="font-display font-bold text-[1.4vw] text-zinc-100">
              Rodrigo Machaca Aruquipa
            </p>
          </div>
          <div className="flex flex-col gap-[0.7vh]">
            {SKILLS.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-[0.7vw]">
                <Icon className="w-[0.9vw] h-[0.9vw] text-accent mt-[0.4vh] shrink-0" />
                <div>
                  <p className="text-[0.8vw] font-semibold text-zinc-200">{label}</p>
                  <p className="font-mono text-[0.65vw] text-zinc-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-[1.2vh] border-t border-white/[0.07]">
            <p className="font-mono text-[0.65vw] text-zinc-600 uppercase tracking-caps mb-[0.5vh]">
              Hitos técnicos completados
            </p>
            {["MVP full-stack desplegado y funcional", "21 capturas de pantalla del flujo real", "3 diagramas C4 renderizados con PlantUML"].map((h) => (
              <p key={h} className="text-[0.75vw] text-zinc-400">· {h}</p>
            ))}
          </div>
        </Card>

        {/* Plan de contrataciones */}
        <Card delay={0.28} className="p-[1.5vw]">
          <p className="eyebrow mb-[1.4vh]">Plan de equipo (seed → Año 3)</p>
          <div className="flex flex-col gap-[0.9vh]">
            {[
              {
                phase: "Año 1 · Seed",
                roles: ["Fundador FT (desarrollo + ventas)"],
                cost: "USD 18K / año",
                tone: "accent",
              },
              {
                phase: "Año 2 · Crecimiento",
                roles: ["+ Perfil técnico-comercial", "Demos + onboarding de programas"],
                cost: "+ USD 15K",
                tone: "amber",
              },
              {
                phase: "Año 3 · Escala",
                roles: ["+ Perfil de ventas B2B", "Pipeline LATAM + España"],
                cost: "+ USD 15K",
                tone: "emerald",
              },
            ].map((p) => (
              <div key={p.phase} className="rounded-xl border border-white/[0.06] bg-ink-800/50 p-[1vw]">
                <div className="flex items-center justify-between mb-[0.5vh]">
                  <span className="font-mono text-[0.7vw] font-bold text-zinc-300">{p.phase}</span>
                  <span className={`font-mono text-[0.65vw] ${
                    p.tone === "accent" ? "text-accent" : p.tone === "amber" ? "text-amber-400" : "text-emerald-400"
                  }`}>{p.cost}</span>
                </div>
                {p.roles.map((r) => (
                  <p key={r} className="text-[0.75vw] text-zinc-500">· {r}</p>
                ))}
              </div>
            ))}
          </div>
        </Card>

        {/* Ventaja injusta */}
        <Card delay={0.38} className="p-[1.5vw]">
          <p className="eyebrow mb-[1.4vh]">Ventaja competitiva · Barrera de entrada</p>
          <div className="flex flex-col gap-[1.1vh]">
            {UNFAIR.map((u, i) => (
              <motion.div
                key={u}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-[0.7vw] rounded-lg bg-ink-800/60 border border-white/[0.05] p-[0.9vw]"
              >
                <span className="w-[0.45vw] h-[0.45vw] rounded-[2px] bg-accent shrink-0 mt-[0.7vh]" />
                <p className="text-[0.82vw] text-zinc-300 leading-snug">{u}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-[1.4vh] pt-[1.2vh] border-t border-white/[0.07]">
            <p className="font-mono text-[0.7vw] text-zinc-500">
              Cada análisis ejecutado = datos propietarios que refuerzan el modelo y elevan el costo de réplica para cualquier entrante.
            </p>
          </div>
        </Card>
      </div>
    </Slide>
  );
}
