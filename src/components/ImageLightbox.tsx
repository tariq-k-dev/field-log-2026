import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { PreviewImage } from '../data/year2026';

export interface ImageLightboxProps {
  images: PreviewImage[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const currentImage = images[activeIndex];
  const hasMultiple = images.length > 1;

  // Save & restore focus on open/close
  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) + body scroll lock
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, hasMultiple, images.length, onClose, onNavigate]);

  if (!currentImage) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${currentImage.badge}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'var(--backdrop-scrim)' }}
      onClick={onClose}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="surface-card relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="tabular-coords shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium text-pine"
              style={{
                backgroundColor: 'var(--accent-pine-soft)',
                borderColor: 'var(--accent-pine-border)',
              }}
            >
              {currentImage.badge}
            </span>
            {hasMultiple && (
              <span className="tabular-coords text-xs text-ink-muted">
                {activeIndex + 1} / {images.length}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="surface-elevated inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink transition hover:border-amber hover:text-amber"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-canvas/80 p-2 sm:p-4">
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-h-[68dvh] w-auto max-w-full rounded-lg object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + images.length) % images.length)
                }
                aria-label="Previous image"
                className="surface-elevated absolute top-1/2 left-3 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink shadow-md transition hover:border-amber"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % images.length)}
                aria-label="Next image"
                className="surface-elevated absolute top-1/2 right-3 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink shadow-md transition hover:border-amber"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption footer */}
        <div className="border-t border-border-subtle bg-surface px-4 py-3 sm:px-5">
          <p className="text-sm leading-relaxed text-ink">
            {currentImage.caption}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
