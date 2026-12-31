/**
 * Subtle ambient courtyard motes — original Rajasthan mirror-work / brass-spark
 * diamond accents drifting slowly across the viewport. Pure CSS keyframes,
 * pointer-events-none, automatically hidden under prefers-reduced-motion.
 */
export function FloatingMotes() {
  return (
    <div className="courtyard-motes" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16">
        <path d="M8 1L10.2 5.8L15 8L10.2 10.2L8 15L5.8 10.2L1 8L5.8 5.8Z" fill="currentColor" />
      </svg>
      <svg width="12" height="12" viewBox="0 0 12 12">
        <rect x="6" y="0.5" width="7.8" height="7.8" rx="1.2" transform="rotate(45 6 0.5)" fill="currentColor" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M7 1L8.8 5.2L13 7L8.8 8.8L7 13L5.2 8.8L1 7L5.2 5.2Z" fill="currentColor" />
      </svg>
      <svg width="10" height="10" viewBox="0 0 10 10">
        <circle cx="5" cy="5" r="3.6" fill="currentColor" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 14 14">
        <rect x="7" y="1" width="8.2" height="8.2" rx="1.4" transform="rotate(45 7 1)" fill="currentColor" />
      </svg>
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M6 0.5L7.6 4.4L11.5 6L7.6 7.6L6 11.5L4.4 7.6L0.5 6L4.4 4.4Z" fill="currentColor" />
      </svg>
    </div>
  );
}
