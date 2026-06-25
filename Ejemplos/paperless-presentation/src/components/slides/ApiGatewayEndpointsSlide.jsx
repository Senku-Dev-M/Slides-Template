import { motion } from "framer-motion";

const ApiGatewayEndpointsSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3.5vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        ENDPOINTS DEL API GATEWAY
      </motion.h2>

      <div className="grid grid-cols-2 gap-[2vw]">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl"
        >
          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1.5vh]">
            Endpoints de OCR
          </h3>
          <div className="space-y-[0.8vh]">
            <div className="bg-green-50 p-[0.8vw] rounded-lg border-l-4 border-green-500">
              <p className="text-[0.9vw] font-bold text-green-800">
                POST /api/ocr/process
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Subir documento para OCR
              </p>
            </div>
            <div className="bg-blue-50 p-[0.8vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[0.9vw] font-bold text-blue-800">
                GET /api/ocr/status/:id
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Verificar estado de procesamiento
              </p>
            </div>
            <div className="bg-blue-50 p-[0.8vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[0.9vw] font-bold text-blue-800">
                GET /api/ocr/documents
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Listar documentos de usuario
              </p>
            </div>
            <div className="bg-blue-50 p-[0.8vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[0.9vw] font-bold text-blue-800">
                GET /api/ocr/download/:id
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Descargar archivo procesado
              </p>
            </div>
          </div>

          <h3 className="text-[1.5vw] font-bold text-[#4A7C59] mb-[1vh] mt-[2vh]">
            Endpoints de Búsqueda
          </h3>
          <div className="space-y-[0.8vh]">
            <div className="bg-blue-50 p-[0.8vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[0.9vw] font-bold text-blue-800">
                GET /api/search/query
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Búsqueda de texto completo con filtros
              </p>
            </div>
            <div className="bg-blue-50 p-[0.8vw] rounded-lg border-l-4 border-blue-500">
              <p className="text-[0.9vw] font-bold text-blue-800">
                GET /api/search/suggest
              </p>
              <p className="text-[0.75vw] text-gray-600">
                Sugerencias de autocompletado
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
          <h3 className="text-[1.5vw] font-bold text-[#2C5F2D] mb-[1vh]">
            Características
          </h3>
          <div className="space-y-[1vh]">
            <div className="bg-green-50 p-[1.2vw] rounded-lg border-2 border-green-200">
              <p className="text-[1vw] font-bold text-gray-800 mb-[0.5vh]">
                Validación de JWT
              </p>
              <p className="text-[0.85vw] text-gray-700">
                Autenticación con Supabase
              </p>
            </div>
            <div className="bg-blue-50 p-[1.2vw] rounded-lg border-2 border-blue-200">
              <p className="text-[1vw] font-bold text-gray-800 mb-[0.5vh]">
                Load Balancing
              </p>
              <p className="text-[0.85vw] text-gray-700">
                Round-robin entre réplicas del servicio
              </p>
            </div>
            <div className="bg-purple-50 p-[1.2vw] rounded-lg border-2 border-purple-200">
              <p className="text-[1vw] font-bold text-gray-800 mb-[0.5vh]">
                Contexto de Usuario
              </p>
              <p className="text-[0.85vw] text-gray-700">
                Inyección automática de cabecera desde JWT
              </p>
            </div>
            <div className="bg-yellow-50 p-[1.2vw] rounded-lg border-2 border-yellow-200">
              <p className="text-[1vw] font-bold text-gray-800 mb-[0.5vh]">
                Rate Limiting
              </p>
              <p className="text-[0.85vw] text-gray-700">
                Microservicio de Búsqueda: 60 req/min | Microservicio de OCR: 10
                req/min
              </p>
            </div>
            <div className="bg-red-50 p-[1.2vw] rounded-lg border-2 border-red-200">
              <p className="text-[1vw] font-bold text-gray-800 mb-[0.5vh]">
                Circuit Breaker
              </p>
              <p className="text-[0.85vw] text-gray-700">
                Tolerancia a fallos y resiliencia
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default ApiGatewayEndpointsSlide;
