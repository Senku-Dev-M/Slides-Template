import { motion } from "framer-motion";

const TechDecisionsOcrSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        DECISIONES DE TECNOLOGÍA: OCR
      </motion.h2>

      <div className="space-y-[1.5vh]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh]">
            Microservicio de OCR: C# + .NET 8 + ASP.NET Core (Arquitectura
            Hexagonal)
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Alto rendimiento y tipado seguro. Equipo con mucha experiencia
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Integración
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Soporte nativo de Tesseract.NET
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Beneficios
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Tipado fuerte, I/O asíncronos
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh]">
            Base de Datos de OCR: PostgreSQL 17
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Compatibilidad con el sistema heredado
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Características
              </p>
              <p className="text-[0.75vw] text-gray-700">
                JSONB para metadatos de OCR
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Beneficios
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Cumplimiento de ACID, disparadores
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#2C5F2D] mb-[1vh]">
            Beneficios de la Arquitectura Hexagonal
          </h3>
          <div className="grid grid-cols-2 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                Puertos y Adaptadores
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Separación clara de responsabilidades
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Testing
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Capas independientes facilitan pruebas
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default TechDecisionsOcrSlide;
