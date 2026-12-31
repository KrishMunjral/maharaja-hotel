import { assetUrl } from '../data/hotelData';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Official selected brand emblem: Maharaja Hotel Royal Chhatri Pavilion.
 * Uses explicit width/height for Android WebView rendering safety.
 */
export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const titleColor = inverted ? 'text-[#F5F0E8]' : 'text-espresso';
  const subColor = inverted ? 'text-[#B8ABA0]' : 'text-umber';
  const size = compact ? 42 : 48;
  const src = assetUrl(
    inverted ? 'brand/maharaja-chhatri-dark.svg' : 'brand/maharaja-chhatri-color.svg'
  );

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        decoding="sync"
        aria-hidden="true"
        className="shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[-0.01em] ${
            compact ? 'text-[21px]' : 'text-[24px]'
          } ${titleColor}`}
        >
          Maharaja Hotel
        </span>
        <span className={`mt-1 text-[11px] font-normal tracking-[0.02em] ${subColor}`}>
          Sri Ganganagar
        </span>
      </span>
    </span>
  );
}
