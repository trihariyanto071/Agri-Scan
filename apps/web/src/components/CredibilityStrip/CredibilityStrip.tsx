import { modelMeta } from '../../data/samples';
import { useReveal } from '../../hooks/useReveal';
import { useCountUp } from '../../hooks/useCountUp';
import styles from './CredibilityStrip.module.css';

type Fact =
  | { label: string; hint: string; kind: 'text'; value: string }
  | { label: string; hint: string; kind: 'count'; value: number };

const facts: Fact[] = [
  { label: 'Versi model', hint: 'mayor.minor', kind: 'text', value: modelMeta.version },
  {
    label: 'Gambar pelatihan',
    hint: 'gambar berlabel',
    kind: 'count',
    value: modelMeta.imagesTrained,
  },
  {
    label: 'Cakupan tanaman',
    hint: 'jenis pangan dan hortikultura',
    kind: 'count',
    value: modelMeta.speciesCount,
  },
  {
    label: 'Update terakhir',
    hint: 'YYYY-MM-DD',
    kind: 'text',
    value: modelMeta.lastUpdate,
  },
];

export function CredibilityStrip() {
  const { ref, revealed } = useReveal<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="metode"
      className={styles.strip}
      data-revealed={revealed || undefined}
      aria-labelledby="credibility-title"
    >
      <div className={`page ${styles.layout}`}>
        <header className={styles.head}>
          <p className="label">Metode dan keterbatasan</p>
          <h2 id="credibility-title" className={styles.title}>
            Apa yang Agri-Scan baca, dan apa yang masih butuh manusia.
          </h2>
        </header>

        <dl className={styles.facts}>
          {facts.map((f, i) => (
            <FactCell key={f.label} fact={f} revealed={revealed} index={i} />
          ))}
        </dl>

        <div className={styles.disclaim}>
          <p className={styles.disclaimText}>
            Agri-Scan bukan pengganti penyuluh pertanian lapangan. Pada kasus dengan keyakinan di bawah <span className="mono">60%</span>, dataset di luar 31 spesies yang dilatih, atau pencahayaan ekstrem (golden hour, hujan deras, daun basah), kombinasikan dengan pengamatan manusia. Setiap rilis model dilampirkan dengan catatan akurasi per kelas pada halaman metode.
          </p>
        </div>
      </div>
    </section>
  );
}

function FactCell({
  fact,
  revealed,
  index,
}: {
  fact: Fact;
  revealed: boolean;
  index: number;
}) {
  return (
    <div
      className={styles.fact}
      style={{ '--fact-i': index } as React.CSSProperties}
    >
      <dt className={`label-mono ${styles.factLabel}`}>{fact.label}</dt>
      <dd className={`mono ${styles.factValue}`}>
        {fact.kind === 'count' ? (
          <CountValue target={fact.value} active={revealed} />
        ) : (
          fact.value
        )}
      </dd>
      <p className={styles.factHint}>{fact.hint}</p>
    </div>
  );
}

function CountValue({ target, active }: { target: number; active: boolean }) {
  const raw = useCountUp(target, active, { duration: 1100 });
  return <>{Number(raw).toLocaleString('id-ID')}</>;
}
