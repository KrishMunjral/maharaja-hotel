export const EASE_SETTLE = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const EASE_SPRING = 'cubic-bezier(0.2, 1.5, 0.35, 1)';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'curtain' | 'focus' | 'row' | 'card';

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

/**
 * Universal rAF scroll parallax for hero photography wrappers (`[data-parallax]`).
 * Works reliably on Android WebView & Safari even where CSS scroll-timeline is unsupported.
 */
export function mountHeroParallax(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) return () => {};
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  if (!nodes.length) return () => {};

  let rafId = 0;

  const update = () => {
    rafId = 0;
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    for (const el of nodes) {
      if (y > vh * 1.4) continue;
      const speed = Number(el.dataset.parallax) || 0.14;
      const offset = Math.min(90, Math.max(-20, y * speed));
      const scale = 1 + Math.min(0.05, (y / vh) * 0.04);
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    }
  };

  const onScroll = () => {
    if (!rafId) rafId = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId) window.cancelAnimationFrame(rafId);
    for (const el of nodes) el.style.transform = '';
  };
}

/**
 * Subtle magnetic pointer pull (max ±5px) for luxury primary CTAs on fine-pointer desktops.
 * Zero React re-renders; cleanly bypassed on touch/mobile and reduced-motion.
 */
export function mountMagneticButtons(): () => void {
  if (
    typeof window === 'undefined' ||
    prefersReducedMotion() ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    return () => {};
  }

  let activeBtn: HTMLElement | null = null;
  let rafId = 0;

  const resetBtn = (btn: HTMLElement | null) => {
    if (!btn) return;
    btn.style.translate = '';
  };

  const onPointerMove = (e: PointerEvent) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      '.btn-primary, .btn-ivory'
    );
    if (!target || target.hasAttribute('disabled')) {
      if (activeBtn) {
        resetBtn(activeBtn);
        activeBtn = null;
      }
      return;
    }

    if (activeBtn && activeBtn !== target) resetBtn(activeBtn);
    activeBtn = target;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      const rect = target.getBoundingClientRect();
      const dx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const tx = Math.max(-5, Math.min(5, dx * 4.5));
      const ty = Math.max(-3.5, Math.min(3.5, dy * 3.2));
      target.style.translate = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;
    });
  };

  const onPointerLeave = () => {
    resetBtn(activeBtn);
    activeBtn = null;
  };

  document.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });
  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    resetBtn(activeBtn);
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeave);
  };
}
