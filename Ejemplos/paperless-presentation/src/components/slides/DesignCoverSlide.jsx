import { motion } from "framer-motion";

const DesignCoverSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 1, type: "spring" }}
      className="text-center z-10"
    >
      <h1 className="text-[8vw] font-black text-[#2C5F2D] mb-[2vh]">DISEÑO</h1>
      <p className="text-[2vw] text-[#4A7C59] font-bold">
        Arquitectura y Diagramas
      </p>
    </motion.div>
  </div>
);

export default DesignCoverSlide;
