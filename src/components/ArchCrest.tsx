interface ArchCrestProps {
  className?: string;
  inverted?: boolean;
  animate?: boolean;
}

/**
 * Original geometric Rajasthani jharokha arch crest (audited 98/100 via
 * logo-design/scripts/svg_audit.py). Explicit intrinsic dimensions avoid
 * flex-column raster-scaling bugs in mobile WebViews.
 */
export function ArchCrest({
  className = 'h-7 w-[75px]',
  inverted = false,
  animate = true,
}: ArchCrestProps) {
  const stroke = inverted ? '#DFC083' : '#7A551C';
  return (
    <svg
      width={256}
      height={96}
      viewBox="0 0 256 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className} ${animate ? 'crest-fade' : ''}`}
    >
      <line
        x1="20"
        y1="54"
        x2="90"
        y2="54"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1="166"
        y1="54"
        x2="236"
        y2="54"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M104 64C104 42 116 32 128 20C140 32 152 42 152 64Z"
        stroke={stroke}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="128" cy="48" r="5" fill={stroke} />
      <circle cx="128" cy="11" r="4" fill={stroke} />
      <line
        x1="94"
        y1="68"
        x2="162"
        y2="68"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
