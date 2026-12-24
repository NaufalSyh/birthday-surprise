
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

import photo1 from "../image/mygirl (8).jpg";
import photo2 from "../image/mygirl (2).jpeg";
import photo3 from "../image/mygirl (5).jpeg";
import photo4 from "../image/mygirl (6).jpeg";
import photo5 from "../image/mygirl (1).jpeg";
import photo6 from "../image/mygirl (7).jpeg";

// ==================================
// DAFTAR FOTO KENANGAN
// ==================================

const photos = [
  {
    id: 1,
    src: photo1,
    caption: "Si paling cantik di dunia",
    sticker: "🎀",
  },
  {
    id: 2,
    src: photo2,
    caption: "Senyum favoritku",
    sticker: "🌷",
  },
  {
    id: 3,
    src: photo3,
    caption: "My favorite girl!",
    sticker: "🧸",
  },
  {
    id: 4,
    src: photo4,
    caption: "Forever my sunshine",
    sticker: "✨",
  },
  {
    id: 5,
    src: photo5,
    caption: "Pose Paling Sweet",
    sticker: "🥺",
  },
  {
    id: 6,
    src: photo6,
    caption: "Pose Paling Cute",
    sticker: "🦖",
  },
];

export default function BirthdayPage({ onBack }) {
  const [active, setActive] = useState(0);
  const [liked, setLiked] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [hearts, setHearts] = useState([]);

  const currentPhoto = photos[active];

  const nextPhoto = () => {
    setActive((prev) => (prev + 1) % photos.length);
    setLiked(false);
  };

  const prevPhoto = () => {
    setActive((prev) => (prev - 1 + photos.length) % photos.length);
    setLiked(false);
  };

  const selectPhoto = (index) => {
    setActive(index);
    setLiked(false);
  };

  const createHearts = () => {
    const newHearts = Array.from({ length: 10 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      x: Math.random() * 160 - 80,
      delay: Math.random() * 0.25,
    }));

    setHearts(newHearts);
    setLiked(true);

    window.setTimeout(() => {
      setHearts([]);
    }, 1500);
  };

  return (
    <main className="birthday-page">
      {/* Dekorasi */}
      <div className="birthday-decor birthday-decor-one">🎀</div>
      <div className="birthday-decor birthday-decor-two">✿</div>
      <div className="birthday-decor birthday-decor-three">♡</div>
      <div className="birthday-decor birthday-decor-four">✧</div>

      <section className="birthday-content">

        {/* Tombol kembali */}
        <motion.button
          className="back-page-button"
          onClick={onBack}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={17} />
          Kembali ke amplop
        </motion.button>

        {/* UCAPAN ULANG TAHUN */}
        <motion.header
          className="birthday-heading"
          initial={{ opacity: 0, y: -35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="birthday-label">
            <Sparkles size={15} />
            TODAY IS ALL ABOUT YOU
            <Sparkles size={15} />
          </div>

          <div className="birthday-cake">🎂</div>

          <h1>
            Happy Birthday,
            <br />
            <span>Sayang!</span>
          </h1>

          <p>
            Selamat bertambah usia untuk seseorang
            yang selalu punya tempat spesial di hatiku.
          </p>

          <div className="birthday-mini-stickers">
            <span>🎈</span>
            <span>💗</span>
            <span>🧸</span>
            <span>🌷</span>
            <span>🎁</span>
          </div>
        </motion.header>

        {/* GALERI FOTO */}
        <motion.section
          className="memory-section"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="memory-title">
            <div>
              <span className="memory-small-title">
                MY LITTLE GALLERY
              </span>
              <h2>Look at my favorite girl! 🧸</h2>
            </div>

            <span className="photo-count">
              {active + 1} / {photos.length}
            </span>
          </div>

          <div className="gallery-layout">
            <motion.button
              className="gallery-arrow"
              onClick={prevPhoto}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft />
            </motion.button>

            <div className="polaroid-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.id}
                  className="polaroid"
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                    rotate: -12,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: active % 2 === 0 ? -3 : 3,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    rotate: 12,
                    y: -20,
                  }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ scale: 1.03, rotate: 0 }}
                >
                  <div className="photo-image-wrapper">
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.caption}
                      className="gallery-photo"
                    />

                    <span className="photo-sticker">
                      {currentPhoto.sticker}
                    </span>
                  </div>

                  <div className="polaroid-caption">
                    {currentPhoto.caption}
                  </div>

                  <div className="photo-date">
                    A LITTLE PIECE OF MY HEART ♡
                  </div>

                  <motion.button
                    className={`photo-like ${liked ? "is-liked" : ""}`}
                    onClick={createHearts}
                    whileTap={{ scale: 0.8 }}
                    aria-label="Sukai foto"
                  >
                    <Heart
                      size={20}
                      fill={liked ? "currentColor" : "none"}
                    />
                  </motion.button>

                  <AnimatePresence>
                    {hearts.map((heart) => (
                      <motion.span
                        key={heart.id}
                        className="flying-heart"
                        initial={{
                          opacity: 1,
                          x: 0,
                          y: 0,
                          scale: 0.5,
                        }}
                        animate={{
                          opacity: 0,
                          x: heart.x,
                          y: -120,
                          scale: 1.5,
                        }}
                        transition={{
                          duration: 1.1,
                          delay: heart.delay,
                        }}
                      >
                        ♥
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.button
              className="gallery-arrow"
              onClick={nextPhoto}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Foto berikutnya"
            >
              <ChevronRight />
            </motion.button>
          </div>

          {/* Indikator foto */}
          <div className="gallery-dots">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                className={`gallery-dot ${
                  active === index ? "active" : ""
                }`}
                onClick={() => selectPhoto(index)}
                aria-label={`Pilih foto ${index + 1}`}
              />
            ))}
          </div>

          {/* Thumbnail */}
          <div className="thumbnail-list">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id}
                className={`thumbnail ${
                  active === index ? "selected" : ""
                }`}
                onClick={() => selectPhoto(index)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <img
                  src={photo.src}
                  alt={`Kenangan ${index + 1}`}
                />
              </motion.button>
            ))}
          </div>

          {/* Semua foto */}
          <button
            className="show-gallery-button"
            onClick={() => setShowAllPhotos(!showAllPhotos)}
          >
            {showAllPhotos
              ? "Sembunyikan semua foto ♡"
              : "Lihat semua kenangan ♡"}
          </button>

          <AnimatePresence>
            {showAllPhotos && (
              <motion.div
                className="all-photos-grid"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                {photos.map((photo, index) => (
                  <motion.button
                    key={photo.id}
                    className="all-photo-item"
                    onClick={() => {
                      selectPhoto(index);
                      setShowAllPhotos(false);
                    }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                  >
                    <img src={photo.src} alt={photo.caption} />
                    <span>♡</span>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="gallery-hint">
            <Sparkles size={14} />
            Little moments, endless memories
            <Sparkles size={14} />
          </div>
        </motion.section>

        {/* PESAN ULANG TAHUN */}
        <motion.section
          className="cute-message-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="message-sticker">💌</span>

          <p>
            "Dari sekian banyak hal indah di dunia,
            salah satu favoritku adalah bisa mengenalmu
            dan menjadi bagian dari ceritamu."
          </p>

          <button
            className="secret-button"
            onClick={() => setShowMessage(!showMessage)}
          >
            {showMessage
              ? "Tutup pesan rahasia ♡"
              : "Ada pesan rahasia untukmu!"}
            <Sparkles size={16} />
          </button>

          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="secret-message"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                Semoga setiap langkahmu selalu
                dipenuhi kebahagiaan, kesehatan,
                dan hal-hal baik yang kamu impikan.

                <br /><br />

                Jangan pernah berhenti tersenyum,
                karena senyummu adalah salah satu
                hal favoritku.

                <br /><br />

                I love you, Sayang! 💗
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        <div className="birthday-footer">
          MADE WITH LOTS OF LOVE
          <Heart size={13} fill="currentColor" />
          JUST FOR YOU
        </div>

      </section>
    </main>
  );
}
