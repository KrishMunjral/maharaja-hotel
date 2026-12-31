import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/hotelData';
import { captureFlipPositions, playFlipReflow } from '../lib/motion';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { ImageLightbox } from '../components/ImageLightbox';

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

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Visual Archive</p>
            <SplitHeadline
              text="Property Gallery"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={70}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Explore Maharaja Hotel, Sri Ganganagar — exterior, rooms, restaurant, private dining
              booth, and Madira Bar. Select any frame to view it fullscreen.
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
                <Reveal variant="focus" delayMs={Math.min(idx * 45, 220)}>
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
        </div>
      </section>

      <ImageLightbox
        items={visibleItems}
        index={selectedIndex}
        onClose={closeLightbox}
        onChangeIndex={setSelectedIndex}
      />
    </div>
  );
}
