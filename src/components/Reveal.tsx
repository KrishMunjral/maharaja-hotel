import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion, revealElement, RevealVariant } from '../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

/**
 * Scroll-triggered reveal backed by Web Animations API (fill: 'backwards').
 * Content stays visible by default even if IntersectionObserver is delayed,
 * and temporary compositor layers drop automatically once finished.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealElement(el, variant, delayMs);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -3% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, delayMs]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
