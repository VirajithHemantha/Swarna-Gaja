import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY } from '../photos';
import { C, SectionHeading } from './Ornaments';

const GOLD = '#B98A2F';
const GOLD_DEEP = '#8C6420';

/**
 * Gallery of arch-framed photos; tap any photo to open it full-screen.
 */
export const Gallery: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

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

  // Phones: first photo full width, the rest in pairs (a lone last photo also
  // spans the row). Tablets and up: one row of three.
  const wide = (i: number) => i === 0 || (i === GALLERY.length - 1 && (GALLERY.length - 1) % 2 === 1);

  return (
    <section aria-label="ඡායාරූප" className="w-full py-16 sm:py-24" style={{ background: C.ivory }}>
      <div className="mb-8 sm:mb-10 px-4">
        <SectionHeading eyebrow="බැලීමට තට්ටු කරන්න" title="අපගේ මතක සටහන්" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-8 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
        {GALLERY.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`ඡායාරූපය ${i + 1} / ${GALLERY.length}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.12 }}
            className={`group relative rounded-t-full p-[2px] ${wide(i) ? 'col-span-2 md:col-span-1' : ''}`}
            style={{ background: `linear-gradient(170deg, #EBD39A, ${C.gold} 55%, #EBD39A)`, boxShadow: '0 22px 40px -28px rgba(90,60,20,0.65)' }}
          >
            <span className="block rounded-t-full p-1 sm:p-1.5" style={{ background: C.ivory }}>
              <span className={`relative block overflow-hidden rounded-t-full ${wide(i) ? 'aspect-[4/5] md:aspect-[3/4]' : 'aspect-[3/4]'}`}>
                <img
                  src={p.thumb}
                  srcSet={`${p.thumb} 355w, ${p.src} 1185w`}
                  sizes={wide(i) ? '(min-width: 768px) 33vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: p.focus ?? '50% 30%' }}
                />
                <span className="pointer-events-none absolute inset-0 rounded-t-full ring-1 ring-inset ring-[#B98A2F]/30" aria-hidden="true" />
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      {/* Full-screen viewer */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="viewer"
            role="dialog"
            aria-modal="true"
            aria-label="ඡායාරූප නරඹන්න"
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
                alt={`ඡායාරූපය ${open + 1} / ${GALLERY.length}`}
                className="max-h-[88vh] max-w-[94vw] object-contain rounded-md select-none"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                draggable={false}
              />
            </AnimatePresence>

            <button type="button" aria-label="වසන්න" onClick={() => setOpen(null)}
              className="absolute top-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </button>
            <button type="button" aria-label="පෙර ඡායාරූපය" onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" aria-label="ඊළඟ ඡායාරූපය" onClick={(e) => { e.stopPropagation(); step(1); }}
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
