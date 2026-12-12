import { useCallback, useEffect, useRef, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
  FaPause,
  FaPlay,
  FaQuoteLeft,
  FaTimes,
} from "react-icons/fa";
import { galleryImages } from "../data/galleryImages";
import { useDialogFocus } from "../utils/useDialogFocus";

const BENTO_SPANS = [
  // First tile full width on mobile & 6x2 featured on desktop
  "col-span-2 lg:col-span-6 lg:row-span-2",
  "col-span-1 lg:col-span-3 lg:row-span-1",
  "col-span-1 lg:col-span-3 lg:row-span-1",
  "col-span-1 lg:col-span-3 lg:row-span-1",
  "col-span-1 lg:col-span-3 lg:row-span-1",
  "col-span-1 lg:col-span-4 lg:row-span-2",
  "col-span-1 lg:col-span-5 lg:row-span-1",
  "col-span-1 lg:col-span-3 lg:row-span-1",
  "col-span-1 lg:col-span-4 lg:row-span-1",
  "col-span-1 lg:col-span-4 lg:row-span-1",
  "col-span-1 lg:col-span-5 lg:row-span-2",
  // Last tile full width on mobile & 7x2 wide on desktop
  "col-span-2 lg:col-span-7 lg:row-span-2",
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [revealed, setRevealed] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const sectionRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const total = galleryImages.length;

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
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  useEffect(() => {
    if (!isAutoPlaying || (!lightboxOpen && isHovered) || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, lightboxOpen, total]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const dialogRef = useDialogFocus(lightboxOpen, closeLightbox, lastTriggerRef);

  const goPrev = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % total),
    [total]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleArrow = (e) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleArrow);
    return () => window.removeEventListener("keydown", handleArrow);
  }, [lightboxOpen, goNext, goPrev]);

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
      className="py-12 sm:py-16 px-4 sm:px-6 bg-cream text-ink border-y border-[#e8d9c5] scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header + Counter & Autoplay */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-brand-strong">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] bg-brand-strong rounded-full"
              />
              Foundation Gallery
            </span>
            <h2
              id="gallery-heading"
              className="mt-2.5 text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-ink"
            >
              Stories of Change
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4a3b2f] leading-relaxed">
              Every photograph holds a story of compassion, connection and
              positive change. Explore the moments that reflect our journey and
              commitment to the community.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <div
              aria-live="polite"
              className="inline-flex items-center min-h-[44px] gap-1.5 rounded-full bg-white border border-[#e5d4be] px-4 py-2 text-xs sm:text-sm font-semibold text-ink shadow-xs"
            >
              <span className="text-brand-strong">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-[#5c4b3e]">/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((v) => !v)}
              aria-pressed={isAutoPlaying}
              aria-label={
                isAutoPlaying
                  ? "Pause gallery autoplay"
                  : "Start gallery autoplay"
              }
              className="inline-flex items-center min-h-[44px] gap-2 rounded-full bg-brand-strong hover:bg-brand-strong-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-cream px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition cursor-pointer"
            >
              {isAutoPlaying ? (
                <>
                  <FaPause className="text-[10px]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <FaPlay className="text-[10px]" aria-hidden="true" />
                  <span>Autoplay</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Active Story Reflection Banner */}
        <div className="mb-8 rounded-2xl bg-white border border-[#e6d7c3] px-5 sm:px-7 py-4 sm:py-5 shadow-[0_6px_24px_rgba(31,24,18,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 text-left">
            <FaQuoteLeft
              aria-hidden="true"
              className="text-brand-strong text-lg shrink-0 mt-1"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-strong">
                {current.title}
              </p>
              <p className="mt-1 text-sm sm:text-base italic text-ink leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => openPhoto(activeIndex, e.currentTarget)}
            className="shrink-0 self-start sm:self-center inline-flex items-center min-h-[44px] gap-2 rounded-full border border-brand-strong/45 bg-cream hover:bg-brand-strong text-brand-strong hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong focus-visible:ring-offset-2 px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            <FaExpandAlt className="text-[11px]" aria-hidden="true" />
            <span>View Story</span>
          </button>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-2 lg:grid-cols-12 auto-rows-[175px] sm:auto-rows-[220px] lg:auto-rows-[210px] gap-3 sm:gap-4"
        >
          {galleryImages.map((item, idx) => {
            const isActive = idx === activeIndex;
            const spanClass =
              BENTO_SPANS[idx] || "col-span-1 lg:col-span-4 lg:row-span-1";

            return (
              <button
                key={item.src}
                type="button"
                onClick={(e) => openPhoto(idx, e.currentTarget)}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                aria-label={`Open ${item.title} (${idx + 1} of ${total}): ${item.caption}`}
                style={{
                  transitionDelay: revealed ? `${idx * 40}ms` : "0ms",
                }}
                className={`bento-reveal group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#efe4d4] text-left cursor-pointer transition-all duration-500 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${spanClass} ${
                  revealed
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                } ${
                  isActive
                    ? "ring-2 ring-brand-strong shadow-[0_14px_34px_rgba(169,84,26,0.24)]"
                    : "border border-[#e6d7c3] shadow-[0_6px_20px_rgba(31,24,18,0.08)] hover:shadow-[0_14px_32px_rgba(31,24,18,0.16)]"
                }`}
              >
                <img
                  src={item.src}
                  srcSet={`${item.src640} 640w, ${item.src} ${item.width}w`}
                  sizes={
                    idx === 0 || idx === 11
                      ? "(min-width: 1024px) 580px, 94vw"
                      : "(min-width: 1024px) 320px, 46vw"
                  }
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.posClass || "object-center"
                  }`}
                />

                {/* Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
                />

                {/* Top Corner Index & Expand Icon */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider backdrop-blur-sm transition-colors ${
                      isActive
                        ? "bg-brand-strong text-white"
                        : "bg-black/65 text-white group-hover:bg-brand-strong"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-sm text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-300">
                    <FaExpandAlt className="text-xs" aria-hidden="true" />
                  </span>
                </div>

                {/* Title & Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 pointer-events-none">
                  {idx === 0 && (
                    <span className="inline-block mb-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                      Featured Story
                    </span>
                  )}
                  <h3
                    className={`font-bold text-white leading-tight drop-shadow-sm ${
                      idx === 0 ? "text-base sm:text-xl" : "text-sm sm:text-base"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-white leading-snug drop-shadow-sm transition-all duration-300 ${
                      idx === 0
                        ? "text-xs sm:text-sm line-clamp-2"
                        : "text-xs line-clamp-2 sm:opacity-0 sm:max-h-0 sm:group-hover:opacity-100 sm:group-hover:max-h-14 sm:group-focus-visible:opacity-100 sm:group-focus-visible:max-h-14 overflow-hidden"
                    }`}
                  >
                    {item.caption}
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
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} (${activeIndex + 1} of ${total})`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            {/* Top Controls */}
            <div className="w-full flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-brand-strong px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((v) => !v)}
                  aria-pressed={isAutoPlaying}
                  className="inline-flex items-center min-h-[44px] gap-1.5 rounded-full bg-white/15 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light px-4 py-1.5 text-xs font-semibold text-white transition cursor-pointer"
                >
                  {isAutoPlaying ? (
                    <>
                      <FaPause className="text-[10px]" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <FaPlay className="text-[10px]" aria-hidden="true" />
                      <span>Autoplay</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage + Prev / Next */}
            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/75 hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light border border-white/35 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>

              <img
                key={current.src}
                src={current.src}
                srcSet={`${current.src640} 640w, ${current.src} ${current.width}w`}
                sizes="(min-width: 1024px) 1024px, 95vw"
                width={current.width}
                height={current.height}
                alt={current.alt}
                className="max-h-[68vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain bg-black/40"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/75 hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light border border-white/35 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>

            {/* Title, Caption & Inspirational Quote */}
            <div className="mt-4 text-center max-w-2xl px-2">
              <h3 className="text-lg sm:text-xl font-bold text-brand-light">
                {current.title}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-white">
                {current.caption}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm italic text-white">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
