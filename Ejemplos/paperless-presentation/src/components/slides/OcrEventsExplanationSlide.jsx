import { motion } from "framer-motion";

const OcrEventsExplanationSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <div className="max-w-[95%] w-full z-10">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[3.5vw] font-black text-[#2C5F2D] mb-[2vh] text-center"
      >
        DEFINICIONES DE EVENTOS OCR
      </motion.h2>

      <div className="grid grid-cols-4 gap-[2vw] grid-rows-1">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl flex flex-col"
        >
          <h3 className="text-[1.3vw] font-bold text-[#4A7C59] mb-[1vh]">
            ocr.jobs.requested
          </h3>
          <p className="text-[0.9vw] text-gray-700 mb-[0.5vh]">
            Consumido por el servicio de OCR
          </p>
          <div className="bg-blue-50 p-[1vw] rounded-lg flex-1">
            <p className="text-[0.8vw] font-semibold text-blue-900">Payload:</p>
            <ul className="text-[0.75vw] text-gray-700 mt-[0.5vh] space-y-[0.3vh]">
              <li>• jobId, documentId, fileUrl</li>
              <li>• contentType, language</li>
              <li>• checksum, requestedAt</li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl flex flex-col"
        >
          <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
            ocr.jobs.completed
          </h3>
          <p className="text-[0.9vw] text-gray-700 mb-[0.5vh]">
            Publicado después de éxito
          </p>
          <div className="bg-green-50 p-[1vw] rounded-lg flex-1">
            <p className="text-[0.8vw] font-semibold text-green-900">
              Payload:
            </p>
            <ul className="text-[0.75vw] text-gray-700 mt-[0.5vh] space-y-[0.3vh]">
              <li>• jobId, documentId, resultUrl</li>
              <li>• averageConfidence, fullText</li>
              <li>• segments[], completedAt</li>
              <li>• X-Legacy-API-Token (optional)</li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl flex flex-col"
        >
          <h3 className="text-[1.3vw] font-bold text-[#4A7C59] mb-[1vh]">
            ocr.jobs.processing
          </h3>
          <p className="text-[0.9vw] text-gray-700 mb-[0.5vh]">
            Publicado por el servicio de OCR
          </p>
          <div className="bg-yellow-50 p-[1vw] rounded-lg flex-1">
            <p className="text-[0.8vw] font-semibold text-yellow-900">
              Payload:
            </p>
            <ul className="text-[0.75vw] text-gray-700 mt-[0.5vh] space-y-[0.3vh]">
              <li>• jobId, documentId</li>
              <li>• status: Processing</li>
              <li>• startedAt timestamp</li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/95 backdrop-blur-lg rounded-2xl p-[1.5vw] shadow-xl flex flex-col"
        >
          <h3 className="text-[1.3vw] font-bold text-[#2C5F2D] mb-[1vh]">
            ocr.jobs.failed
          </h3>
          <p className="text-[0.9vw] text-gray-700 mb-[0.5vh]">
            Publicado en caso de error
          </p>
          <div className="bg-red-50 p-[1vw] rounded-lg flex-1">
            <p className="text-[0.8vw] font-semibold text-red-900">Payload:</p>
            <ul className="text-[0.75vw] text-gray-700 mt-[0.5vh] space-y-[0.3vh]">
              <li>• jobId, documentId</li>
              <li>• error: (code, message)</li>
              <li>• failedAt timestamp</li>
            </ul>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-[2vh] bg-[#4A7C59] rounded-2xl p-[1vw] shadow-xl text-center"
      >
        <p className="text-[1vw] font-bold text-white">
          Intercambio: ocr.jobs | Tipo: Topic | Colas duraderas con
          acknowledgment
        </p>
      </motion.div>
    </div>
  </div>
);

export default OcrEventsExplanationSlide;
