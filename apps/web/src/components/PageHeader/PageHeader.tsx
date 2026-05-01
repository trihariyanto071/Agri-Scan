import { useSectionMarker } from '../../hooks/useSectionMarker';
import styles from './PageHeader.module.css';

export function PageHeader() {
  const section = useSectionMarker();

  return (
    <header className={styles.header}>
      <div className={`page ${styles.row}`}>
        <a href="#main" className={styles.skip}>
          Lompat ke konten
        </a>
        <a href="/" className={styles.brand} aria-label="Agri-Scan, beranda">
          <svg
            className={styles.mark}
            viewBox="0 0 32 32"
            aria-hidden="true"
            focusable="false"
          >
            <rect width="32" height="32" rx="3" fill="var(--ink)" />
            <path
              d="M9 16 H 23 M 16 9 V 23"
              stroke="var(--surface)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle
              cx="16"
              cy="16"
              r="5"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.6"
            />
          </svg>
          <span className={styles.wordmark}>Agri&#8209;Scan</span>
        </a>

        <span className={styles.statusPill} aria-label="Beta, model versi 0.3">
          <span className={styles.statusDot} aria-hidden="true" />
          <span className={styles.statusLabel}>Beta</span>
          <span className={styles.statusSep} aria-hidden="true">
            ·
          </span>
          <span className={`mono ${styles.statusVersion}`}>model v0.3</span>
        </span>

        <nav className={styles.nav} aria-label="Utama">
          <a href="#metode" className={styles.navLink}>
            Metode
          </a>
          <a href="#waitlist" className={styles.navLink}>
            Waitlist
          </a>
        </nav>
      </div>
      <div
        className={styles.runningHeader}
        data-active={section ? true : undefined}
        aria-hidden="true"
      >
        <span className={`mono ${styles.runningNo}`}>{section?.no ?? '§ 01'}</span>
        <span className={styles.runningSep} />
        <span className={styles.runningLabel}>{section?.label ?? 'Pintu pertama'}</span>
      </div>
    </header>
  );
}
