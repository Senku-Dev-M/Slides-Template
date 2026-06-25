import { motion } from "framer-motion";

const TechDecisionsInfraSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        DECISIONES DE TECNOLOGÍA: INFRAESTRUCTURA
      </motion.h2>

      <div className="space-y-[1.5vh]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh]">
            Cola de Mensajes: RabbitMQ 3.13
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Patrones de enrutamiento flexibles
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Características
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Dead-letter queues, durabilidad
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Patrón
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Coreografía sobre orquestación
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
            API Gateway: Ocelot + .NET 8 + ASP.NET Core
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Integración con el ecosistema .NET
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Características
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Enrutamiento de solicitudes, rate limiting, load balancing
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Configuración
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Enrutamiento declarativo con JSON
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-[1.5vw]">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
          >
            <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
              IAM: Autenticación con Supabase
            </h3>
            <div className="space-y-[0.5vh]">
              <div className="bg-green-50 p-[0.8vw] rounded-lg">
                <p className="text-[0.8vw] text-gray-700">
                  OAuth2 (Email/Password, Google)
                </p>
              </div>
              <div className="bg-blue-50 p-[0.8vw] rounded-lg">
                <p className="text-[0.8vw] text-gray-700">JWT</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
          >
            <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
              Almacenamiento de Archivos Moderno: Bucket de Supabase
            </h3>
            <div className="space-y-[0.5vh]">
              <div className="bg-green-50 p-[0.8vw] rounded-lg">
                <p className="text-[0.8vw] text-gray-700">
                  Free-tier que incluye hasta 1GB
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
          >
            <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
              Frontend: React + TypeScript + Tailwind
            </h3>
            <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
              (Arquitectura Feature-based)
            </h3>
            <div className="space-y-[0.5vh]">
              <div className="bg-blue-50 p-[0.8vw] rounded-lg">
                <p className="text-[0.8vw] text-gray-700">
                  Gestión de estado con Zustand
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </div>
);

export default TechDecisionsInfraSlide;
