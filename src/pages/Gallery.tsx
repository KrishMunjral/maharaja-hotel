import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/hotelData';
import { captureFlipPositions, playFlipReflow } from '../lib/motion';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Exterior',
  'Rooms',
  'Restaurant',
  'Madira Bar',
  'Interiors',
];

export function Gallery() {
  usePageMeta({
    title: 'Photo Gallery | Maharaja Hotel, Sri Ganganagar',
    description:
      'Authentic photographs of Maharaja Hotel on Suratgarh Road, Sri Ganganagar — exterior facade, Maharaja Suite, Super Deluxe room, restaurant, private booth, and Madira Bar.',
    path: '/gallery',
    breadcrumbName: 'Gallery',
  });

  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipBeforeRef = useRef<Map<string, DOMRect> | null>(null);

  const visibleItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (category: 'All' | GalleryCategory) => {
    if (category === activeCategory) return;
    flipBeforeRef.current = captureFlipPositions(gridRef.current);
    setActiveCategory(category);
  };

  useLayoutEffect(() => {
    if (flipBeforeRef.current) {
      playFlipReflow(gridRef.current, flipBeforeRef.current);
      flipBeforeRef.current = null;
    }
  }, [activeCategory]);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.setTimeout(() => openerRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const selectedItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Visual Archive</p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso">
              Property Gallery
            </h1>
            <div className="mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Authentic photographs of Maharaja Hotel, Sri Ganganagar — exterior, rooms,
              restaurant, private dining booth, and Madira Bar. Select any frame to inspect it
              fullscreen.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === category).length;
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-[12px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.95] ${
                    isSelected
                      ? 'border-burgundy bg-burgundy text-paper'
                      : 'border-stone-border bg-paper text-espresso hover:border-burgundy hover:text-burgundy'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isSelected ? 'text-brass-light' : 'text-umber'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Editorial Masonry Grid (zero blank row gaps) */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div ref={gridRef} className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {visibleItems.map((item, idx) => (
              <div key={item.id} data-flip-id={item.id} className="mb-6 break-inside-avoid">
                <Reveal variant="card" delayMs={Math.min(idx * 40, 180)}>
                <button
                  type="button"
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setSelectedIndex(idx);
                  }}
                  aria-label={`View fullscreen: ${item.title}`}
                  className="group relative block w-full overflow-hidden rounded-3xl border border-stone-border bg-charcoal text-left focus-visible:outline-offset-4"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    className={`w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                      item.height > item.width ? 'aspect-[4/5] object-[50%_18%]' : 'aspect-[4/3]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="gallery-hover-scrim pointer-events-none absolute inset-x-0 bottom-0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <span className="block text-[10px] font-medium uppercase tracking-editorial text-brass-light">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-serif text-xl text-[#F5F0E8]">
                      {item.title}
                    </span>
                  </span>
                </button>
                </Reveal>
              </div>
            ))}
          </div>

          <p className="mt-12 border-t border-stone-border pt-6 text-[12px] leading-relaxed text-umber max-w-3xl">
            Media attribution: Frames are sourced from the official Maharaja Hotel Sri Ganganagar
            website archive and the property&rsquo;s public Google Maps listing. Before public
            deployment, confirm owner permission or replace Google Maps listing references with
            high-resolution originals (see <code>docs/MEDIA_SOURCES.md</code>).
          </p>
        </div>
      </section>

      {/* Fullscreen Accessible Lightbox (portaled to body above sticky header) */}
      {selectedItem && selectedIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={closeLightbox}
            className="drawer-backdrop on-dark fixed inset-0 z-[70] flex flex-col justify-between bg-charcoal/95 p-4 sm:p-8 text-[#F5F0E8] backdrop-blur-sm"
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="eyebrow-dark tabular-nums">
                  {selectedItem.category} · {selectedIndex + 1} / {visibleItems.length}
                </p>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl text-[#F5F0E8]">
                  {selectedItem.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen gallery viewer"
                className="drawer-close inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5F0E8]/30 text-[#F5F0E8] transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Image Stage */}
            <div
              className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {visibleItems.length > 1 && (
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
                src={selectedItem.src}
                alt={selectedItem.alt}
                className="max-h-[72vh] max-w-full rounded-xl object-contain border border-[#F5F0E8]/15"
              />

              {visibleItems.length > 1 && (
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

            {/* Footer Source Line */}
            <div
              className="flex flex-col items-start justify-between gap-2 border-t border-[#F5F0E8]/15 pt-4 text-[12px] text-[#C7BCB0] sm:flex-row sm:items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p>{selectedItem.alt}</p>
              <span className="shrink-0 text-brass-light">{selectedItem.sourceLabel}</span>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
