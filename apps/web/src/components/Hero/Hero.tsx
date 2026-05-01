import { ScanDemo } from '../ScanDemo/ScanDemo';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-headline">
      <div className={`page ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={`label ${styles.eyebrow}`}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            Lapangan · Indonesia
          </p>

          <h1 id="hero-headline" className={styles.headline}>
            Daun ini sakit apa<span className={styles.periodWrap}>
              <span className={styles.period}>.</span>
              <span className={styles.marginNote} aria-hidden="true">
                <span className={styles.marginRule} />
                <span className={styles.marginText}>
                  <span className={styles.marginEd}>ed.</span> 78–88% pada kondisi optimal
                </span>
              </span>
            </span>
          </h1>

          <p className={styles.subhead}>
            Foto daun, lalu Agri-Scan membaca: klasifikasi penyakit, identifikasi varietas, atau perkiraan kualitas panen.
            <span className={styles.subheadBreak}>
              Akurasi <span className="mono">78–88%</span> pada kondisi optimal. Tetap kombinasikan dengan penilaian penyuluh.
            </span>
          </p>

          <div className={styles.cta}>
            <a href="#waitlist" className={styles.ctaPrimary}>
              <span>Coba di kebunmu</span>
              <svg
                viewBox="0 0 16 16"
                width="14"
                height="14"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 8 H 12 M 8.5 4 L 12.5 8 L 8.5 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#metode" className={styles.ctaSecondary}>
              Lihat metode model
            </a>
          </div>

          <dl className={styles.specStrip} aria-label="Cakupan model saat ini">
            <div className={styles.specItem}>
              <dt className="label-mono">Cakupan</dt>
              <dd className={styles.specValue}>
                <span className="mono">31</span> jenis tanaman pangan dan hortikultura
              </dd>
            </div>
            <div className={styles.specItem}>
              <dt className="label-mono">Latensi</dt>
              <dd className={styles.specValue}>
                <span className="mono">~700 ms</span> via 4G, on-device fallback
              </dd>
            </div>
          </dl>
        </div>

        <div className={styles.demoCol}>
          <ScanDemo />
        </div>
      </div>
    </section>
  );
}
