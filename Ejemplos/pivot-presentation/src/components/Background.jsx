import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  BarChart3,
  Search,
  Gauge,
  Brain,
  Activity,
  Target,
  LineChart,
  Signal,
  PieChart,
} from "lucide-react";

// Conjunto de íconos temáticos: señales de mercado, datos y validación con IA.
const ICONS = [
  TrendingUp,
  BarChart3,
  Search,
  Gauge,
  Brain,
  Activity,
  Target,
  LineChart,
  Signal,
  PieChart,
];

// Fondo ambiental: malla sutil + íconos de "señales de mercado" que cruzan
// lento, evocando las fuentes heterogéneas que el motor agrega. Tono grafito,
// sin ruido visual.
export default function Background() {
  const items = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        Icon: ICONS[i % ICONS.length],
        top: `${((i * 37) % 86) + 5}%`,
        delay: -(i * 6 + Math.random() * 12),
        duration: 34 + Math.random() * 28,
        size: 22 + Math.random() * 28,
        // ~1 de cada 3 en lima, el resto en blanco muy tenue.
        lime: i % 3 === 0,
        op: 0.035 + Math.random() * 0.035,
        drift: (Math.random() - 0.5) * 36,
        rot: (Math.random() - 0.5) * 16,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* halo lima superior */}
      <div
        className="absolute -top-[20vh] left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(212,244,98,0.07), transparent)",
        }}
      />
      {/* malla de puntos */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />
      {/* íconos de señales de mercado que cruzan lento */}
      {items.map((s) => {
        const Icon = s.Icon;
        return (
          <motion.div
            key={s.id}
            className="absolute"
            style={{ top: s.top, opacity: s.op }}
            initial={{ x: "-10vw", y: 0, rotate: -s.rot }}
            animate={{ x: "112vw", y: s.drift, rotate: s.rot }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Icon
              style={{
                width: s.size,
                height: s.size,
                color: s.lime ? "rgb(212,244,98)" : "rgb(228,228,231)",
              }}
              strokeWidth={1.3}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
