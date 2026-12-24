
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Countdown from "./sections/Countdown.jsx";
import Opening from "./sections/Opening.jsx";
import BirthdayPage from "./sections/BirthdayPage.jsx";

// Target: 25 Desember 2026 pukul 00.00 WIB (UTC+7)
const BIRTHDAY_TARGET_TIME = new Date("2026-12-25T00:00:00+07:00").getTime();

export default function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    Date.now() < BIRTHDAY_TARGET_TIME ? 0 : 1
  );
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;

    const events = ["pointerdown", "touchstart", "click", "keydown"];

    const removeListeners = () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, tryPlay);
      });
    };

    const tryPlay = () => {
      audio
        .play()
        .then(removeListeners)
        .catch(() => {
          // Browser masih memblokir autoplay sebelum ada interaksi pertama
        });
    };

    tryPlay();
    events.forEach((eventName) => {
      window.addEventListener(eventName, tryPlay, { passive: true });
    });

    return removeListeners;
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src="/backsound.wav"
        autoPlay
        loop
        preload="auto"
        playsInline
      />

      <AnimatePresence mode="wait">
        {currentPage === 0 ? (
          <Countdown
            key="countdown"
            targetTime={BIRTHDAY_TARGET_TIME}
            onComplete={() => setCurrentPage(1)}
          />
        ) : currentPage === 1 ? (
          <Opening
            key="opening"
            onNext={() => setCurrentPage(2)}
          />
        ) : (
          <BirthdayPage
            key="birthday"
            onBack={() => setCurrentPage(1)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
