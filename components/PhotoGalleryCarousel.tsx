"use client";

import { useState } from "react";
import Image from "next/image";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/dr-andre-gusman-odontologia";
import { motion, AnimatePresence } from "framer-motion";

type MediaItem = {
  type: "image" | "video";
  url: string;
};

const GALLERY_ITEMS: MediaItem[] = [
  { type: "video", url: "/videos/video_1.mp4" },
  { type: "video", url: "/videos/video_2.mp4" },
  { type: "video", url: "/videos/video_3.mp4" },
  { type: "image", url: "/images/gallery/new/foto_1.jpg" },
  { type: "image", url: "/images/gallery/new/foto_2.jpg" },
  { type: "image", url: "/images/gallery/new/foto_3.jpg" },
  { type: "image", url: "/images/gallery/new/foto_4.jpg" },
  { type: "image", url: "/images/gallery/new/foto_5.jpg" },
  { type: "image", url: "/images/gallery/new/foto_6.jpg" },
  { type: "image", url: "/images/gallery/IMG_3080.JPG" },
  { type: "image", url: "/images/gallery/IMG_3081.JPG" },
  { type: "image", url: "/images/gallery/IMG_3082.JPG" },
  { type: "image", url: "/images/gallery/IMG_3083.JPG" },
];

export function PhotoGalleryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const currentItem = GALLERY_ITEMS[currentIndex];

  return (
    <section className="relative w-full overflow-hidden bg-paper py-20 dark:bg-ink">
      <div className="container-edit">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
          <div>
            <p className="eyebrow mb-2 text-champagne-deep dark:text-champagne">Galeria Premium</p>
            <h2 className="font-display text-3xl text-graphite dark:text-paper sm:text-4xl">Estrutura e Resultados.</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-graphite/10 text-graphite transition-all hover:border-champagne-deep hover:text-champagne-deep dark:border-paper/20 dark:text-paper dark:hover:border-champagne dark:hover:text-champagne"
              aria-label="Item anterior"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button 
              onClick={next}
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-graphite/10 text-graphite transition-all hover:border-champagne-deep hover:text-champagne-deep dark:border-paper/20 dark:text-paper dark:hover:border-champagne dark:hover:text-champagne"
              aria-label="Próximo item"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="relative aspect-[4/5] md:aspect-[16/9] w-full overflow-hidden rounded-sm bg-ink/5 dark:bg-paper/5 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full flex items-center justify-center"
            >
              {currentItem.type === "image" ? (
                <Image
                  src={currentItem.url}
                  alt={`Galeria item ${currentIndex + 1}`}
                  fill
                  className="object-contain"
                  unoptimized
                />
              ) : (
                <video
                  src={(basePath || "") + currentItem.url}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="mt-8 flex justify-center gap-2 flex-wrap">
          {GALLERY_ITEMS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${idx === currentIndex ? "w-8 bg-champagne-deep dark:bg-champagne" : "w-2 bg-graphite/10 dark:bg-paper/10"}`}
              aria-label={`Ir para item ${idx + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Detalhes decorativos */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-champagne/5 blur-[100px] pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-champagne/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
