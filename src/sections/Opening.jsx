
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import Envelope from "../components/Envelope.jsx";

export default function Opening({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="opening-page">
      {/* Dekorasi latar */}
      <div className="opening-decor decor-left">✿</div>
      <div className="opening-decor decor-right">♡</div>
      <div className="opening-decor decor-bottom">✧</div>

      <motion.div
        className="opening-sparkle sparkle-left"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        ✦
      </motion.div>

      <motion.div
        className="opening-sparkle sparkle-right"
        animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        ♡
      </motion.div>

      <section className="opening-content">
        <motion.div
          className="opening-label"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles size={15} />
          A LITTLE SURPRISE FOR YOU
          <Sparkles size={15} />
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              className="opening-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <h1>
                Hai, <span>Sayang!</span>
              </h1>

              <p>
                Aku punya sesuatu yang spesial
                untuk seseorang yang paling istimewa.
              </p>

              <div className="envelope-area">
                <Envelope
                  isOpen={false}
                  onOpen={() => setIsOpen(true)}
                />
              </div>

              <motion.div
                className="envelope-hint"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <span>👆</span>
                Sentuh amplopnya untuk membuka!
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              className="opening-letter-content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
            >
              <div className="opened-sticker">💌</div>

              <span className="letter-eyebrow">
                A LITTLE MESSAGE FROM MY HEART
              </span>

              <h1>
                Untuk <span>Sayangku</span> ♡
              </h1>

              <p>
                Mungkin ini hanya sebuah kejutan kecil,
                tetapi aku membuatnya dengan penuh cinta
                khusus untukmu.
              </p>

              <p>
                Terima kasih sudah hadir dan membuat
                hari-hariku terasa jauh lebih berwarna.
                Hari ini, aku ingin kamu tahu betapa
                berharganya dirimu bagiku.
              </p>

              <div className="letter-signature">
                With all my love,
                <strong>Your favorite person ♡</strong>
              </div>

              <motion.button
                className="next-page-button"
                onClick={onNext}
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Buka kejutan berikutnya
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="opening-footer">
          MADE WITH <Heart size={12} fill="currentColor" /> FOR YOU
        </div>
      </section>
    </main>
  );
}
