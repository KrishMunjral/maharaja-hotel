import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, RevealVariant } from '../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

/**
 * Smooth, zero-flash scroll reveal.
 * Elements below the fold start cleanly hidden via CSS before entering the
 * viewport, then transition once into view — never flashing visible -> hidden -> visible.
 * Once revealed, transform resets to `none` so text and photos stay razor-sharp.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (revealed) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    // Immediately show elements already inside the initial viewport without a flash.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05 && rect.bottom > 0) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  const variantClass =
    variant === 'left'
      ? 'reveal-left'
      : variant === 'right' || variant === 'row'
      ? 'reveal-row'
      : variant === 'curtain'
      ? 'reveal-curtain'
      : variant === 'focus'
      ? 'reveal-focus'
      : variant === 'card'
      ? 'reveal-card'
      : variant === 'scale'
      ? 'reveal-scale'
      : 'reveal-up';

  return (
    <div
      ref={ref}
      className={`reveal-smooth ${variantClass} ${revealed ? 'is-revealed' : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${Math.min(delayMs, 260)}ms` } : undefined}
    >
      {children}
    </div>
  );
}
