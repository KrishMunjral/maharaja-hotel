import { assetUrl } from '../data/hotelData';

interface ArchCrestProps {
  className?: string;
  inverted?: boolean;
  animate?: boolean;
}

/**
 * Official Royal Chhatri Pavilion crest flanked by CSS brass rules
 * that unfold smoothly outward from center. Explicit intrinsic dimensions
 * keep rendering sharp and stable across Android WebView and desktop browsers.
 */
export function ArchCrest({
  className = '',
  inverted = false,
  animate = true,
}: ArchCrestProps) {
  const ruleColor = inverted ? 'bg-[#DFC083]/70' : 'bg-[#7A551C]/65';
  const src = assetUrl(
    inverted ? 'brand/maharaja-chhatri-dark.svg' : 'brand/maharaja-chhatri-color.svg'
  );

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center gap-3 ${animate ? 'crest-unfold' : ''} ${className}`}
    >
      <span className={`crest-rule-left h-[1.5px] w-8 sm:w-12 rounded-full ${ruleColor}`} />
      <img
        src={src}
        alt=""
        width={46}
        height={46}
        decoding="sync"
        className="crest-emblem h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
      />
      <span className={`crest-rule-right h-[1.5px] w-8 sm:w-12 rounded-full ${ruleColor}`} />
    </span>
  );
}
