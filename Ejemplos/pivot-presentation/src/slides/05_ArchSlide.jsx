import { motion } from "framer-motion";
import { Slide, SlideHeader, Card } from "../components/SlideShell.jsx";

const LAYERS = [
  {
    label: "API Layer",
    tech: "FastAPI · REST",
    items: ["POST /projects", "POST /projects/{id}/analyze", "GET /projects/{id}", "POST /projects/extract"],
    color: "border-accent/30 text-accent",
    bg: "bg-accent/[0.06]",
  },
  {
    label: "Application",
    tech: "Services",
    items: ["AnalysisService", "KeywordExtractor", "PivotGenerator", "CacheManager"],
    color: "border-blue-400/30 text-blue-300",
    bg: "bg-blue-400/[0.05]",
  },
  {
    label: "Domain",
    tech: "Models + Schemas",
    items: ["ViabilityScore", "SignalResult", "KeywordQuery", "PivotSuggestion"],
    color: "border-purple-400/30 text-purple-300",
    bg: "bg-purple-400/[0.05]",
  },
  {
    label: "Infrastructure",
    tech: "Adapters + Persistence",
    items: ["GoogleTrendsAdapter", "ReviewsAdapter", "RedisCache", "PostgreSQL / SQLAlchemy"],
    color: "border-emerald-400/30 text-emerald-300",
    bg: "bg-emerald-400/[0.05]",
  },
];

export default function ArchSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="03b · Arquitectura técnica"
        title="Arquitectura del"
        accent=" sistema"
        subtitle="Capas independientes con degradación elegante: si una fuente de datos falla, el sistema responde con estimación calibrada, nunca error en blanco."
      />

      <div className="grid grid-cols-12 gap-[1.2vw] items-stretch">
        {/* Diagrama C4 — completo, a la izquierda */}
        <Card delay={0.18} className="col-span-4 p-[1vw] flex flex-col">
          <p className="eyebrow mb-[0.8vh]">Modelo C4 · Nivel 1 · Contexto</p>
          <div className="flex-1 min-h-0 flex items-center justify-center rounded-lg bg-white/[0.03] p-[0.6vw]">
            <img
              src="/c4/c4_context.png"
              alt="Diagrama C4 de contexto del sistema MarketLens"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </Card>

        {/* Arquitectura — detalle a la derecha */}
        <div className="col-span-8 flex flex-col gap-[1vh]">
          {/* Backend */}
          <Card delay={0.22} className="p-[1.2vw]">
            <p className="eyebrow mb-[1vh]">Backend · Python · Clean Architecture</p>
            <div className="flex flex-col gap-[0.55vh]">
              {LAYERS.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07 }}
                  className={`rounded-lg border ${l.color} ${l.bg} px-[0.9vw] py-[0.6vh]`}
                >
                  <div className="flex items-center gap-[0.8vw] mb-[0.35vh]">
                    <span className={`font-mono text-[0.7vw] font-bold ${l.color.split(" ")[1]}`}>
                      {l.label}
                    </span>
                    <span className="font-mono text-[0.62vw] text-zinc-600">{l.tech}</span>
                  </div>
                  <div className="flex flex-wrap gap-[0.4vw]">
                    {l.items.map((it) => (
                      <span
                        key={it}
                        className="font-mono text-[0.62vw] text-zinc-400 bg-ink-950/40 rounded-md px-[0.5vw] py-[0.2vh]"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Frontend + Infraestructura */}
          <div className="grid grid-cols-2 gap-[1vw]">
            <Card delay={0.3} className="p-[1.2vw]">
              <p className="eyebrow mb-[1vh]">Frontend · React 18 + TypeScript</p>
              <div className="grid grid-cols-2 gap-[0.6vw]">
                {[
                  ["React Query", "Server state"],
                  ["React Router v6", "SPA routing"],
                  ["Tailwind CSS", "ink + lima"],
                  ["Space Grotesk", "Tipografías"],
                  ["Lucide Icons", "Iconografía"],
                  ["Vite + strict TS", "Build tooling"],
                ].map(([name, desc]) => (
                  <div key={name} className="rounded-lg bg-ink-800 border border-white/[0.06] px-[0.7vw] py-[0.6vh]">
                    <p className="font-mono text-[0.68vw] text-zinc-200 font-medium">{name}</p>
                    <p className="font-mono text-[0.6vw] text-zinc-600 mt-[0.15vh]">{desc}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card delay={0.36} className="p-[1.2vw]">
              <p className="eyebrow mb-[1vh]">Infraestructura</p>
              <div className="grid grid-cols-2 gap-[0.6vw]">
                {[
                  { name: "PostgreSQL", note: "JSONB + Alembic" },
                  { name: "Redis", note: "Cache v3 / 24h" },
                  { name: "Docker", note: "Compose local" },
                  { name: "OpenRouter", note: "LLM gratuito MVP" },
                ].map(({ name, note }) => (
                  <div key={name} className="rounded-lg bg-ink-800 border border-white/[0.06] px-[0.7vw] py-[0.6vh]">
                    <p className="font-mono text-[0.68vw] font-bold text-zinc-200">{name}</p>
                    <p className="font-mono text-[0.6vw] text-zinc-600 mt-[0.15vh]">{note}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Slide>
  );
}
