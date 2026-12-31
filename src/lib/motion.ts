export const EASE_SETTLE = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_SPRING = 'cubic-bezier(0.2, 1.55, 0.35, 1)';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'curtain' | 'row' | 'card';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const activeAnimations = new Set<Animation>();

/**
 * Play a Web Animation with fill: 'backwards' so content stays visible by
 * default if JS lags and GPU compositor layers release cleanly when finished.
 */
export function playWAAPI(
  el: Element | null,
  keyframes: Keyframe[],
  duration: number,
  delay = 0,
  easing = EASE_SETTLE
): Animation | null {
  if (!el || typeof (el as HTMLElement).animate !== 'function' || prefersReducedMotion()) {
    return null;
  }
  const anim = (el as HTMLElement).animate(keyframes, {
    duration,
    delay,
    easing,
    fill: 'backwards',
  });
  activeAnimations.add(anim);
  anim.onfinish = anim.oncancel = () => {
    activeAnimations.delete(anim);
  };
  return anim;
}

/**
 * Distinct per-element reveal choreography inspired by fine print & architecture.
 * Content is always visible without JS; animations play smoothly as elements enter.
 */
export function revealElement(
  el: HTMLElement,
  variant: RevealVariant = 'up',
  delayMs = 0
): void {
  if (prefersReducedMotion()) return;

  switch (variant) {
    case 'curtain':
      playWAAPI(
        el,
        [
          { clipPath: 'inset(0 0 80% 0 round 24px)', opacity: 0.45, transform: 'scale(0.97)' },
          { clipPath: 'inset(0 0 0% 0 round 24px)', opacity: 1, transform: 'scale(1)' },
        ],
        860,
        delayMs,
        EASE_SETTLE
      );
      break;
    case 'card': {
      playWAAPI(
        el,
        [
          { transform: 'translateY(28px)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        640,
        delayMs,
        EASE_SETTLE
      );
      const img = el.querySelector('img');
      if (img) {
        playWAAPI(
          img,
          [
            { transform: 'scale(0.9) rotate(-2.5deg)', opacity: 0.2 },
            { transform: 'scale(1.02) rotate(0.5deg)', opacity: 1, offset: 0.72 },
            { transform: 'scale(1) rotate(0deg)', opacity: 1 },
          ],
          760,
          delayMs + 40,
          EASE_SETTLE
        );
      }
      break;
    }
    case 'row':
      playWAAPI(
        el,
        [
          { transform: 'translateX(-22px)', opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 },
        ],
        560,
        delayMs,
        EASE_SETTLE
      );
      break;
    case 'left':
      playWAAPI(
        el,
        [
          { transform: 'translateX(-26px)', opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 },
        ],
        660,
        delayMs,
        EASE_SETTLE
      );
      break;
    case 'right':
      playWAAPI(
        el,
        [
          { transform: 'translateX(26px)', opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 },
        ],
        660,
        delayMs,
        EASE_SETTLE
      );
      break;
    case 'scale':
      playWAAPI(
        el,
        [
          { transform: 'scale(0.94) translateY(14px)', opacity: 0 },
          { transform: 'scale(1) translateY(0)', opacity: 1 },
        ],
        620,
        delayMs,
        EASE_SETTLE
      );
      break;
    case 'up':
    default:
      playWAAPI(
        el,
        [
          { transform: 'translateY(24px)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        600,
        delayMs,
        EASE_SETTLE
      );
      break;
  }
}

/**
 * FLIP helpers for smooth layout gliding when filtering gallery grids.
 */
export function captureFlipPositions(container: HTMLElement | null): Map<string, DOMRect> {
  const map = new Map<string, DOMRect>();
  if (!container) return map;
  container.querySelectorAll<HTMLElement>('[data-flip-id]').forEach((el) => {
    const id = el.dataset.flipId;
    if (id) map.set(id, el.getBoundingClientRect());
  });
  return map;
}

export function playFlipReflow(
  container: HTMLElement | null,
  before: Map<string, DOMRect>
): void {
  if (!container || prefersReducedMotion()) return;
  container.querySelectorAll<HTMLElement>('[data-flip-id]').forEach((el, idx) => {
    const id = el.dataset.flipId;
    if (!id) return;
    const after = el.getBoundingClientRect();
    if (after.bottom < 0 || after.top > window.innerHeight) return;
    const prev = before.get(id);
    if (prev) {
      const dx = prev.left - after.left;
      const dy = prev.top - after.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        playWAAPI(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'translate(0, 0)' },
          ],
          420,
          0,
          EASE_SETTLE
        );
      }
    } else {
      playWAAPI(
        el,
        [
          { opacity: 0, transform: 'scale(0.94) translateY(16px)' },
          { opacity: 1, transform: 'scale(1) translateY(0)' },
        ],
        420,
        Math.min(idx * 35, 180),
        EASE_SETTLE
      );
    }
  });
}

/**
 * Boundary elastic overscroll with damped harmonic spring release.
 * Native scrolling owns the entire middle of the page; resistance engages
 * strictly at scrollY <= 0 or bottom edge, pausing for dialogs and pinch zoom.
 */
export function mountElasticScroll(
  mainEl: HTMLElement | null,
  footerEl: HTMLElement | null
): () => void {
  if (!mainEl || !footerEl || typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }

  const root = document.documentElement;
  const motionMq = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let displacement = 0;
  let pull = 0;
  let previousTouch: Touch | null = null;
  let wheelTimer: number | undefined;
  let controller: AbortController | null = null;
  const outgoing: Animation[] = [];

  const clearOutgoing = () => {
    while (outgoing.length) outgoing.pop()?.cancel();
  };

  const reset = () => {
    if (wheelTimer !== undefined) {
      window.clearTimeout(wheelTimer);
      wheelTimer = undefined;
    }
    clearOutgoing();
    mainEl.style.transform = '';
    footerEl.style.transform = '';
    displacement = 0;
    pull = 0;
    previousTouch = null;
  };

  const overlayOpen = () =>
    Boolean(document.querySelector('dialog[open], [role="dialog"]'));

  const release = () => {
    if (!displacement) return;
    const startDisp = displacement;
    const targets = startDisp < 0 ? [mainEl, footerEl] : [mainEl];
    const frames: Keyframe[] = Array.from({ length: 32 }, (_, i) => {
      const t = i / 31;
      const y =
        i === 31
          ? 0
          : startDisp * Math.exp(-6.8 * t) * (Math.cos(10 * t) + 0.68 * Math.sin(10 * t));
      return { transform: `translateY(${y.toFixed(2)}px)` };
    });

    for (const target of targets) {
      target.style.transform = '';
      if (typeof target.animate === 'function') {
        outgoing.push(target.animate(frames, { duration: 580, easing: 'linear' }));
      }
    }
    displacement = 0;
    pull = 0;
  };

  const resist = (delta: number) => {
    if (!delta || overlayOpen() || (window.visualViewport?.scale ?? 1) > 1) return;
    const atTop = window.scrollY <= 0.5;
    const atBottom =
      window.scrollY + root.clientHeight >= root.scrollHeight - 1.5;

    if (!(delta > 0 ? atTop : atBottom)) {
      if (displacement) release();
      return;
    }

    if (outgoing.length) {
      clearOutgoing();
    }

    pull += delta;
    const maxPull = Math.min(92, window.innerHeight * 0.12);
    displacement =
      Math.sign(pull) * maxPull * (1 - Math.exp((-Math.abs(pull) * 0.55) / maxPull));
    const tx = `translateY(${displacement.toFixed(2)}px)`;
    mainEl.style.transform = tx;
    footerEl.style.transform = displacement < 0 ? tx : '';
  };

  const configure = () => {
    controller?.abort();
    reset();
    root.classList.toggle('elastic', motionMq.matches);
    if (!motionMq.matches) return;

    controller = new AbortController();
    const opts: AddEventListenerOptions = { passive: true, signal: controller.signal };

    window.addEventListener(
      'touchstart',
      (e) => {
        reset();
        if (e.touches.length === 1) previousTouch = e.touches[0];
      },
      opts
    );

    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length !== 1 || !previousTouch) {
          if (displacement) release();
          previousTouch = null;
          return;
        }
        const touch = e.touches[0];
        const dy = touch.clientY - previousTouch.clientY;
        const dx = touch.clientX - previousTouch.clientX;
        if (Math.abs(dy) > Math.abs(dx)) {
          resist(dy);
        }
        previousTouch = touch;
      },
      opts
    );

    window.addEventListener('touchend', release, opts);
    window.addEventListener('touchcancel', release, opts);

    window.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const scale = e.deltaMode === 1 ? 14 : 1;
        resist(-e.deltaY * scale * 0.58);
        if (!displacement) return;
        if (wheelTimer !== undefined) window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(release, 80);
      },
      opts
    );

    window.addEventListener('pagehide', reset, opts);
  };

  configure();
  motionMq.addEventListener('change', configure);

  return () => {
    motionMq.removeEventListener('change', configure);
    controller?.abort();
    reset();
    root.classList.remove('elastic');
  };
}
