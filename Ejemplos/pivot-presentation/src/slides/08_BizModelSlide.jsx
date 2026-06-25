import { motion } from "framer-motion";
import { Building2, Users, RefreshCw, TrendingUp } from "lucide-react";
import { Slide, SlideHeader, Card, Bullet, Stat } from "../components/SlideShell.jsx";

export default function BizModelSlide() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="04 · Modelo de negocio"
        title="Modelo de"
        accent=" negocio"
        subtitle="El programa de aceleración compra la licencia; los fundadores de la cohorte son los usuarios. Un contrato, múltiples usuarios."
      />

      <div className="grid grid-cols-3 gap-[1.4vw] mb-[1.6vh]">
        <Stat value="USD 4.800" label="ARPA anual por programa" sub="~USD 160 por fundador (cohorte 15)" delay={0.15} />
        <Stat value="85%" label="Margen bruto" sub="Inferencia gratuita (OpenRouter) en fase MVP" delay={0.22} tone="emerald" />
        <Stat value="≈ 6,1×" label="LTV / CAC" sub="LTV ~USD 12.240 · CAC B2B ~USD 2.000" delay={0.29} />
      </div>

      <div className="grid grid-cols-2 gap-[1.4vw] items-stretch">
        {/* Economía unitaria */}
        <Card delay={0.35} className="p-[1.6vw]">
          <p className="eyebrow mb-[1.6vh]">Economía unitaria (por programa)</p>
          <table className="w-full text-[0.86vw]">
            <tbody>
              {[
                ["ARPA (anual)", "USD 4.800", "text-zinc-100"],
                ["Costo variable de servicio", "~USD 720", "text-zinc-300"],
                ["Margen bruto", "85%", "text-emerald-400"],
                ["CAC (venta directa B2B)", "USD 2.000", "text-zinc-300"],
                ["Vida media del cliente", "≈ 3 años", "text-zinc-300"],
                ["LTV (ARPA × margen × vida)", "≈ USD 12.240", "text-zinc-100"],
                ["LTV / CAC", "≈ 6,1×", "text-accent font-bold"],
                ["Recuperación del CAC", "≈ 5 meses", "text-emerald-400"],
              ].map(([k, v, cls]) => (
                <tr key={k} className="border-b border-white/[0.05] last:border-0">
                  <td className="py-[0.95vh] text-zinc-500">{k}</td>
                  <td className={`py-[0.95vh] text-right font-mono font-medium ${cls}`}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Flujo de valor */}
        <Card delay={0.42} className="p-[1.6vw] flex flex-col">
          <p className="eyebrow mb-[1.6vh]">Flujo de valor · fuentes de ingreso</p>
          <div className="flex flex-col justify-between flex-1 gap-[1.2vh]">
            {[
              { icon: Building2, tone: "text-accent", label: "Aceleradora (cliente que paga)", desc: "Licencia anual de USD 4.800 · habilita la herramienta para toda su cohorte" },
              { icon: Users, tone: "text-blue-400", label: "Fundadores (usuarios)", desc: "Validan sus ideas y reciben pivotes accionables" },
              { icon: RefreshCw, tone: "text-emerald-400", label: "Renovación anual", desc: "Objetivo ≥ 70% · cada punto de renovación = USD 4.800 de ARR recurrente" },
              { icon: TrendingUp, tone: "text-purple-400", label: "Activo de datos", desc: "Cada análisis calibra el modelo · efecto de red de datos" },
            ].map(({ icon: Icon, tone, label, desc }) => (
              <div key={label} className="flex items-start gap-[0.9vw]">
                <div className={`w-[2.2vw] h-[2.2vw] rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center shrink-0`}>
                  <Icon className={`w-[1.1vw] h-[1.1vw] ${tone}`} />
                </div>
                <div>
                  <p className="text-[0.9vw] font-semibold text-zinc-100 leading-tight">{label}</p>
                  <p className="text-[0.78vw] text-zinc-500 leading-snug mt-[0.2vh]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Slide>
  );
}
