interface ArchCrestProps {
  className?: string;
  inverted?: boolean;
  animate?: boolean;
}

/**
 * Original geometric Rajasthani jharokha arch crest (audited 98/100 via
 * logo-design/scripts/svg_audit.py) with subtle architectural stroke-draw entrance.
 */
export function ArchCrest({
  className = 'h-7 w-auto',
  inverted = false,
  animate = true,
}: ArchCrestProps) {
  const stroke = inverted ? '#DFC083' : '#7A551C';
  return (
    <svg
      viewBox="0 0 256 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} ${animate ? 'crest-draw' : ''}`}
    >
      <line
        x1="20"
        y1="54"
        x2="90"
        y2="54"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={1}
        className="crest-stroke"
      />
      <line
        x1="166"
        y1="54"
        x2="236"
        y2="54"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={1}
        className="crest-stroke"
      />
      <path
        d="M104 64C104 42 116 32 128 20C140 32 152 42 152 64Z"
        stroke={stroke}
        strokeWidth="5"
        strokeLinejoin="round"
        pathLength={1}
        className="crest-stroke"
      />
      <circle cx="128" cy="48" r="5" fill={stroke} className="crest-dot" />
      <circle cx="128" cy="11" r="4" fill={stroke} className="crest-dot" />
      <line
        x1="94"
        y1="68"
        x2="162"
        y2="68"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={1}
        className="crest-stroke"
      />
    </svg>
  );
}
