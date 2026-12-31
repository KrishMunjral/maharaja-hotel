interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Unofficial original design-concept crown emblem refined on a 256×256 grid
 * (audited with logo-design/scripts/svg_audit.py, optical vertical center).
 * Pending formal approval from hotel management.
 */
export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const fillColor = inverted ? '#D4B27A' : '#6D1D2C';
  const titleColor = inverted ? 'text-[#F5F0E8]' : 'text-espresso';
  const subColor = inverted ? 'text-[#B8ABA0]' : 'text-umber';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M36 170L52 86L96 124L128 58L160 124L204 86L220 170H36Z"
          fill={fillColor}
        />
        <rect x="44" y="184" width="168" height="14" rx="2" fill={fillColor} />
      </svg>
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
