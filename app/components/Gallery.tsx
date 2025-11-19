"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import ImageCard from "./ImageCard";
import ModalSlider from "./ModalSlider";
import Skeleton from "./Skeleton";
import { PicsumImageType } from "./types";
import { motion, AnimatePresence } from "framer-motion";

const PAGE_LIMIT = 12;

export default function Gallery() {
  const [images, setImages] = useState<PicsumImageType[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const loadingRef = useRef(false);

  // Fetch images
  const fetchImages = useCallback(async (pageToLoad = 1) => {
    try {
      setError(null);
      setLoading(true);
      loadingRef.current = true;

      const res = await fetch(
        `https://picsum.photos/v2/list?page=${pageToLoad}&limit=${PAGE_LIMIT}`
      );

      if (!res.ok) {
        throw new Error(`Failed to fetch (status ${res.status})`);
      }
      const data: PicsumImageType[] = await res.json();

      setImages((prev) => [...prev, ...data]);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setError(message);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  // Load first page
  useEffect(() => {
    fetchImages(1);
  }, [fetchImages]);

  // Load next pages
  useEffect(() => {
    if (page === 1) return;
    fetchImages(page);
  }, [page, fetchImages]);

  // Infinite scroll
  useEffect(() => {
    function onScroll() {
      if (loadingRef.current) return;

      const threshold = 300; // px from bottom

      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - threshold
      ) {
        setPage((p) => p + 1);
      }
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function showNext() {
    if (selectedIndex === null) return;
    setSelectedIndex((i) => (i! + 1) % images.length);
  }

  function showPrev() {
    if (selectedIndex === null) return;
    setSelectedIndex((i) => (i! - 1 + images.length) % images.length);
  }

  return (
    <section>
      {error && <div className="text-red-600 mb-4">Error: {error}</div>}

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ImageCard image={img} onClick={() => setSelectedIndex(idx)} />
            </motion.div>
          ))}

          {/* Skeleton placeholders */}
          {loading &&
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={`s-${i}`} />
            ))}
        </AnimatePresence>
      </div>

      {/* Modal Slider */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <ModalSlider
            images={images}
            initialIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
            onNext={showNext}
            onPrev={showPrev}
          />
        )}
      </AnimatePresence>

      {/* Fallback Load More button */}
      <div className="mt-6 flex justify-center">
        <button
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          onClick={() => setPage((p) => p + 1)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load more"}
        </button>
      </div>
    </section>
  );
}
