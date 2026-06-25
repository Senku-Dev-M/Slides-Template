import { motion } from "framer-motion";
import { Sparkles, Play } from "lucide-react";

const DemoCoverSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center z-10"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, type: "spring", bounce: 0.5 }}
        className="relative mb-[4vh]"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-gradient-to-r from-[#2C5F2D] via-[#4A7C59] to-[#2C5F2D] blur-3xl opacity-50"
        />

        <motion.h1
          className="relative text-[12vw] font-black text-center"
          style={{
            background:
              "linear-gradient(135deg, #2C5F2D 0%, #4A7C59 50%, #0E9000 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 40px rgba(46, 125, 50, 0.5)",
          }}
        >
          <motion.span
            animate={{
              textShadow: [
                "0 0 10px rgba(46, 125, 50, 0.5)",
                "0 0 20px rgba(74, 124, 89, 0.7)",
                "0 0 10px rgba(14, 144, 0, 0.5)",
                "0 0 20px rgba(46, 125, 50, 0.7)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            DEMO
          </motion.span>
        </motion.h1>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col items-center gap-[3vh]"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-[2vw] font-bold text-[#2C5F2D] text-center"
        >
          Demostración de la Aplicación en Vivo
        </motion.p>

        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-[#2C5F2D] to-[#4A7C59] rounded-2xl px-[3vw] py-[2vh] shadow-2xl flex items-center gap-[1vw]"
        >
          <Play className="w-[2vw] h-[2vw] text-white" />
          <p className="text-[1.3vw] font-bold text-white">
            Experimenta el Paperless-ngx Moderno
          </p>
        </motion.div> */}
      </motion.div>

      <motion.div
        className="absolute top-[10vh] left-[10vw]"
        animate={{
          rotate: 360,
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Sparkles className="w-[2vw] h-[2vw] text-[#4A7C59]" />
      </motion.div>

      <motion.div
        className="absolute top-[15vh] right-[15vw]"
        animate={{
          rotate: -360,
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Sparkles className="w-[2.5vw] h-[2.5vw] text-[#0E9000]" />
      </motion.div>

      <motion.div
        className="absolute bottom-[15vh] left-[20vw]"
        animate={{
          rotate: 360,
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Sparkles className="w-[2vw] h-[2vw] text-[#2C5F2D]" />
      </motion.div>

      <motion.div
        className="absolute bottom-[20vh] right-[12vw]"
        animate={{
          rotate: -360,
          scale: [1, 1.6, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Sparkles className="w-[2.2vw] h-[2.2vw] text-[#4A7C59]" />
      </motion.div>
    </motion.div>
  </div>
);

export default DemoCoverSlide;
