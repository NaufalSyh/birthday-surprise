import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, Lock, Sparkles } from "lucide-react";

function getTimeLeft(targetTime) {
  const diff = Math.max(0, targetTime - Date.now());
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { diff, days, hours, minutes, seconds };
}

function pad(value) {
  return String(value).padStart(2, "0");
}

export default function Countdown({ targetTime, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetTime));
  const isUnlocked = timeLeft.diff <= 0;

  useEffect(() => {
    if (isUnlocked) return undefined;

    const timer = window.setInterval(() => {
      const next = getTimeLeft(targetTime);
      setTimeLeft(next);
      if (next.diff <= 0) {
        window.clearInterval(timer);
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [targetTime, isUnlocked]);

  const units = [
    ...(timeLeft.days > 0 ? [{ label: "Hari", value: pad(timeLeft.days) }] : []),
    { label: "Jam", value: pad(timeLeft.hours) },
    { label: "Menit", value: pad(timeLeft.minutes) },
    { label: "Detik", value: pad(timeLeft.seconds) },
  ];

  return (
    <main className="countdown-page">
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

      <section className="countdown-content">
        <motion.div
          className="opening-label"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles size={15} />
          {isUnlocked ? "IT'S FINALLY TIME!" : "COUNTING DOWN TO 25 DES"}
          <Sparkles size={15} />
        </motion.div>

        <motion.div
          className="countdown-card"
          initial={{ opacity: 0, y: 25, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {!isUnlocked ? (
              <motion.div
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="countdown-sticker">🌙</div>

                <h1>
                  Tunggu <span>sebentar</span> ya!
                </h1>

                <p className="countdown-subtitle">
                  Menuju pergantian hari ulang tahunmu tepat pukul{" "}
                  <strong>00.00 WIB</strong>, 25 Desember.
                </p>

                <div
                  className="countdown-timer"
                  role="timer"
                  aria-live="off"
                  aria-label="Hitung mundur menuju 25 Desember pukul 00.00 WIB"
                >
                  {units.map((unit, index) => (
                    <div className="countdown-segment" key={unit.label}>
                      <div className="countdown-box">
                        <span className="countdown-value">{unit.value}</span>
                        <span className="countdown-unit">{unit.label}</span>
                      </div>
                      {index < units.length - 1 && (
                        <span className="countdown-colon" aria-hidden="true">
                          :
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="countdown-locked-pill">
                  <Lock size={14} />
                  Bisa dibuka otomatis saat 00.00 WIB
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="countdown-sticker unlocked"
                  animate={{ rotate: [-6, 6, -6], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎉
                </motion.div>

                <h1>
                  Waktunya <span>tiba</span>! ♡
                </h1>

                <p className="countdown-subtitle">
                  Sudah pukul <strong>00.00 WIB</strong> — selamat datang di hari
                  spesialmu, Sayang!
                </p>

                <motion.button
                  className="next-page-button"
                  onClick={onComplete}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Buka kejutanmu
                  <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="opening-footer">
          MADE WITH <Heart size={12} fill="currentColor" /> FOR YOU
        </div>
      </section>
    </main>
  );
}
