import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const FloatingLeaf = ({ size, top, delay, duration, opacity, rotation }) => {
  return (
    <motion.div
      className="absolute"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top,
        left: 0,
        opacity,
      }}
      initial={{ x: "-150vw", rotate: rotation }}
      animate={{
        x: "150vw",
        rotate: rotation + 360,
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <Leaf className="w-full h-full text-[#0E9000]/40" />
    </motion.div>
  );
};

export default FloatingLeaf;
