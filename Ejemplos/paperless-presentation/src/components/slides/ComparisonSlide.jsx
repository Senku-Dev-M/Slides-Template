import { motion } from "framer-motion";

const ComparisonSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[4vw] font-black text-[#2C5F2D] mb-[3vh] text-center"
      >
        ESTADO DEL PROGRESO
      </motion.h2>

      <div className="grid grid-cols-2 gap-[2vw]">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-3xl p-[2vw] shadow-2xl"
        >
          <h3 className="text-[2vw] font-black text-[#4A7C59] mb-[2vh]">
            Funcionalidades Planificadas
          </h3>
          <div className="space-y-[1vh]">
            <div className="bg-green-50 p-[1vw] rounded-xl border-2 border-green-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 1: Microservicio de OCR
              </p>
            </div>
            <div className="bg-green-50 p-[1vw] rounded-xl border-2 border-green-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 1: Integración de ACL
              </p>
            </div>
            <div className="bg-green-50 p-[1vw] rounded-xl border-2 border-green-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 1: API Gateway
              </p>
            </div>
            <div className="bg-yellow-50 p-[1vw] rounded-xl border-2 border-yellow-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 2: Microservicio de Búsqueda
              </p>
            </div>
            <div className="bg-yellow-50 p-[1vw] rounded-xl border-2 border-yellow-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 2: SPA Frontend
              </p>
            </div>
            <div className="bg-gray-50 p-[1vw] rounded-xl border-2 border-gray-200">
              <p className="text-[1vw] font-bold text-gray-800">
                Fase 2: Stack de Observabilidad
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-3xl p-[2vw] shadow-2xl"
        >
          <h3 className="text-[2vw] font-black text-[#2C5F2D] mb-[2vh]">
            Estado Actual
          </h3>
          <div className="space-y-[1vh]">
            <div className="bg-green-100 p-[1vw] rounded-xl border-2 border-green-400">
              <p className="text-[1vw] font-bold text-green-800">
                ✓ Microservicio de OCR (100%)
              </p>
            </div>
            <div className="bg-green-100 p-[1vw] rounded-xl border-2 border-green-400">
              <p className="text-[1vw] font-bold text-green-800">
                ✓ ACL con Triggers (100%)
              </p>
            </div>
            <div className="bg-green-100 p-[1vw] rounded-xl border-2 border-green-400">
              <p className="text-[1vw] font-bold text-green-800">
                ✓ API Gateway + Autenticación (100%)
              </p>
            </div>
            <div className="bg-yellow-100 p-[1vw] rounded-xl border-2 border-yellow-400">
              <p className="text-[1vw] font-bold text-yellow-800">
                ⚡ Microservicio de Búsqueda (60%)
              </p>
            </div>
            <div className="bg-yellow-100 p-[1vw] rounded-xl border-2 border-yellow-400">
              <p className="text-[1vw] font-bold text-yellow-800">
                ⚡ SPA Frontend (60%)
              </p>
            </div>
            <div className="bg-red-100 p-[1vw] rounded-xl border-2 border-red-400">
              <p className="text-[1vw] font-bold text-red-800">
                ○ Observabilidad (0%)
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-[3vh] bg-[#4A7C59] rounded-2xl p-[1.5vw] shadow-2xl text-center"
      >
        <p className="text-[1.3vw] font-bold text-white">
          Fase 1 Completa - Fase 2 En Progreso
        </p>
      </motion.div>
    </div>
  </div>
);

export default ComparisonSlide;
