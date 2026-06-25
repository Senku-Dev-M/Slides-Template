import { motion } from "framer-motion";

// Marco de navegador minimalista para enmarcar capturas reales del MVP web.
export default function BrowserFrame({ src, alt, url = "marketlens.app", className = "", delay = 0, imgHeight = "h-[21vh]" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-xl border border-white/10 bg-ink-850 shadow-2xl ${className}`}
    >
      <div className="flex items-center gap-[0.5vw] border-b border-white/[0.06] bg-ink-800 px-[1vw] py-[0.9vh]">
        <span className="w-[0.6vw] h-[0.6vw] rounded-full bg-rose-400/70" />
        <span className="w-[0.6vw] h-[0.6vw] rounded-full bg-amber-400/70" />
        <span className="w-[0.6vw] h-[0.6vw] rounded-full bg-emerald-400/70" />
        <div className="ml-[0.8vw] flex-1 rounded-md bg-ink-950/60 px-[0.9vw] py-[0.4vh] font-mono text-[0.65vw] text-zinc-500">
          {url}
        </div>
      </div>
      <img src={src} alt={alt} className={`block w-full ${imgHeight} object-cover object-top`} />
    </motion.div>
  );
}
