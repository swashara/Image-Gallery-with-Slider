"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PicsumImageType } from "./types";
import { motion } from "framer-motion";

interface ModalSliderProps {
  images: PicsumImageType[];
  initialIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ModalSlider({
  images,
  initialIndex,
  onClose,
  onNext,
  onPrev,
}: ModalSliderProps) {
  const [index, setIndex] = useState(initialIndex);

  // Sync internal index when opening modal
  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const next = () => {
    setIndex((i) => (i + 1) % images.length);
    onNext();
  };

  const prev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
    onPrev();
  };

  if (!images[index]) return null;

  const largeSrc = `https://picsum.photos/id/${images[index].id}/1400/900`;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-2xl"
        aria-label="Close"
      >
        ✕
      </button>

      {/* Left Arrow */}
      <button
        onClick={prev}
        className="absolute left-6 text-white text-4xl"
        aria-label="Previous"
      >
        ❮
      </button>

      {/* Center Image */}
      <motion.div
        key={images[index].id}
        className="max-w-[90%] max-h-[85%] w-full"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative w-full h-[70vh] rounded">
          <Image
            src={largeSrc}
            alt={images[index].author}
            fill
            style={{ objectFit: "contain" }}
          />
        </div>

        <div className="mt-4 text-center text-white">
          <h2 className="text-lg font-medium">{images[index].author}</h2>
          <p className="text-sm opacity-80">
            {images[index].width} × {images[index].height}
          </p>
        </div>

        {/* Prev / Next Buttons */}
        <div className="mt-4 flex justify-center gap-4">
          <button
            onClick={prev}
            className="px-3 py-1 bg-white/10 rounded hover:bg-white/20"
          >
            Previous
          </button>

          <button
            onClick={next}
            className="px-3 py-1 bg-white/10 rounded hover:bg-white/20"
          >
            Next
          </button>
        </div>
      </motion.div>

      {/* Right Arrow */}
      <button
        onClick={next}
        className="absolute right-6 text-white text-4xl"
        aria-label="Next"
      >
        ❯
      </button>
    </motion.div>
  );
}
