import { motion } from "framer-motion";
import { Users } from "lucide-react";

const TitleSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-center z-10"
    >
      <motion.div
        animate={{
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="mb-[2vh] flex justify-center"
      >
        <img
          src="/logo.png"
          alt="Paperless-ngx Logo"
          className="w-[14vw] h-auto drop-shadow-2xl"
        />
      </motion.div>

      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-[5vw] font-black text-[#2C5F2D] mb-[1vh] drop-shadow-lg"
      >
        PAPERLESS-NGX MODERNO
      </motion.h1>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-[2vw] text-[#4A7C59] font-bold mb-[2vh]"
      >
        Migración del Paperless-ngx Heredado
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-[#4A7C59] text-[1.2vw] font-bold mb-[6vh]"
      >
        Desarrollo de Software 6
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="bg-white/90 backdrop-blur-sm px-[3vw] py-[2vh] rounded-2xl shadow-xl inline-block"
      >
        <div className="flex justify-center items-center gap-[1vw] mb-[2.5vh]">
          <Users className="w-[1.8vw] h-[1.8vw] text-[#4A7C59]" />
          <p className="text-[1.3vw] font-black text-[#2C5F2D]">
            Miembros del Equipo "PaperDevs"
          </p>
        </div>
        <div className="grid grid-cols-4 gap-x-[2vw] gap-y-[1vh]">
          <motion.div className="bg-gradient-to-r from-green-50 to-emerald-50 px-[1.5vw] py-[0.8vh] rounded-lg">
            <p className="text-[1vw] font-semibold text-gray-800">
              David Lezama
            </p>
          </motion.div>
          <motion.div className="bg-gradient-to-r from-green-50 to-emerald-50 px-[1.5vw] py-[0.8vh] rounded-lg">
            <p className="text-[1vw] font-semibold text-gray-800">
              Fernando Pinto
            </p>
          </motion.div>
          <motion.div className="bg-gradient-to-r from-green-50 to-emerald-50 px-[1.5vw] py-[0.8vh] rounded-lg">
            <p className="text-[1vw] font-semibold text-gray-800">
              Lance Yapuchura
            </p>
          </motion.div>
          <motion.div className="bg-gradient-to-r from-green-50 to-emerald-50 px-[1.5vw] py-[0.8vh] rounded-lg">
            <p className="text-[1vw] font-semibold text-gray-800">
              Rodrigo Machaca
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  </div>
);

export default TitleSlide;
