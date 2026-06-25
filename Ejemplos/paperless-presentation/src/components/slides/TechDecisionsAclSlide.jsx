import { motion } from "framer-motion";

const TechDecisionsAclSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        DECISIONES DE TECNOLOGÍA: ACL
      </motion.h2>

      <div className="space-y-[1.5vh]">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh]">
            ACL: C# + .NET 8 Servicio en Segundo Plano (Arquitectura Onion)
          </h3>
          <div className="grid grid-cols-3 gap-[1vw]">
            <div className="bg-green-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-green-900 mb-[0.3vh]">
                ¿Por qué?
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Servicio en segundo plano para evitar acceso directo desde otros
                servicios.
              </p>
            </div>
            <div className="bg-blue-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-blue-900 mb-[0.3vh]">
                Arquitectura
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Capas de Onion para simplicidad
              </p>
            </div>
            <div className="bg-purple-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-purple-900 mb-[0.3vh]">
                Rol
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Traducción y sincronización de datos entre ambos sistemas
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#2C5F2D] mb-[1vh]">
            Sincronización Bidireccional
          </h3>
          <div className="grid grid-cols-2 gap-[1vw]">
            <div className="bg-blue-50 p-[1vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[1vw] font-bold text-blue-900 mb-[0.5vh]">
                De Legacy a Moderno
              </p>
              <ul className="text-[0.75vw] text-gray-700 space-y-[0.3vh]">
                <li>• PostgreSQL NOTIFY/LISTEN</li>
                <li>• Disparadores de base de datos detectan cambios</li>
                <li>• Obtener a través de la API REST de Paperless</li>
                <li>• Publicar en eventos de RabbitMQ</li>
              </ul>
            </div>
            <div className="bg-green-50 p-[1vw] rounded-lg border-l-4 border-green-500">
              <p className="text-[1vw] font-bold text-green-900 mb-[0.5vh]">
                De Moderno a Legacy
              </p>
              <ul className="text-[0.75vw] text-gray-700 space-y-[0.3vh]">
                <li>• Consumir eventos de RabbitMQ</li>
                <li>• Capa de traducción de modelos</li>
                <li>• POST a través de la API REST de Paperless</li>
                <li>• Autenticación con token heredado del usuario</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#2C5F2D] mb-[1vh]">
            Plan de Migración
          </h3>
          <div className="grid grid-cols-2 gap-[1vw]">
            <div className="bg-yellow-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-yellow-900 mb-[0.3vh]">
                Patrón Teórico: Strangler Fig
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Migración progresiva de características sin tocar el sistema
                legacy.
              </p>
            </div>
            <div className="bg-orange-50 p-[1vw] rounded-lg">
              <p className="text-[0.9vw] font-semibold text-orange-900 mb-[0.3vh]">
                Patrón Pragmático: Anti-corruption Layer (ACL)
              </p>
              <p className="text-[0.75vw] text-gray-700">
                Mantiene la consistencia de los datos durante la transición,
                permitiendo sincronización bidireccional.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default TechDecisionsAclSlide;
