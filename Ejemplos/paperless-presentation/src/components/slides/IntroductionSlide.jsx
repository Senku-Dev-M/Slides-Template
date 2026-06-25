import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const IntroductionSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[3vw]">
    <div className="max-w-[90%] w-full z-10">
      <div className="flex justify-center items-center mb-[3vh] gap-4">
        <Leaf size={36} className="text-[#0E9000]/40 -scale-x-100" />
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-[4vw] font-black text-[#2C5F2D] text-center"
        >
          RESUMEN DEL PROYECTO
        </motion.h2>
        <Leaf size={36} className="text-[#0E9000]/40" />
      </div>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/95 backdrop-blur-lg rounded-3xl p-[2vw] shadow-2xl mb-[3vh]"
      >
        <h3 className="text-[1.8vw] font-bold text-[#2C5F2D] mb-[1.5vh]">
          ¿De qué trata el Proyecto de Migración de Paperless-ngx?
        </h3>
        <p className="text-[1.2vw] text-gray-700 leading-relaxed">
          Modernización del sistema de gestión de documentos Paperless-ngx
          extrayendo los módulos de OCR y Búsqueda como microservicios
          independientes, aplicando el patrón Strangler Fig para una migración
          progresiva de un monolito Django a una arquitectura nativa de la nube.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-[2vw]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h4 className="text-[1.4vw] font-bold text-[#4A7C59] mb-[1vh]">
            Objetivos Clave
          </h4>
          <ul className="space-y-[0.5vh] text-[1vw] text-gray-700">
            <li>• Extraer OCR y Búsqueda como microservicios</li>
            <li>• Implementar una Anti-corruption Layer</li>
            <li>• Mantener la compatibilidad con el sistema heredado</li>
            <li>• Aplicar prácticas de DevOps y CI/CD</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h4 className="text-[1.4vw] font-bold text-[#4A7C59] mb-[1vh]">
            Beneficios Esperados
          </h4>
          <ul className="space-y-[0.5vh] text-[1vw] text-gray-700">
            <li>• Escalado horizontal independiente</li>
            <li>• Adopción de tecnología moderna</li>
            <li>• Migración sin tiempo de inactividad</li>
            <li>• Observabilidad mejorada</li>
          </ul>
        </motion.div>
      </div>
    </div>
  </div>
);

export default IntroductionSlide;
