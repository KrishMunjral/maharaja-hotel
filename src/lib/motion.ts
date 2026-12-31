export const EASE_SETTLE = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const EASE_SPRING = 'cubic-bezier(0.2, 1.5, 0.35, 1)';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'curtain' | 'row' | 'card';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Airtight background lock for lightboxes, modals, and drawers.
 * Stops page scrolling, overscroll chaining, AND background pointer/keyboard
 * interaction via `inert` on `#app-shell`. Reference-counted for safety.
 */
let scrollLockCount = 0;
let savedScrollY = 0;

export function lockBackgroundScroll(): () => void {
  if (typeof window === 'undefined') return () => {};

  scrollLockCount += 1;
  if (scrollLockCount === 1) {
    savedScrollY = window.scrollY;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehaviorY = 'none';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehaviorY = 'none';
    document.body.style.touchAction = 'none';
    document.body.dataset.scrollLocked = '1';

    const shell = document.getElementById('app-shell');
    if (shell) {
      shell.setAttribute('inert', '');
      shell.setAttribute('aria-hidden', 'true');
    }
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.documentElement.style.overflow = '';
      document.documentElement.style.overscrollBehaviorY = '';
      document.body.style.overflow = '';
      document.body.style.overscrollBehaviorY = '';
      document.body.style.touchAction = '';
      delete document.body.dataset.scrollLocked;

      const shell = document.getElementById('app-shell');
      if (shell) {
        shell.removeAttribute('inert');
        shell.removeAttribute('aria-hidden');
      }

      if (window.scrollY !== savedScrollY) {
        window.scrollTo({ top: savedScrollY, behavior: 'auto' });
      }
    }
  };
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
    if (typeof el.animate !== 'function') return;
    const id = el.dataset.flipId;
    if (!id) return;
    const after = el.getBoundingClientRect();
    if (after.bottom < 0 || after.top > window.innerHeight) return;
    const prev = before.get(id);
    if (prev) {
      const dx = prev.left - after.left;
      const dy = prev.top - after.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'translate(0, 0)' },
          ],
          { duration: 380, easing: EASE_SETTLE, fill: 'backwards' }
        );
      }
    } else {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 360,
          delay: Math.min(idx * 30, 140),
          easing: EASE_SETTLE,
          fill: 'backwards',
        }
      );
    }
  });
}

/**
 * Calm, refined boundary elastic overscroll with damped spring release.
 * Never activates when a modal/lightbox/drawer is open or while pinch-zoomed.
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
    document.body.dataset.scrollLocked === '1' ||
    Boolean(document.querySelector('dialog[open], [role="dialog"]'));

  const release = () => {
    if (!displacement) return;
    const startDisp = displacement;
    const targets = startDisp < 0 ? [mainEl, footerEl] : [mainEl];
    const frames: Keyframe[] = Array.from({ length: 28 }, (_, i) => {
      const t = i / 27;
      const y =
        i === 27
          ? 0
          : startDisp * Math.exp(-7.2 * t) * (Math.cos(9 * t) + 0.72 * Math.sin(9 * t));
      return { transform: `translateY(${y.toFixed(2)}px)` };
    });

    for (const target of targets) {
      target.style.transform = '';
      if (typeof target.animate === 'function') {
        outgoing.push(target.animate(frames, { duration: 520, easing: 'linear' }));
      }
    }
    displacement = 0;
    pull = 0;
  };

  const resist = (delta: number) => {
    if (!delta || overlayOpen() || (window.visualViewport?.scale ?? 1) > 1) return;
    const atTop = window.scrollY <= 0.5;
    const atBottom = window.scrollY + root.clientHeight >= root.scrollHeight - 1.5;

    if (!(delta > 0 ? atTop : atBottom)) {
      if (displacement) release();
      return;
    }

    if (outgoing.length) clearOutgoing();

    pull += delta;
    const maxPull = Math.min(58, window.innerHeight * 0.08);
    displacement =
      Math.sign(pull) * maxPull * (1 - Math.exp((-Math.abs(pull) * 0.48) / maxPull));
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
        if (overlayOpen()) return;
        if (e.touches.length === 1) previousTouch = e.touches[0];
      },
      opts
    );

    window.addEventListener(
      'touchmove',
      (e) => {
        if (overlayOpen() || e.touches.length !== 1 || !previousTouch) {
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
        if (overlayOpen() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const scale = e.deltaMode === 1 ? 14 : 1;
        resist(-e.deltaY * scale * 0.52);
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
