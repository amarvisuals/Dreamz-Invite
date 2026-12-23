import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';

export const MemoriesGallerySection: React.FC = () => {
  const { memories } = feastEventData;
  const loopPhotos = [...memories.photos, ...memories.photos];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + memories.photos.length) % memories.photos.length));
  }, [memories.photos.length]);
  const next = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % memories.photos.length));
  }, [memories.photos.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, close, prev, next]);

  const active = lightboxIdx !== null ? memories.photos[lightboxIdx] : null;

  return (
    <section
      id="memories"
      aria-label="Dreamz Institute Memories Gallery"
      className="relative py-16 sm:py-22 bg-[#0E1129] text-[#FFF6EA] overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B34B]/45 bg-[#161B3D] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5D06F]">
          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{memories.eyebrow}</span>
        </span>
        <h2
          className="mt-3 font-display font-bold text-[#FFF6EA]"
          style={{ fontSize: 'var(--text-sec-title)', lineHeight: 1.12 }}
        >
          {memories.heading}
        </h2>
        <p className="mt-2 font-sans text-xs sm:text-sm text-[#F3DFC2]/80">
          {memories.note}
        </p>
      </div>

      {/* Continuous Horizontal Marquee */}
      <div className="mt-10 w-full overflow-hidden py-3">
        <div className="marquee-track flex gap-4 px-4">
          {loopPhotos.map((photo, idx) => {
            const logicalIdx = idx % memories.photos.length;
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(logicalIdx)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative shrink-0 w-[240px] sm:w-[300px] aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5B34B]/55 bg-[#161B3D] cursor-pointer text-left shadow-lg"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 md:group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E1129]/90 via-[#0E1129]/45 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5D06F]">
                    {photo.badge}
                  </span>
                  <span className="block font-serif italic text-base text-[#FFF6EA] truncate">
                    {photo.caption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-[#070918]/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden border border-[#E5B34B]/60 bg-[#161B3D] p-3"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-[#0E1129]/85 text-[#FFF6EA] flex items-center justify-center hover:bg-[#7A1027] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={active.src}
                alt={active.alt}
                className="w-full max-h-[75vh] object-contain rounded-2xl bg-[#0E1129]"
              />

              <div className="mt-3 px-3 pb-2 flex items-center justify-between gap-3">
                <p className="font-serif italic text-lg text-[#F5D06F]">{active.caption}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photo"
                    className="w-10 h-10 rounded-full border border-[#E5B34B]/50 flex items-center justify-center text-[#FFF6EA] hover:bg-[#7A1027] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photo"
                    className="w-10 h-10 rounded-full border border-[#E5B34B]/50 flex items-center justify-center text-[#FFF6EA] hover:bg-[#7A1027] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
