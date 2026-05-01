import { useEffect } from 'react';

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

interface Options {
  /**
   * Pixels above the target where the page should land. Match this to the
   * sticky header height so the section heading is not hidden underneath.
   */
  offset?: number;
  /** Lower bound on duration; short jumps still need enough time to read as motion. */
  minDuration?: number;
  /** Upper bound; longer than this and the page feels sluggish. */
  maxDuration?: number;
  /**
   * Multiplier from absolute scroll distance to duration in milliseconds before
   * clamping. 0.6 means 1000px ~= 600ms before clamp.
   */
  durationPerPx?: number;
}

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

function focusTarget(el: HTMLElement) {
  const hadTabIndex = el.hasAttribute('tabindex');
  if (!hadTabIndex) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  if (!hadTabIndex) {
    setTimeout(() => el.removeAttribute('tabindex'), 0);
  }
}

/**
 * Delegated smooth-scroll for in-page anchor links. Runs an rAF loop with
 * ease-out-expo so the scroll matches the brand entrance easing rather than
 * the browser default. Aborts cleanly when the user scrolls themselves.
 *
 * Mounts a single document click listener and intercepts unmodified left
 * clicks on `a[href^="#"]` whose target id exists. Other clicks pass through
 * to the browser (modifier keys still open in new tab, etc.).
 */
export function useSmoothAnchorScroll({
  offset = 0,
  minDuration = 600,
  maxDuration = 1100,
  durationPerPx = 0.6,
}: Options = {}) {
  useEffect(() => {
    const root = document.documentElement;

    // Disable native smooth-behavior while the rAF loop runs so the two do
    // not double up. Saved and restored on unmount.
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    let rafId: number | null = null;
    let abortInputs: (() => void) | null = null;

    const abort = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (abortInputs) {
        abortInputs();
        abortInputs = null;
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const el = document.getElementById(hash.slice(1));
      if (!el) return;

      event.preventDefault();
      abort();

      // Update the URL bar without triggering a jump.
      try {
        history.replaceState(null, '', hash);
      } catch {
        // Some sandboxed contexts disallow history mutation; ignore.
      }

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const startY = window.scrollY;
      const targetY = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - offset,
      );
      const distance = targetY - startY;

      if (reduce || Math.abs(distance) < 4) {
        window.scrollTo(0, targetY);
        focusTarget(el);
        return;
      }

      const duration = clamp(
        Math.abs(distance) * durationPerPx,
        minDuration,
        maxDuration,
      );
      const startTime = performance.now();

      const onUserInput = () => abort();
      window.addEventListener('wheel', onUserInput, { passive: true });
      window.addEventListener('touchstart', onUserInput, { passive: true });
      window.addEventListener('keydown', onUserInput);
      abortInputs = () => {
        window.removeEventListener('wheel', onUserInput);
        window.removeEventListener('touchstart', onUserInput);
        window.removeEventListener('keydown', onUserInput);
      };

      const step = (now: number) => {
        rafId = null;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = easeOutExpo(t);
        window.scrollTo(0, startY + distance * eased);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          abort();
          focusTarget(el);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    document.addEventListener('click', handleClick);

    return () => {
      abort();
      document.removeEventListener('click', handleClick);
      root.style.scrollBehavior = previousBehavior;
    };
  }, [offset, minDuration, maxDuration, durationPerPx]);
}
