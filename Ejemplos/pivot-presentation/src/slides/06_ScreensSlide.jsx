import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from "lucide-react";
import { Slide, SlideHeader, Pill } from "../components/SlideShell.jsx";

const VIDEO_SRC = "/demo/mvp-demo.mp4";

const STEPS = [
  { n: "01", label: "Captura de idea", desc: "Lenguaje natural → keywords IA" },
  { n: "02", label: "Análisis en vivo", desc: "Trends · DuckDuckGo · HN" },
  { n: "03", label: "Veredicto 0–100", desc: "Score + diagnóstico IA" },
  { n: "04", label: "Pivote prescriptivo", desc: "Origen → destino estratégico" },
];

const SPEEDS = [3, 4, 6];

function fmt(s) {
  if (!s || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function VideoPlayer({ src }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [exists, setExists] = useState(true);
  const [speed, setSpeed] = useState(3);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      setProgress((v.currentTime / (v.duration || 1)) * 100);
      setCurrentTime(v.currentTime);
      setDuration(v.duration || 0);
    };
    const onMeta = () => setDuration(v.duration || 0);
    const onEnd = () => { setPlaying(false); setProgress(0); setCurrentTime(0); };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    const onError = () => setExists(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("ended", onEnd);
    v.addEventListener("error", onError);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("ended", onEnd);
      v.removeEventListener("error", onError);
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    playing ? v.pause() : v.play();
    setPlaying(!playing);
  };

  const seek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - rect.left) / rect.width) * v.duration;
  };

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed;
  }, []);

  const changeSpeed = (s) => {
    setSpeed(s);
    if (videoRef.current) videoRef.current.playbackRate = s;
  };

  const skip = (sec) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(v.currentTime + sec, 0), v.duration || 0);
  };

  if (!exists) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-[1.2vh] border border-dashed border-white/20 rounded-xl bg-ink-900/60 text-center px-8">
        <div className="w-[3vw] h-[3vw] rounded-full border border-white/15 flex items-center justify-center">
          <Play className="w-[1.4vw] h-[1.4vw] text-zinc-500 ml-[0.2vw]" />
        </div>
        <p className="font-mono text-[0.78vw] text-zinc-500 uppercase tracking-caps">Video de demostración</p>
        <p className="text-[0.72vw] text-zinc-600 max-w-[20vw] leading-snug">
          Coloca el archivo de grabación en<br />
          <span className="text-accent font-mono">pivot-presentation/public/demo/mvp-demo.mp4</span>
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-black group">
      <video
        ref={videoRef}
        src={src}
        muted={muted}
        playsInline
        className="w-full h-full object-contain"
        onClick={toggle}
      />

      {/* Overlay controles */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* Barra de progreso — área de clic amplia */}
        <div
          className="mx-[1.2vw] mb-[0.3vh] py-[0.6vh] cursor-pointer group/bar"
          onClick={seek}
        >
          <div className="h-[6px] bg-white/20 rounded-full group-hover/bar:h-[8px] transition-all">
            <div
              className="h-full bg-accent rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controles */}
        <div className="flex items-center gap-[0.8vw] px-[1.2vw] pb-[1.2vh]">
          <button
            onClick={() => skip(-10)}
            className="w-[1.8vw] h-[1.8vw] rounded-full border border-white/20 flex items-center justify-center hover:border-accent/50"
            title="-10s"
          >
            <SkipBack className="w-[0.85vw] h-[0.85vw] text-zinc-400" />
          </button>
          <button
            onClick={toggle}
            className="w-[2.2vw] h-[2.2vw] rounded-full bg-accent flex items-center justify-center shrink-0"
          >
            {playing
              ? <Pause className="w-[1vw] h-[1vw] text-ink-950" />
              : <Play className="w-[1vw] h-[1vw] text-ink-950 ml-[0.15vw]" />
            }
          </button>
          <button
            onClick={() => skip(10)}
            className="w-[1.8vw] h-[1.8vw] rounded-full border border-white/20 flex items-center justify-center hover:border-accent/50"
            title="+10s"
          >
            <SkipForward className="w-[0.85vw] h-[0.85vw] text-zinc-400" />
          </button>
          <button
            onClick={() => setMuted(!muted)}
            className="w-[1.8vw] h-[1.8vw] rounded-full border border-white/20 flex items-center justify-center"
          >
            {muted
              ? <VolumeX className="w-[0.85vw] h-[0.85vw] text-zinc-400" />
              : <Volume2 className="w-[0.85vw] h-[0.85vw] text-zinc-400" />
            }
          </button>
          {/* Velocidad */}
          <div className="flex items-center gap-[0.3vw] ml-[0.4vw]">
            {SPEEDS.map((s) => (
              <button
                key={s}
                onClick={() => changeSpeed(s)}
                className={`font-mono text-[0.6vw] px-[0.4vw] py-[0.2vh] rounded border transition-colors ${
                  speed === s
                    ? "border-accent bg-accent/20 text-accent"
                    : "border-white/20 text-zinc-500 hover:border-accent/50 hover:text-zinc-300"
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
          {/* Tiempo */}
          <span className="font-mono text-[0.65vw] text-white/40 ml-[0.6vw]">
            {fmt(currentTime)} / -{fmt(duration - currentTime)}
          </span>
          <span className="font-mono text-[0.65vw] text-white/25 ml-auto">
            MarketLens · Demo completo
          </span>
        </div>
      </div>

      {/* Play central cuando está parado */}
      {!playing && (
        <div
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
          onClick={toggle}
        >
          <div className="w-[4.5vw] h-[4.5vw] rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center shadow-2xl">
            <Play className="w-[2vw] h-[2vw] text-ink-950 ml-[0.3vw]" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ScreensSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="09 · Demostración del MVP"
        title="Demostración del"
        accent=" MVP"
        subtitle="Flujo completo: idea en lenguaje natural → señales de mercado en vivo → veredicto 0–100 → pivote estratégico."
      />

      <div className="grid grid-cols-[1fr_auto] gap-[1.6vw] items-stretch" style={{ height: "62vh" }}>
        {/* Video */}
        <VideoPlayer src={VIDEO_SRC} />

        {/* Steps laterales */}
        <div className="flex flex-col justify-between w-[13vw]">
          {STEPS.map((s) => (
            <div key={s.n} className="flex items-start gap-[0.7vw]">
              <span className="font-mono text-[0.7vw] text-accent font-bold mt-[0.1vh]">{s.n}</span>
              <div>
                <p className="text-[0.82vw] font-semibold text-zinc-200 leading-tight">{s.label}</p>
                <p className="text-[0.7vw] text-zinc-500 mt-[0.2vh] leading-snug">{s.desc}</p>
              </div>
            </div>
          ))}

          {/* Stack pills */}
          <div className="mt-auto pt-[1vh] border-t border-white/[0.06]">
            <p className="font-mono text-[0.65vw] text-zinc-600 uppercase tracking-caps mb-[0.7vh]">Stack</p>
            <div className="flex flex-col gap-[0.4vh]">
              {["React 18 + Vite", "FastAPI async", "PostgreSQL 16", "OpenRouter IA"].map(t => (
                <Pill key={t} className="text-[0.65vw]">{t}</Pill>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
