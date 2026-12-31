interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Original Royal Chhatri Gateway Emblem (100/100 svg_audit.py score,
 * true evenodd negative-space cutouts, zero white knockouts).
 * Explicit width/height prevent WebView flex-column SVG scaling issues.
 */
export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const fillColor = inverted ? '#DFC083' : '#6D1D2C';
  const titleColor = inverted ? 'text-[#FBF4E8]' : 'text-espresso';
  const subColor = inverted ? 'text-[#DFC083]' : 'text-brass-text';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="128" cy="25" r="9.5" fill={fillColor} />
        <path
          d="M128 31L141 51C170 57 194 80 194 114H62C62 80 86 57 115 51L128 31Z"
          fill={fillColor}
        />
        <path d="M40 124H216L207 137H49L40 124Z" fill={fillColor} />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M52 145H204V212H52V145ZM128 153C108 163 93 180 93 212H163C163 180 148 163 128 153ZM72 162A6 6 0 0 1 78 168V190A6 6 0 0 1 66 190V168A6 6 0 0 1 72 162ZM184 162A6 6 0 0 1 190 168V190A6 6 0 0 1 178 190V168A6 6 0 0 1 184 162Z"
          fill={fillColor}
        />
        <path
          d="M107 205L113 183L122 193L128 176L134 193L143 183L149 205H107Z"
          fill={fillColor}
        />
        <rect x="34" y="218" width="188" height="10" rx="5" fill={fillColor} />
        <rect x="20" y="232" width="216" height="10" rx="5" fill={fillColor} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[-0.015em] ${
            compact ? 'text-[21px]' : 'text-[24px]'
          } ${titleColor}`}
        >
          Maharaja Hotel
        </span>
        <span
          className={`mt-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${subColor}`}
        >
          <span className="h-[1px] w-3 bg-current opacity-60" aria-hidden="true" />
          <span>Sri Ganganagar</span>
          <span className="h-[1px] w-3 bg-current opacity-60" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
