import { motion } from "framer-motion";
import { Wand2, TrendingUp, Brain } from "lucide-react";

export default function TitleSlide() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-0">
      {/* Halo central */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        <div
          className="w-[45vw] h-[45vw] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(212,244,98,0.08), transparent)",
          }}
        />
      </div>

      {/* Icono principal */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-[3vh]"
      >
        <div className="w-[7vw] h-[7vw] rounded-2xl bg-accent flex items-center justify-center shadow-2xl">
          <Wand2 className="w-[3.8vw] h-[3.8vw] text-ink-950" strokeWidth={2.2} />
        </div>
      </motion.div>

      {/* Nombre */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="relative z-10 text-center"
      >
        <h1 className="font-display font-bold text-[5.5vw] leading-none tracking-tight text-zinc-50">
          Market<span className="text-accent">Lens</span>
        </h1>
        <p className="mt-[1.8vh] text-[1.55vw] text-zinc-400 font-medium max-w-[48vw] leading-snug">
          Validación de ideas con IA + recomendación de pivote estratégico
          para aceleradoras e incubadoras
        </p>
      </motion.div>

      {/* Pills de tecnología */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 mt-[3.5vh] flex flex-wrap justify-center gap-[0.7vw]"
      >
        {[
          "Python · FastAPI",
          "React 18 · TypeScript",
          "PostgreSQL · Redis",
          "OpenRouter AI",
          "Google Trends · Reddit",
        ].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/[0.10] bg-ink-800 px-[1.1vw] py-[0.65vh] font-mono text-[0.75vw] text-zinc-300"
          >
            {t}
          </span>
        ))}
      </motion.div>

      {/* Tarjeta autor */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        className="relative z-10 mt-[4.5vh] border border-white/[0.07] bg-ink-900 rounded-2xl px-[3vw] py-[2vh] flex items-center gap-[2vw]"
      >
        <div>
          <p className="font-mono text-[0.7vw] text-zinc-500 uppercase tracking-caps mb-[0.6vh]">
            Parte individual — Proyecto integrador
          </p>
          <p className="font-display font-bold text-[1.3vw] text-zinc-100">
            Rodrigo Machaca Aruquipa
          </p>
        </div>
        <div className="w-px h-[4vh] bg-white/[0.08]" />
        <div className="flex gap-[1.2vw]">
          {[
            { icon: Brain, label: "IA + LLM" },
            { icon: TrendingUp, label: "Señales de mercado" },
            { icon: Wand2, label: "Pivote prescriptivo" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-[0.5vw]">
              <Icon className="w-[0.9vw] h-[0.9vw] text-accent" />
              <span className="font-mono text-[0.72vw] text-zinc-400">{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
