import { motion } from "framer-motion";

const TechDecisionsSearchSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        DECISIONES DE TECNOLOGÍA: BÚSQUEDA
      </motion.h2>

      <div className="space-y-[1.5vh]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh]">
            Microservicio de Búsqueda: TypeScript + NestJS (Arquitectura Hexagonal)
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Manejo nativo de JSON
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Framework
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Inyección de dependencias, decoradores
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Integración
              </p>
              <p className="text-[0.75vw] text-gray-700">
                @nestjs/elasticsearch tipado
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
            Índice de Búsqueda: Elasticsearch 8.x
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Líder en búsqueda de texto completo
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Características
              </p>
              <p className="text-[0.75vw] text-gray-700">
                BM25, coincidencias difusas
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Beneficios
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Escalado horizontal, sharding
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
            API de Solo Lectura
          </h3>
          <div className="grid grid-cols-2 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                Endpoints Públicos
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Solo GET /query y /suggest
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Operaciones de Escritura
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Internas a través de eventos de RabbitMQ
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default TechDecisionsSearchSlide;
