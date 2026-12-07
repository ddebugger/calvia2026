import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto, type Lang } from '../data/weddingData';

interface GallerySectionProps {
  lang: Lang;
}

type CategoryFilter = 'all' | GalleryPhoto['category'];

const CATEGORIES: { id: CategoryFilter; label: { en: string; fr: string } }[] = [
  { id: 'all', label: { en: 'All Moments', fr: 'Tous les Moments' } },
  { id: 'engagement', label: { en: 'Engagement', fr: 'Fiançailles' } },
  { id: 'traditional', label: { en: 'Traditional', fr: 'Traditionnel' } },
  { id: 'details', label: { en: 'Details', fr: 'Détails' } },
  { id: 'venue', label: { en: 'Venue', fr: 'Le Lieu' } },
];

export function GallerySection({ lang }: GallerySectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section id="gallery" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6D2B8] bg-[#F3E7D7] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
            <Camera className="h-3.5 w-3.5 text-[#C8A152]" />
            {lang === 'en' ? 'Captured Moments' : 'Instants Capturés'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'The #CalVia2026 Gallery' : 'La Galerie #CalVia2026'}
          </h2>
          <p className="mt-3 text-sm text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'A glimpse into the joy, style, and love leading up to 19 December 2026. Click any photo to view full screen.'
              : 'Un aperçu de la joie, du style et de l’amour en route vers le 19 décembre 2026.'}
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const isSelected = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  setActiveIndex(null);
                }}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold tracking-widest uppercase transition ${
                  isSelected
                    ? 'bg-[#065F46] text-[#FAF5EE] shadow-md shadow-[#065F46]/25'
                    : 'border border-[#E6D2B8] bg-white text-[#4D5E55] hover:border-[#065F46] hover:text-[#065F46]'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo, idx) => (
              <motion.button
                layout
                key={photo.id}
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45 }}
                onClick={() => setActiveIndex(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-[1.75rem] border-2 border-[#E6D2B8] bg-white p-2 text-left shadow-md transition hover:-translate-y-1 hover:border-[#F4B8C1] hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#F3E7D7]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#043D2D]/80 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF5EE]/90 text-[#065F46] opacity-0 shadow-md transition duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </div>
                  <div className="absolute right-4 bottom-3 left-4 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-serif text-lg font-semibold text-[#FAF5EE]">
                      {photo.caption[lang]}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#043D2D]/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close"
              className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    );
                  }}
                  aria-label="Previous"
                  className="absolute left-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 sm:left-8"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % visiblePhotos.length);
                  }}
                  aria-label="Next"
                  className="absolute right-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 sm:right-8"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-4xl overflow-hidden rounded-3xl border border-[#E2C278]/40 bg-[#043D2D] shadow-2xl"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[74vh] w-full object-contain bg-black/30"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-4 text-[#FAF5EE]">
                <p className="font-serif text-xl font-medium">
                  {activePhoto.caption[lang]}
                </p>
                <span className="text-xs font-semibold tracking-widest text-[#F4B8C1]">
                  {activeIndex + 1} / {visiblePhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

