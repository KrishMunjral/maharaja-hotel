interface SplitHeadlineProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
  baseDelayMs?: number;
  staggerMs?: number;
}

/**
 * Accessible masked word-by-word headline entrance.
 * Screen readers receive the full intact string via `aria-label` while each
 * visual word rises smoothly out of its overflow mask on mount.
 */
export function SplitHeadline({
  text,
  className = '',
  as: Tag = 'h1',
  baseDelayMs = 60,
  staggerMs = 55,
}: SplitHeadlineProps) {
  const words = text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
        >
          <span
            className="split-word inline-block"
            style={{ animationDelay: `${baseDelayMs + idx * staggerMs}ms` }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
