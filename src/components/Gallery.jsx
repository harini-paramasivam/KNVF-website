import { useCallback, useEffect, useRef, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
  FaTimes,
} from "react-icons/fa";
import { galleryImages } from "../data/galleryImages";

const BENTO_SPANS = [
  // Row 1-2: 1 large featured (6x2) + 4 medium/small tiles (each 3x1)
  "sm:col-span-2 lg:col-span-6 lg:row-span-2",
  "sm:col-span-1 lg:col-span-3 lg:row-span-1",
  "sm:col-span-1 lg:col-span-3 lg:row-span-1",
  "sm:col-span-1 lg:col-span-3 lg:row-span-1",
  "sm:col-span-1 lg:col-span-3 lg:row-span-1",
  // Row 3-4: 1 tall left tile (5x2) + 1 wide top-right (7x1) + 2 balanced bottom-right tiles (4x1 + 3x1)
  "sm:col-span-1 lg:col-span-5 lg:row-span-2",
  "sm:col-span-1 lg:col-span-7 lg:row-span-1",
  "sm:col-span-1 lg:col-span-4 lg:row-span-1",
  "sm:col-span-1 lg:col-span-3 lg:row-span-1",
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [revealed, setRevealed] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const sectionRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  const total = galleryImages.length;

  // Scroll-reveal observer for subtle staggered card entrance
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || revealed || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const goPrev = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % total),
    [total]
  );

  // Lightbox keyboard navigation & focus management
  useEffect(() => {
    if (!lightboxOpen) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxOpen, closeLightbox, goNext, goPrev]);

  const openPhoto = (idx, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  const current = galleryImages[activeIndex];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-24 px-5 bg-[#faf5ee] text-[#1f1812] border-y border-[#e8d9c5]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#c96227]">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] bg-[#d98242] rounded-full"
            />
            Foundation Gallery
          </span>
          <h2
            id="gallery-heading"
            className="mt-2.5 text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-[#1f1812]"
          >
            Stories of Change
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5c4b3e] leading-relaxed">
            Moments of Annadhanam, meditation, spiritual discourses, and
            community service captured across our gatherings.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[230px] sm:auto-rows-[220px] lg:auto-rows-[205px] gap-4">
          {galleryImages.map((item, idx) => {
            const spanClass =
              BENTO_SPANS[idx] || "sm:col-span-1 lg:col-span-4 lg:row-span-1";

            return (
              <button
                key={item.src}
                type="button"
                onClick={(e) => openPhoto(idx, e.currentTarget)}
                aria-label={`Open image: ${item.alt}`}
                style={{
                  transitionDelay: revealed ? `${idx * 45}ms` : "0ms",
                }}
                className={`bento-reveal group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#efe4d4] text-left cursor-pointer transition-all duration-500 ease-out border border-[#e6d7c3] shadow-[0_6px_20px_rgba(31,24,18,0.08)] hover:shadow-[0_14px_32px_rgba(31,24,18,0.14)] hover:ring-2 hover:ring-[#d98242] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d98242] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf5ee] ${spanClass} ${
                  revealed
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.posClass || "object-center"
                  }`}
                />

                {/* Subtle Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300"
                />

                {/* Top-Right Expand Icon */}
                <div className="absolute top-3 right-3 pointer-events-none">
                  <span className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-300">
                    <FaExpandAlt className="text-xs" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 pointer-events-none">
                  {idx === 0 && (
                    <span className="inline-block mb-1.5 rounded-full bg-[#f0a64d] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1f1812]">
                      Featured Story
                    </span>
                  )}
                  <p
                    className={`text-white font-medium leading-snug drop-shadow-sm line-clamp-3 ${
                      idx === 0 ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    }`}
                  >
                    {item.alt}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            {/* Top Bar inside Lightbox */}
            <div className="w-full flex items-center justify-end mb-3">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#d98242] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0a64d] text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Image Stage + Prev / Next */}
            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#d98242] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0a64d] border border-white/30 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaChevronLeft />
              </button>

              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[76vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain bg-black/40"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#d98242] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0a64d] border border-white/30 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaChevronRight />
              </button>
            </div>

            <p className="mt-4 text-center text-sm sm:text-base text-white/90 max-w-2xl">
              {current.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
