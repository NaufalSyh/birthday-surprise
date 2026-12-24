
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Envelope({ onOpen, isOpen }) {
  return (
    <motion.div
      className={`envelope-wrapper ${isOpen ? "opened" : ""}`}
      onClick={!isOpen ? onOpen : undefined}
      whileHover={!isOpen ? { scale: 1.04, rotate: -2 } : {}}
      whileTap={!isOpen ? { scale: 0.96 } : {}}
      role="button"
      tabIndex={0}
      aria-label="Buka amplop kejutan"
      onKeyDown={(event) => {
        if (!isOpen && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onOpen();
        }
      }}
    >
      <div className="envelope-back" />

      <motion.div
        className="envelope-letter"
        animate={{
          y: isOpen ? -125 : 0,
          opacity: isOpen ? 1 : 0.95,
        }}
        transition={{ duration: 0.8, delay: isOpen ? 0.25 : 0 }}
      >
        <div className="letter-heart">
          <Heart fill="currentColor" size={25} />
        </div>
        <span>FOR MY FAVORITE PERSON</span>
        <strong>To: Sayang ♡</strong>
      </motion.div>

      <div className="envelope-front">
        <div className="envelope-front-left" />
        <div className="envelope-front-right" />
        <div className="envelope-front-bottom" />
      </div>

      <motion.div
        className="envelope-flap"
        animate={{
          rotateX: isOpen ? 180 : 0,
        }}
        transition={{ duration: 0.65 }}
      />

      <motion.div
        className="envelope-seal"
        animate={{
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? 0.5 : 1,
        }}
      >
        <Heart fill="currentColor" size={27} />
      </motion.div>
    </motion.div>
  );
}
