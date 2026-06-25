import { motion } from "framer-motion";

const QACoverSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center z-10"
    >
      <h1 className="text-[10vw] font-black text-[#2C5F2D] mb-[3vh]">Q & A</h1>
      <p className="text-[2vw] text-[#4A7C59] font-bold mb-[4vh]">
        Preguntas y Respuestas
      </p>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="bg-white/90 backdrop-blur-sm px-[3vw] py-[2vh] rounded-2xl shadow-xl inline-block"
      >
        <p className="text-[1.3vw] text-gray-700">¡Gracias por su atención!</p>
      </motion.div>
    </motion.div>
  </div>
);

export default QACoverSlide;
