import { motion } from "framer-motion";

// Marco base de cada diapositiva: padding consistente y centrado vertical.
export function Slide({ children, className = "" }) {
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-center px-[5vw] py-[7vh] ${className}`}
    >
      {children}
    </div>
  );
}

// Encabezado: eyebrow (mono), titulo (display) y bajada opcional.
export function SlideHeader({ eyebrow, title, subtitle, accent }) {
  return (
    <div className="mb-[3.2vh] z-10">
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow mb-[1.2vh] flex items-center gap-[0.6vw]"
        >
          <span className="inline-block w-[1.6vw] h-px bg-accent/60" />
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="font-display font-bold text-[2.7vw] leading-[1.05] tracking-tight text-zinc-50"
      >
        {title}
        {accent && <span className="text-accent">{accent}</span>}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[1.05vw] text-zinc-400 max-w-[58vw] mt-[1.4vh] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export function Card({ children, className = "", delay = 0, spot = false, y = 22 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${spot ? "panel-spot" : "panel"} ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Etiqueta de seccion / tag pequeña
export function Pill({ children, tone = "default" }) {
  const tones = {
    default: "border-white/10 text-zinc-300 bg-ink-800",
    accent: "border-accent/40 text-accent bg-accent/10",
    emerald: "border-emerald-400/30 text-emerald-300 bg-emerald-400/10",
    amber: "border-amber-400/30 text-amber-300 bg-amber-400/10",
    rose: "border-rose-400/30 text-rose-300 bg-rose-400/10",
  };
  return (
    <span
      className={`inline-flex items-center gap-[0.4vw] rounded-full border px-[0.9vw] py-[0.5vh] font-mono text-[0.72vw] font-medium uppercase tracking-caps ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

// Cifra destacada
export function Stat({ value, label, sub, delay = 0, tone = "accent" }) {
  const colors = {
    accent: "text-accent",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    zinc: "text-zinc-100",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="panel px-[1.6vw] py-[2vh]"
    >
      <div className={`font-display font-bold text-[2.4vw] leading-none ${colors[tone]}`}>
        {value}
      </div>
      <div className="mt-[1vh] text-[0.92vw] font-semibold text-zinc-200">{label}</div>
      {sub && <div className="mt-[0.4vh] text-[0.78vw] text-zinc-500">{sub}</div>}
    </motion.div>
  );
}

export function Bullet({ children, tone = "accent" }) {
  const dot = {
    accent: "bg-accent",
    emerald: "bg-emerald-400",
    rose: "bg-rose-400",
    amber: "bg-amber-400",
  };
  return (
    <li className="relative pl-[1.3vw] text-[0.98vw] leading-relaxed text-zinc-300">
      <span
        className={`absolute left-0 top-[0.85vh] w-[0.45vw] h-[0.45vw] rounded-[2px] ${dot[tone]}`}
      />
      {children}
    </li>
  );
}
