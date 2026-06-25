import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { Slide } from "../components/SlideShell.jsx";

export default function ThanksSlide() {
  return (
    <Slide className="flex flex-col items-center justify-center text-center gap-0">
      {/* Halo de fondo decorativo */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        <div
          className="w-[50vw] h-[50vw] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(212,244,98,0.06), transparent)",
          }}
        />
      </div>

      <div className="z-10 flex flex-col items-center justify-center">
        {/* Eyebrow / Sección */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[0.85vw] text-accent uppercase tracking-caps mb-[2.5vh] flex items-center gap-[0.8vw]"
        >
          <span className="inline-block w-[1.6vw] h-px bg-accent/60" />
          10 · Cierre de la presentación
          <span className="inline-block w-[1.6vw] h-px bg-accent/60" />
        </motion.div>

        {/* Título Principal */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-[6vw] leading-none tracking-tight text-zinc-50 mb-[3vh]"
        >
          ¡Muchas <span className="text-accent">Gracias!</span>
        </motion.h1>

        {/* Subtítulo con Icono */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-[0.8vw] text-zinc-300"
        >
          <div className="w-[2.4vw] h-[2.4vw] rounded-full bg-accent/10 flex items-center justify-center text-accent">
            <HelpCircle className="w-[1.4vw] h-[1.4vw] animate-pulse" />
          </div>
          <h2 className="font-display text-[2.2vw] font-medium leading-none">
            ¿Preguntas o Comentarios?
          </h2>
        </motion.div>
      </div>
    </Slide>
  );
}
