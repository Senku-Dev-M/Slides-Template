import { useEffect, useCallback, useState } from "react";
import { useNavigate, useParams, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Timer, RotateCcw } from "lucide-react";
import Background from "./components/Background.jsx";

import TitleSlide from "./slides/01_TitleSlide.jsx";
import ProblemSlide from "./slides/02_ProblemSlide.jsx";
import SolutionSlide from "./slides/03_SolutionSlide.jsx";
import ScreensSlide from "./slides/06_ScreensSlide.jsx";
import ScreensSlideViable from "./slides/06b_ScreensSlideViable.jsx";
import MarketSlide from "./slides/07_MarketSlide.jsx";
import BizModelSlide from "./slides/08_BizModelSlide.jsx";
import RoadmapSlide from "./slides/15_RoadmapSlide.jsx";
import FinancesSlide from "./slides/09_FinancesSlide.jsx";
import AskSlide from "./slides/14_AskSlide.jsx";
import ThanksSlide from "./slides/17_ThanksSlide.jsx";

// Nota: el deck sigue los 9 puntos exigidos por la rúbrica (portada + 9).
// Slides conservadas pero fuera del recorrido (por si se necesitan):
//   04_MvpSlide, 05_ArchSlide, 10_CompetitiveSlide, 11_ValidationSlide,
//   12_GtmSlide, 13_TeamSlide.
const SLIDES = [
  { id: "portada",    label: "Portada",        component: TitleSlide },
  { id: "problema",   label: "Problema",       component: ProblemSlide },
  { id: "solucion",   label: "Solución",       component: SolutionSlide },
  { id: "mvp",        label: "Demo Inviable",  component: ScreensSlide },
  { id: "mvp-viable", label: "Demo Viable",    component: ScreensSlideViable },
  { id: "mercado",    label: "Mercado",        component: MarketSlide },
  { id: "modelo",     label: "Modelo",         component: BizModelSlide },
  { id: "roadmap",    label: "Hoja de ruta",   component: RoadmapSlide },
  { id: "finanzas",   label: "Finanzas",       component: FinancesSlide },
  { id: "ask",        label: "Solicitud",      component: AskSlide },
  { id: "gracias",    label: "Cierre",         component: ThanksSlide },
];

const variants = {
  enter: { opacity: 0, x: 80, scale: 0.985 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -80, scale: 0.985 },
};

const channel = new BroadcastChannel("marketlens-sync");

function Deck() {
  const navigate = useNavigate();
  const { n } = useParams();
  const index = Math.min(Math.max(parseInt(n ?? "1", 10) - 1 || 0, 0), SLIDES.length - 1);

  const go = useCallback(
    (dir) => {
      const next = Math.min(Math.max(index + dir, 0), SLIDES.length - 1);
      if (next !== index) navigate(`/${next + 1}`);
    },
    [index, navigate]
  );

  // Emitir índice al guion cada vez que cambia el slide
  useEffect(() => {
    channel.postMessage({ slide: index });
  }, [index]);

  // Recibir navegación desde el guion
  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.slide !== undefined && e.data.slide !== index)
        navigate(`/${e.data.slide + 1}`);
    };
    channel.addEventListener("message", onMsg);
    return () => channel.removeEventListener("message", onMsg);
  }, [index, navigate]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
      if (e.key === "Home") navigate("/1");
      if (e.key === "End") navigate(`/${SLIDES.length}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, navigate]);

  // ── Cronómetro de 5 minutos ──────────────────────────────
  const TOTAL = 5 * 60; // segundos
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(Date.now());

  // Tick mientras corre
  useEffect(() => {
    if (startTime === null) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [startTime]);

  const elapsed = startTime ? Math.floor((now - startTime) / 1000) : 0;
  const remaining = TOTAL - elapsed;
  const over = remaining < 0;
  const absRem = Math.abs(remaining);
  const clock = `${over ? "+" : ""}${Math.floor(absRem / 60)}:${String(absRem % 60).padStart(2, "0")}`;

  // Color según tiempo restante
  let timerColor = "text-accent border-accent/40";
  if (over) timerColor = "text-rose-400 border-rose-500/60 animate-pulse";
  else if (remaining <= 30) timerColor = "text-rose-400 border-rose-500/50";
  else if (remaining <= 60) timerColor = "text-amber-400 border-amber-500/50";

  // Clic: si está parado, inicia; si está corriendo, detiene y reinicia a 5:00
  const toggleTimer = () => {
    if (startTime === null) setStartTime(Date.now());
    else { setStartTime(null); setNow(Date.now()); }
  };

  // ── Ritmo por diapositiva (presupuesto en segundos, suma ≈ 5:00) ──
  // Orden: portada, problema, solución, demo-inviable, demo-viable,
  //        mercado, modelo, hoja-ruta, finanzas, pre-semilla, riesgos, cierre
  const SLIDE_SECONDS = [10, 25, 38, 33, 22, 25, 40, 30, 25, 30, 0];
  // Deadline ACUMULADO: en qué segundo total deberías haber dejado cada slide.
  // Así el tiempo que ahorras en una slide se traslada a las siguientes.
  const cumDeadline = SLIDE_SECONDS.map((_, i) =>
    SLIDE_SECONDS.slice(0, i + 1).reduce((a, b) => a + b, 0),
  );

  const slideBudget = SLIDE_SECONDS[index] ?? 0;
  const hasBudget = slideBudget > 0;
  // Tiempo restante para esta slide según el calendario acumulado.
  const slideLeft = (cumDeadline[index] ?? 0) - elapsed;
  const slideOver = hasBudget && startTime !== null && slideLeft < 0;
  const paceClock = `${slideLeft < 0 ? "+" : ""}${Math.floor(Math.abs(slideLeft) / 60)}:${String(Math.abs(slideLeft) % 60).padStart(2, "0")}`;
  const budgetClock = `${Math.floor(slideBudget / 60)}:${String(slideBudget % 60).padStart(2, "0")}`;

  let paceColor = "text-zinc-500 border-white/12";
  if (startTime !== null && hasBudget) {
    if (slideOver) paceColor = "text-rose-400 border-rose-500/60 animate-pulse";
    else if (slideLeft <= 8) paceColor = "text-amber-400 border-amber-500/50";
    else paceColor = "text-zinc-300 border-white/15";
  }

  const Current = SLIDES[index].component;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-ink-950">
      <Background />

      {/* Barra de progreso lima */}
      <div className="fixed top-0 inset-x-0 h-[3px] bg-white/[0.04] z-50">
        <motion.div
          className="h-full bg-accent rounded-r-full"
          animate={{ width: `${((index + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.main
          key={SLIDES[index].id}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.38, ease: [0.32, 0.72, 0.24, 1] }}
          className="absolute inset-0"
        >
          <Current />
        </motion.main>
      </AnimatePresence>

      {/* Barra inferior */}
      <div className="fixed bottom-0 inset-x-0 z-50 flex items-center justify-between px-[2.4vw] py-[1.4vh] pointer-events-none">
        {/* Marca + cronómetro */}
        <div className="flex items-center gap-[0.7vw]">
          <span className="font-mono text-[0.72vw] font-bold text-accent tracking-caps uppercase">
            MarketLens
          </span>
          <span className="text-zinc-600 text-[0.72vw]">·</span>
          <span className="font-mono text-[0.72vw] text-zinc-500 uppercase tracking-caps">
            {SLIDES[index].label}
          </span>

          {/* Indicador de ritmo de la diapositiva */}
          {hasBudget ? (
            <div
              title="Tiempo sugerido para esta diapositiva"
              className={`flex items-center gap-[0.35vw] rounded-full border bg-ink-900/60 px-[0.6vw] py-[0.25vh] transition-colors ${paceColor}`}
            >
              {slideOver ? (
                <span className="font-mono text-[0.6vw] font-bold uppercase tracking-caps">
                  ▸ cambia
                </span>
              ) : null}
              <span className="font-mono text-[0.7vw] font-bold tabular-nums">
                {startTime === null ? budgetClock : paceClock}
              </span>
            </div>
          ) : null}

          {/* Cronómetro 5 min — clic para iniciar / detener */}
          <div
            onClick={toggleTimer}
            title={startTime === null ? "Clic para iniciar los 5 min" : "Clic para detener y reiniciar"}
            className={`pointer-events-auto group ml-[0.6vw] flex items-center gap-[0.4vw] rounded-full border bg-ink-900/80 px-[0.7vw] py-[0.35vh] cursor-pointer transition-colors ${timerColor} ${startTime === null ? "opacity-70 hover:opacity-100" : ""}`}
          >
            <Timer className="w-[0.85vw] h-[0.85vw]" />
            <span className="font-mono text-[0.82vw] font-bold tabular-nums">
              {startTime === null ? "5:00" : clock}
            </span>
            {startTime === null
              ? <span className="font-mono text-[0.6vw] uppercase tracking-caps opacity-60">iniciar</span>
              : <RotateCcw className="w-[0.7vw] h-[0.7vw] opacity-0 group-hover:opacity-60 transition-opacity" />
            }
          </div>
        </div>
        {/* Puntos de navegación */}
        <div className="flex items-center gap-[0.32vw]">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => navigate(`/${i + 1}`)}
              aria-label={`Ir a diapositiva ${i + 1}`}
              className={`pointer-events-auto rounded-full transition-all duration-300 ${
                i === index
                  ? "w-[1.8vw] h-[0.5vw] bg-accent"
                  : "w-[0.5vw] h-[0.5vw] bg-white/20 hover:bg-accent/50"
              }`}
            />
          ))}
        </div>
        {/* Controles + contador */}
        <div className="flex items-center gap-[0.7vw] pointer-events-auto">
          <span className="font-mono text-[0.78vw] text-zinc-500">
            {String(index + 1).padStart(2, "0")} / {SLIDES.length}
          </span>
          <button
            onClick={() => go(-1)}
            aria-label="Anterior"
            className="w-[2.4vw] h-[2.4vw] rounded-xl border border-white/10 bg-ink-800 text-zinc-400 hover:border-accent/50 hover:text-accent transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="w-[1.2vw] h-[1.2vw]" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Siguiente"
            className="w-[2.4vw] h-[2.4vw] rounded-xl bg-accent text-ink-950 hover:bg-accent-dim transition-colors flex items-center justify-center font-bold"
          >
            <ChevronRight className="w-[1.2vw] h-[1.2vw]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/:n" element={<Deck />} />
      <Route path="*" element={<Navigate to="/1" replace />} />
    </Routes>
  );
}
