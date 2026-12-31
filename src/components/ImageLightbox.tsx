import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { lockBackgroundScroll } from '../lib/motion';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  category?: string;
}

interface ImageLightboxProps {
  items: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Shared accessible fullscreen photo viewer with airtight background scroll/tap lock.
 * Avoids backdrop-blur to prevent Android WebView portal mirroring.
 */
export function ImageLightbox({
  items,
  index,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const item = index !== null ? items[index] : null;

  useEffect(() => {
    if (index === null || !item) return;
    const unlock = lockBackgroundScroll();
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlock();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [index, item, items.length, onClose, onChangeIndex]);

  if (!item || index === null) return null;

  const showPrev = () => onChangeIndex((index - 1 + items.length) % items.length);
  const showNext = () => onChangeIndex((index + 1) % items.length);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      onTouchMove={(e) => e.preventDefault()}
      onWheel={(e) => e.preventDefault()}
      className="drawer-backdrop on-dark fixed inset-0 z-[90] flex touch-none select-none overscroll-none flex-col justify-between bg-[#191613]/95 p-4 sm:p-8 text-[#F5F0E8]"
    >
      <div
        className="flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="eyebrow-dark tabular-nums">
            {item.category ? `${item.category} · ` : ''}
            {index + 1} / {items.length}
          </p>
          <h2 className="mt-1 font-serif text-xl sm:text-2xl text-[#F5F0E8]">{item.title}</h2>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen gallery viewer"
          className="drawer-close inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5F0E8]/30 text-[#F5F0E8] transition-colors hover:border-brass-light hover:text-brass-light"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photograph"
            className="absolute left-0 sm:left-2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#F5F0E8]/30 bg-charcoal/80 text-[#F5F0E8] transition-colors hover:border-brass-light hover:text-brass-light"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="carousel-fade max-h-[72vh] max-w-full rounded-xl border border-[#F5F0E8]/15 object-contain"
        />

        {items.length > 1 && (
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photograph"
            className="absolute right-0 sm:right-2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#F5F0E8]/30 bg-charcoal/80 text-[#F5F0E8] transition-colors hover:border-brass-light hover:text-brass-light"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="flex items-center justify-between gap-4 border-t border-[#F5F0E8]/15 pt-4 text-[12px] text-[#C7BCB0]"
        onClick={(e) => e.stopPropagation()}
      >
        <p>{item.alt}</p>
      </div>
    </div>,
    document.body
  );
}
