interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Unofficial original design-concept wordmark inspired by the minimal crown
 * lettering visible on the Maharaja Hotel Sri Ganganagar facade.
 * Pending formal approval from hotel management.
 */
export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const strokeColor = inverted ? '#D4B27A' : '#7A5A28';
  const titleColor = inverted ? 'text-[#F5F0E8]' : 'text-espresso';
  const subColor = inverted ? 'text-brass-light' : 'text-brass-text';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 20 : 24}
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 21L6.5 9.5L13 15L18 5.5L23 15L29.5 9.5L32 21H4Z"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="6" y1="24.5" x2="30" y2="24.5" stroke={strokeColor} strokeWidth="1.3" />
        <circle cx="18" cy="3.5" r="1.3" fill={strokeColor} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[0.06em] ${
            compact ? 'text-[20px]' : 'text-[22px] sm:text-[25px]'
          } ${titleColor}`}
        >
          Maharaja Hotel
        </span>
        <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${subColor}`}>
          Sri Ganganagar
        </span>
      </span>
    </span>
  );
}
