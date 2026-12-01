import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY } from '../photos';

const GOLD = '#B98A2F';
const GOLD_DEEP = '#8C6420';

/**
 * Compact gallery: a single swipeable row of photos (one strip high),
 * tap any photo to open it full-screen.
 */
export const Gallery: React.FC = () => {
  const stripRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const step = useCallback((dir: 1 | -1) => {
    setOpen((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
  }, []);

  // Keyboard + body scroll lock while the viewer is open
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  // Swipe in the viewer
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const arrow = 'hidden sm:grid absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 place-items-center rounded-full bg-white/85 shadow-md hover:bg-white transition-colors';

  return (
    <section aria-label="Gallery" className="w-full bg-[#fbf6ec] py-10 sm:py-14">
      <div className="text-center mb-5 sm:mb-7 px-4">
        <h2 className="leading-none" style={{ fontFamily: "'Great Vibes', cursive", color: GOLD_DEEP, fontSize: 'clamp(2.4rem,9vw,3.6rem)' }}>
          Our Moments
        </h2>
        <p className="mt-2 text-[11px] uppercase tracking-[0.3em]" style={{ color: GOLD }}>
          Swipe · tap to view
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <button type="button" aria-label="Scroll photos left" onClick={() => scrollStrip(-1)} className={`${arrow} left-2`}>
          <ChevronLeft className="w-5 h-5" style={{ color: GOLD_DEEP }} />
        </button>
        <button type="button" aria-label="Scroll photos right" onClick={() => scrollStrip(1)} className={`${arrow} right-2`}>
          <ChevronRight className="w-5 h-5" style={{ color: GOLD_DEEP }} />
        </button>

        <div
          ref={stripRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 sm:px-14 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1} of ${GALLERY.length}`}
              className={`relative shrink-0 snap-center overflow-hidden rounded-xl h-72 sm:h-80 ${p.landscape ? 'aspect-[3/2]' : 'aspect-[2/3]'} group`}
              style={{ boxShadow: '0 14px 28px -20px rgba(90,60,20,0.6)' }}
            >
              <img
                src={p.thumb}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-[#B98A2F]/30" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* Full-screen viewer */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={GALLERY[open].id}
                src={GALLERY[open].src}
                alt={`Photo ${open + 1} of ${GALLERY.length}`}
                className="max-h-[88vh] max-w-[94vw] object-contain rounded-md select-none"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                draggable={false}
              />
            </AnimatePresence>

            <button type="button" aria-label="Close" onClick={() => setOpen(null)}
              className="absolute top-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <ChevronRight className="w-6 h-6" />
            </button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-widest">
              {open + 1} / {GALLERY.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
