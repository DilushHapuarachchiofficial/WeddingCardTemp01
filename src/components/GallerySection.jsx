import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BotanicalDivider } from './decorations/BotanicalOrnament';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function GallerySection({ weddingData }) {
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const reducedMotion = useReducedMotion();

  const items = weddingData.gallery;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const close = useCallback(() => setActiveIndex(null), []);

  // Scroll entrance
  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.gallery-reveal', {
        opacity: 0,
        y: 34,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Keyboard navigation & body scroll lock when lightbox is open
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, goNext, goPrev]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX < 0) goNext();
    else goPrev();
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" ref={sectionRef} className="editorial-section">
      <div className="container">
        <div className="section-header gallery-reveal">
          <span className="eyebrow">Captured In Light</span>
          <h2 className="section-heading">Photo Gallery</h2>
          <p className="editorial-lead">
            Intimate frames and timeless editorial moments — tap any photograph to view full screen.
          </p>
          <BotanicalDivider />
        </div>

        <div className="gallery-grid">
          {items.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className={`gallery-item gallery-reveal ${photo.layout}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photograph: ${photo.title}`}
            >
              <img src={photo.src} alt={photo.alt} className="gallery-img" loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-zoom-icon" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
                <p className="gallery-caption-title">{photo.title}</p>
                <p className="gallery-caption-sub">{photo.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Touch-Friendly Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={close}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Close gallery lightbox"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photograph"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.figure
              key={activeItem.id}
              className="lightbox-figure"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={activeItem.src} alt={activeItem.alt} className="lightbox-img" />
              <figcaption className="lightbox-caption">
                <p className="gallery-caption-title" style={{ fontSize: '1.1rem' }}>
                  {activeItem.title}
                </p>
                <p className="lightbox-counter">
                  {activeIndex + 1} / {items.length} · {activeItem.subtitle}
                </p>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photograph"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
