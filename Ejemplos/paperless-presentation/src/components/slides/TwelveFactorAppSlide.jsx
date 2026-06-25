import { motion } from "framer-motion";

const TwelveFactorAppSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3.5vw] font-black text-[#2C5F2D]  text-center"
      >
        ADOPCIÓN DE TWELVE-FACTOR APP
      </motion.h2>

      <div className="grid grid-cols-3 gap-[1.5vw]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-[1vh]"
        >
          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              I. Código Base (Codebase)
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Repositorios de GitLab separados por microservicio
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              II. Dependencias
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Declaración explícita con lock files (NuGet, pnpm)
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              III. Configuraciones
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Variables de entorno inyectadas dinámicamente
            </p>
          </div>
          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              IV. Backing Services
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              PostgreSQL, Elasticsearch, RabbitMQ a través de URLs
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-[1vh]"
        >
          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              V. Construir, Desplegar, Ejecutar
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Separación de pipeline de CI/CD de GitLab
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              VI. Procesos
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Microservicios sin estado con estado compartido externalizado
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              VII. Asignación de Puertos
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Servicios autocontenidos con configuración explícita de puertos
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              VIII. Concurrencia
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Escalado horizontal: réplicas de OCR (3-5), Búsqueda (2-4)
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-[1vh]"
        >
          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#4A7C59] mb-[0.5vh]">
              IX. Desechabilidad
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Arranque rápido, apagado elegante con manejo de NACK
            </p>
          </div>
          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              X. Paridad en Desarrollo y Producción
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Docker Compose refleja la infraestructura de producción
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              XI. Historiales
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Flujos de eventos de stdout/stderr con registro estructurado
            </p>
          </div>

          <div className="bg-white/95 rounded-2xl p-[1.2vw] shadow-xl">
            <h3 className="text-[1.2vw] font-bold text-[#2C5F2D] mb-[0.5vh]">
              XII. Administración de procesos
            </h3>
            <p className="text-[0.85vw] text-gray-700">
              Tareas únicas como trabajos efímeros (migraciones, indexaciones)
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-[2vh] bg-[#4A7C59] rounded-2xl p-[1vw] text-center"
      >
        <p className="text-[1vw] font-bold text-white">
          Base para la portabilidad y escalabilidad
        </p>
      </motion.div>
    </div>
  </div>
);

export default TwelveFactorAppSlide;
