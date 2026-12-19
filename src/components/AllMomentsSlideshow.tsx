import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ZoomIn,
} from 'lucide-react';
import type { GalleryPhoto, Lang } from '../data/weddingData';

interface AllMomentsSlideshowProps {
  photos: GalleryPhoto[];
  lang: Lang;
  pausedByLightbox: boolean;
  onOpenLightbox: (index: number) => void;
}

const AUTOPLAY_MS = 4500;

const CATEGORY_LABELS: Record<GalleryPhoto['category'], { en: string; fr: string }> = {
  engagement: { en: 'Engagement', fr: 'Fiançailles' },
  traditional: { en: 'Traditional', fr: 'Traditionnel' },
  details: { en: 'Details', fr: 'Détails' },
  venue: { en: 'Venue', fr: 'Le Lieu' },
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 1.04,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.98,
  }),
};

export function AllMomentsSlideshow({
  photos,
  lang,
  pausedByLightbox,
  onOpenLightbox,
}: AllMomentsSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const total = photos.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;
  const activePhoto = photos[safeIndex];
  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const goTo = useCallback(
    (nextIdx: number, dir?: number) => {
      if (total === 0) return;
      const normalized = (nextIdx + total) % total;
      const resolvedDir = dir ?? (normalized >= safeIndex ? 1 : -1);
      setDirection(resolvedDir);
      setCurrentIndex(normalized);
    },
    [safeIndex, total]
  );

  const handleNext = useCallback(() => goTo(safeIndex + 1, 1), [goTo, safeIndex]);
  const handlePrev = useCallback(() => goTo(safeIndex - 1, -1), [goTo, safeIndex]);

  const shouldAutoAdvance = isPlaying && !isHovered && !pausedByLightbox && total > 1;

  // Autoplay timer
  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timer = window.setTimeout(() => {
      handleNext();
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [shouldAutoAdvance, safeIndex, handleNext]);

  // Keep active thumbnail gently scrolled into view inside the strip only (never scrolling the page)
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[safeIndex];
    if (!strip || !thumb) return;
    const targetLeft =
      thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [safeIndex]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 400) {
      handlePrev();
    }
  };

  if (!activePhoto) return null;

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Carousel Stage with Flanking Preview Cards on Desktop */}
      <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-5 lg:gap-7">
        {/* Left Peek Card (Desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="group relative hidden h-[360px] w-48 shrink-0 -rotate-2 cursor-pointer overflow-hidden rounded-[1.75rem] border-2 border-[#E6D2B8] bg-white p-1.5 opacity-65 shadow-lg transition duration-500 hover:scale-[1.03] hover:rotate-0 hover:opacity-95 lg:block xl:h-[420px] xl:w-56"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] bg-[#F3E7D7]">
              <img
                src={photos[prevIndex].src}
                alt={photos[prevIndex].alt}
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#043D2D]/25 transition group-hover:bg-[#043D2D]/10" />
            </div>
          </button>
        )}

        {/* Center Featured Slide Card */}
        <div className="relative w-full max-w-xl flex-1 overflow-hidden rounded-[2rem] border-2 border-[#C8A152]/65 bg-white p-2.5 shadow-2xl shadow-[#043D2D]/15 sm:max-w-[540px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#043D2D] sm:aspect-[4/4.6]">
            {/* Ambient blurred backdrop so landscape photos (venue, rings) look seamless */}
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={`bg-${activePhoto.id}`}
                src={activePhoto.src}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.45 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
              />
            </AnimatePresence>

            {/* Sliding Active Photo */}
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.div
                key={activePhoto.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 280, damping: 32 },
                  opacity: { duration: 0.45 },
                  scale: { duration: 0.6 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                <motion.img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={{ scale: 1.01 }}
                  animate={shouldAutoAdvance ? { scale: 1.06 } : { scale: 1 }}
                  transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  onClick={() => onOpenLightbox(safeIndex)}
                  draggable={false}
                  className={`h-full w-full select-none ${
                    activePhoto.aspect === 'wide' || activePhoto.aspect === 'square'
                      ? 'object-contain'
                      : 'object-cover object-top'
                  }`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Top & Bottom Soft Vignettes for Readability */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#043D2D]/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#043D2D]/90 via-[#043D2D]/40 to-transparent" />

            {/* Top Overlay Controls */}
            <div className="absolute top-3.5 right-3.5 left-3.5 z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#E2C278]/50 bg-[#043D2D]/75 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FAF5EE] uppercase backdrop-blur-md">
                  {CATEGORY_LABELS[activePhoto.category][lang]}
                </span>
                <span className="rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-bold tabular-nums tracking-widest text-[#F4B8C1] backdrop-blur-md">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {total > 1 && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                    title={
                      isPlaying
                        ? lang === 'en'
                          ? 'Pause'
                          : 'Pause'
                        : lang === 'en'
                        ? 'Play'
                        : 'Lecture'
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#043D2D]/75 text-[#FAF5EE] backdrop-blur-md transition hover:border-[#F4B8C1] hover:bg-[#065F46]"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5 text-[#F4B8C1]" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[1px] text-[#E2C278]" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(safeIndex)}
                  aria-label="Open fullscreen"
                  title={lang === 'en' ? 'View Fullscreen' : 'Plein Écran'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#043D2D]/75 text-[#FAF5EE] backdrop-blur-md transition hover:border-[#E2C278] hover:bg-[#065F46]"
                >
                  <ZoomIn className="h-4 w-4 text-[#E2C278]" />
                </button>
              </div>
            </div>

            {/* Left / Right Arrow Buttons */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#043D2D]/65 text-[#FAF5EE] shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-[#F4B8C1] hover:bg-[#065F46]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#043D2D]/65 text-[#FAF5EE] shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-[#F4B8C1] hover:bg-[#065F46]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Bottom Caption Overlay */}
            <div className="pointer-events-none absolute right-5 bottom-5 left-5 z-10">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`cap-${activePhoto.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="font-serif text-xl font-semibold leading-snug text-[#FAF5EE] drop-shadow-sm sm:text-2xl"
                >
                  {activePhoto.caption[lang]}
                </motion.p>
              </AnimatePresence>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-[#E6D2B8]/90">
                {total > 1
                  ? lang === 'en'
                    ? 'Swipe or click arrows • Tap photo to view fullscreen'
                    : 'Glissez ou utilisez les flèches • Touchez pour agrandir'
                  : lang === 'en'
                  ? 'Tap photo to view fullscreen'
                  : 'Touchez pour agrandir'}
              </p>
            </div>

            {/* Autoplay Progress Bar */}
            {total > 1 && (
              <div className="absolute right-0 bottom-0 left-0 z-10 h-1 bg-white/20">
                {shouldAutoAdvance ? (
                  <motion.div
                    key={`prog-${safeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full bg-gradient-to-r from-[#F4B8C1] via-[#E2C278] to-[#0D7A5F]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#E2C278]/40" />
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Peek Card (Desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="group relative hidden h-[360px] w-48 shrink-0 rotate-2 cursor-pointer overflow-hidden rounded-[1.75rem] border-2 border-[#E6D2B8] bg-white p-1.5 opacity-65 shadow-lg transition duration-500 hover:scale-[1.03] hover:rotate-0 hover:opacity-95 lg:block xl:h-[420px] xl:w-56"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] bg-[#F3E7D7]">
              <img
                src={photos[nextIndex].src}
                alt={photos[nextIndex].alt}
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#043D2D]/25 transition group-hover:bg-[#043D2D]/10" />
            </div>
          </button>
        )}
      </div>

      {/* Scrollable Thumbnail Filmstrip */}
      {total > 1 && (
        <div className="mx-auto mt-7 max-w-4xl px-2">
          <div
            ref={stripRef}
            className="flex items-center gap-2.5 overflow-x-auto pb-2 [scrollbar-width:thin]"
          >
            {photos.map((photo, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={photo.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View slide ${idx + 1}: ${photo.caption[lang]}`}
                  className={`relative h-16 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition duration-300 sm:h-20 sm:w-16 ${
                    isActive
                      ? 'scale-105 border-[#065F46] ring-2 ring-[#C8A152]/70 shadow-md'
                      : 'border-transparent opacity-55 hover:opacity-95'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>

          {/* Status Indicator */}
          <div className="mt-2 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#4D5E55] uppercase">
            <span
              className={`h-2 w-2 rounded-full ${
                shouldAutoAdvance ? 'animate-pulse bg-[#065F46]' : 'bg-[#C9B193]'
              }`}
            />
            <span>
              {shouldAutoAdvance
                ? lang === 'en'
                  ? 'Slideshow Playing'
                  : 'Diaporama en Cours'
                : pausedByLightbox || isHovered
                ? lang === 'en'
                  ? 'Paused'
                  : 'En Pause'
                : lang === 'en'
                ? 'Slideshow Paused'
                : 'Diaporama en Pause'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

