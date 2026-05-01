import { useEffect, useState } from 'react';

export interface SectionInfo {
  id: string;
  no: string;
  label: string;
}

const SECTIONS: SectionInfo[] = [
  { id: 'metode', no: '§ 02', label: 'Cara membaca' },
  { id: 'waitlist', no: '§ 03', label: 'Akses awal' },
];

/**
 * Tracks which named landmark section the reader is currently inside,
 * by checking which section's top edge has passed an upper-third probe.
 * Returns null when above the first tracked section (the running header
 * stays hidden over the hero).
 */
export function useSectionMarker(): SectionInfo | null {
  const [active, setActive] = useState<SectionInfo | null>(null);

  useEffect(() => {
    let raf = 0;

    const compute = () => {
      const probe = window.innerHeight * 0.45;
      let current: SectionInfo | null = null;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) {
          current = s;
        }
      }
      setActive((prev) => (prev?.id === current?.id ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}
