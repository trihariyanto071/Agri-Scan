import { useEffect, useState } from 'react';

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

interface Options {
  duration?: number;
  fractionDigits?: number;
}

export function useCountUp(
  target: number,
  active: boolean,
  { duration = 900, fractionDigits = 0 }: Options = {}
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches || duration <= 0) {
        setValue(target);
        return;
      }
    }

    let raf = 0;
    const start = performance.now();
    const from = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutExpo(t);
      setValue(from + (target - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);

  const display =
    fractionDigits > 0
      ? value.toFixed(fractionDigits)
      : Math.round(value).toString();
  return display;
}
