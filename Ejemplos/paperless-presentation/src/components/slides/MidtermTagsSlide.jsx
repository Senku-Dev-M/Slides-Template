import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const MidtermTagsSlide = () => (
  <div className="relative w-full h-full flex items-center justify-center px-[2vw]">
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center z-10"
    >
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-[6vw] font-black text-[#2C5F2D] mb-[3vh] drop-shadow-lg"
      >
        MIDTERM TAGS
      </motion.h1>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="bg-white/90 backdrop-blur-sm px-[4vw] py-[3vh] rounded-2xl shadow-xl inline-block"
      >
        <div className="grid grid-cols-1 gap-[2vh] text-left">
          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-api-gateway/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              API Gateway
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>

          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-anti-corruption-layer/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              ACL
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>

          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-spa/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              SPA
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>

          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-ocr-microservice/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              OCR Microservice
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>

          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-search-microservice/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              Search Microservice
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>

          <motion.a
            href="https://gitlab.com/jala-university1/cohort-1/ES.CSSD-365.GA.T2.25.M2/SA/team-2/paperless-ngx-infrastructure/-/tags/midterm-demo"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-between gap-[4vw] bg-gradient-to-r from-green-50 to-emerald-50 px-[2vw] py-[1.5vh] rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <span className="text-[1.2vw] font-semibold text-gray-800">
              Infrastructure
            </span>
            <ExternalLink className="w-[1.5vw] h-[1.5vw] text-[#4A7C59]" />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  </div>
);

export default MidtermTagsSlide;
