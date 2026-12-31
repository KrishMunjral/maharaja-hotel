interface ArchCrestProps {
  className?: string;
  inverted?: boolean;
  animate?: boolean;
}

/**
 * Original geometric Rajasthani jharokha arch crest flanked by CSS brass rules
 * that unfold outward from center. Explicit intrinsic dimensions avoid
 * WebView flex-column raster-scaling issues.
 */
export function ArchCrest({
  className = '',
  inverted = false,
  animate = true,
}: ArchCrestProps) {
  const stroke = inverted ? '#DFC083' : '#7A551C';
  const ruleColor = inverted ? 'bg-[#DFC083]/70' : 'bg-[#7A551C]/65';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center gap-3 ${animate ? 'crest-unfold' : ''} ${className}`}
    >
      <span className={`crest-rule-left h-[1.5px] w-8 sm:w-12 rounded-full ${ruleColor}`} />
      <svg
        width={40}
        height={28}
        viewBox="0 0 80 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="crest-emblem h-6 w-[34px] shrink-0"
      >
        <path
          d="M18 46C18 28 29 18 40 8C51 18 62 28 62 46Z"
          stroke={stroke}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="31" r="4.2" fill={stroke} />
        <circle cx="40" cy="3.5" r="2.8" fill={stroke} />
        <line
          x1="10"
          y1="49"
          x2="70"
          y2="49"
          stroke={stroke}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </svg>
      <span className={`crest-rule-right h-[1.5px] w-8 sm:w-12 rounded-full ${ruleColor}`} />
    </span>
  );
}
