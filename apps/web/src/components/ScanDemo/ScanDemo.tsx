import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { samples, type Sample } from '../../data/samples';
import styles from './ScanDemo.module.css';

type Status = 'idle' | 'loading' | 'result';

const ANALYZE_MS = 720;

export function ScanDemo() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const chipRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (activeIndex === null) return;
    setStatus('loading');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setStatus('result'), reduce ? 0 : ANALYZE_MS);
    return () => clearTimeout(t);
  }, [activeIndex]);

  const activeSample = activeIndex === null ? null : samples[activeIndex];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (i + 1) % samples.length;
      chipRefs.current[next]?.focus();
      setActiveIndex(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (i - 1 + samples.length) % samples.length;
      chipRefs.current[prev]?.focus();
      setActiveIndex(prev);
    } else if (e.key === 'Home') {
      e.preventDefault();
      chipRefs.current[0]?.focus();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = samples.length - 1;
      chipRefs.current[last]?.focus();
      setActiveIndex(last);
    }
  };

  return (
    <article className={styles.frame} aria-labelledby="demo-title">
      <header className={styles.frameHead}>
        <div className={styles.frameTitle}>
          <span className="label-mono">Pratinjau</span>
          <span className={styles.titleSep} aria-hidden="true" />
          <span className="label-mono" id="demo-title">
            Entri 03 · Sampel terkurasi
          </span>
        </div>
        <span className={styles.liveBadge} aria-label="Pratinjau lapangan, simulasi inferensi lokal">
          <span className={styles.liveDot} aria-hidden="true" />
          <span className="mono">live</span>
        </span>
      </header>

      <div className={styles.body}>
        <div className={styles.selectorWrap}>
          <p id="sample-label" className={`label ${styles.selectorLabel}`}>
            Plat sampel
            <span className={styles.kbdHint} aria-hidden="true">
              <kbd className={styles.kbd}>←</kbd>
              <kbd className={styles.kbd}>→</kbd>
            </span>
          </p>

          <div
            role="radiogroup"
            aria-labelledby="sample-label"
            className={styles.chipGroup}
          >
            {samples.map((s, i) => (
              <SampleChip
                key={s.id}
                sample={s}
                active={activeIndex === i}
                index={i}
                tabIndex={
                  activeIndex === null ? (i === 0 ? 0 : -1) : activeIndex === i ? 0 : -1
                }
                onSelect={() => setActiveIndex(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                refCallback={(el) => {
                  chipRefs.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>

        <Preview status={status} sample={activeSample} />

        <div
          id="result-panel"
          role="region"
          aria-live="polite"
          aria-label="Hasil scan"
          className={styles.resultRegion}
        >
          {status === 'idle' && <ResultIdle />}
          {status === 'loading' && <ResultLoading />}
          {status === 'result' && activeSample && <ResultBody sample={activeSample} />}
        </div>

        <footer className={styles.frameFoot}>
          <span className="label-mono">Sumber</span>
          <span className={styles.footValue}>
            <span className="mono">api.agri-scan</span> · simulasi pratinjau, bukan inferensi penuh
          </span>
        </footer>
      </div>
    </article>
  );
}

interface ChipProps {
  sample: Sample;
  active: boolean;
  index: number;
  tabIndex: number;
  onSelect: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
  refCallback: (el: HTMLButtonElement | null) => void;
}

function SampleChip({ sample, active, index, tabIndex, onSelect, onKeyDown, refCallback }: ChipProps) {
  return (
    <button
      ref={refCallback}
      type="button"
      role="radio"
      aria-checked={active}
      aria-controls="result-panel"
      tabIndex={tabIndex}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      data-active={active || undefined}
      className={styles.chip}
      style={{ '--chip-i': index } as React.CSSProperties}
    >
      <span className={styles.chipGlyph} aria-hidden="true">
        <svg viewBox="0 0 32 32" width="22" height="22">
          <path
            d={sample.chipGlyph}
            fill={active ? 'var(--accent)' : 'var(--ink-2)'}
            opacity={active ? 0.85 : 0.55}
          />
          <path
            d={sample.chipGlyph}
            fill="none"
            stroke={active ? 'var(--accent-deep)' : 'var(--ink-2)'}
            strokeWidth="0.8"
            opacity="0.7"
          />
        </svg>
      </span>
      <span className={styles.chipText}>
        <span className={styles.chipCrop}>{sample.crop}</span>
        <span className={styles.chipScientific}>{sample.cropLatin}</span>
      </span>
      <span className={styles.chipTick} aria-hidden="true">
        {active ? (
          <svg viewBox="0 0 12 12" width="11" height="11">
            <path
              d="M2 6 L 5 9 L 10 3"
              stroke="var(--accent)"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
    </button>
  );
}

function Preview({ status, sample }: { status: Status; sample: Sample | null }) {
  return (
    <div
      className={styles.preview}
      data-status={status}
      aria-hidden={status === 'idle' && !sample}
    >
      <PreviewGrid />
      <div className={styles.previewLeaf}>
        {sample ? <LeafSvg sample={sample} status={status} /> : <PlaceholderLeaf />}
      </div>
      <div className={styles.previewBadge}>
        <span className="label-mono">Region of interest</span>
        <span className={`mono ${styles.roiCoord}`}>
          {sample
            ? `lesi=${sample.lesions.length}  conf=${(sample.confidence * 100).toFixed(0)}%`
            : 'menunggu sampel'}
        </span>
      </div>
      {status === 'loading' && (
        <div className={styles.scanLine} aria-hidden="true">
          <span className={styles.scanLineBar} />
        </div>
      )}
    </div>
  );
}

function PreviewGrid() {
  return (
    <svg
      className={styles.gridSvg}
      viewBox="0 0 240 180"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="agriGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="oklch(0.78 0.01 85)"
            strokeWidth="0.4"
            opacity="0.55"
          />
        </pattern>
        <pattern id="agriGridFine" width="4" height="4" patternUnits="userSpaceOnUse">
          <path
            d="M 4 0 L 0 0 0 4"
            fill="none"
            stroke="oklch(0.82 0.008 85)"
            strokeWidth="0.25"
            opacity="0.4"
          />
        </pattern>
      </defs>
      <rect width="240" height="180" fill="url(#agriGridFine)" />
      <rect width="240" height="180" fill="url(#agriGrid)" />
      <g stroke="var(--ink-2)" strokeWidth="0.6" opacity="0.45" fill="none">
        <path d="M 12 12 L 26 12 M 12 12 L 12 26" />
        <path d="M 228 12 L 214 12 M 228 12 L 228 26" />
        <path d="M 12 168 L 26 168 M 12 168 L 12 154" />
        <path d="M 228 168 L 214 168 M 228 168 L 228 154" />
      </g>
    </svg>
  );
}

function LeafSvg({ sample, status }: { sample: Sample; status: Status }) {
  const showLesions = status === 'result';
  const isLeaf = sample.subjectKind !== 'fruit';

  const lightColor =
    sample.colors?.light ??
    (sample.severity === 'healthy'
      ? 'oklch(0.62 0.10 145)'
      : 'oklch(0.55 0.07 130)');
  const darkColor =
    sample.colors?.dark ??
    (sample.severity === 'healthy'
      ? 'oklch(0.45 0.09 140)'
      : 'oklch(0.38 0.06 125)');
  const strokeColor = sample.colors?.stroke ?? 'oklch(0.30 0.04 130)';

  return (
    <svg
      viewBox="0 0 240 180"
      className={styles.leafSvg}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`leafGrad-${sample.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="100%" stopColor={darkColor} />
        </linearGradient>
        <radialGradient id={`leafShade-${sample.id}`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="black" stopOpacity="0.18" />
        </radialGradient>
      </defs>

      <path
        d={sample.leafPath}
        fill={`url(#leafGrad-${sample.id})`}
        stroke={strokeColor}
        strokeWidth="0.6"
      />
      <path d={sample.leafPath} fill={`url(#leafShade-${sample.id})`} />

      {/* Midrib + venation, only on leaf subjects. Fruits get a smooth body. */}
      {isLeaf && (
        <g stroke="oklch(0.36 0.04 120)" strokeWidth="0.7" fill="none" opacity="0.7">
          <path d="M 120 16 Q 122 90 120 168" />
          <path d="M 120 50 Q 90 56 60 70" />
          <path d="M 120 50 Q 150 56 180 70" />
          <path d="M 120 90 Q 88 96 50 112" />
          <path d="M 120 90 Q 152 96 190 112" />
          <path d="M 120 130 Q 96 138 70 150" />
          <path d="M 120 130 Q 144 138 170 150" />
        </g>
      )}

      {/* Lesions revealed on result */}
      {showLesions &&
        sample.lesions.map((l, i) => (
          <g key={i} className={styles.lesion} style={{ animationDelay: `${i * 80}ms` }}>
            <circle
              cx={l.cx}
              cy={l.cy}
              r={l.r + 4}
              fill="none"
              stroke={
                l.tone === 'rust'
                  ? 'var(--accent)'
                  : l.tone === 'sulphur'
                    ? 'var(--sulphur)'
                    : 'var(--moss)'
              }
              strokeWidth="1.2"
              strokeDasharray="2 3"
              opacity="0.85"
            />
            <circle
              cx={l.cx}
              cy={l.cy}
              r={l.r}
              fill={
                l.tone === 'rust'
                  ? 'oklch(0.55 0.18 45 / 0.65)'
                  : l.tone === 'sulphur'
                    ? 'oklch(0.78 0.14 95 / 0.6)'
                    : 'oklch(0.55 0.10 145 / 0.5)'
              }
            />
          </g>
        ))}

      {sample.severity === 'healthy' && showLesions && (
        <g className={styles.healthyMark}>
          <rect
            x="14"
            y="14"
            width="68"
            height="22"
            rx="3"
            fill="oklch(0.96 0.02 145 / 0.92)"
            stroke="var(--moss)"
            strokeWidth="0.6"
          />
          <path
            d="M 22 25 L 28 31 L 38 19"
            stroke="var(--moss)"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="46"
            y="29"
            fontFamily="var(--font-mono)"
            fontSize="9"
            fill="oklch(0.32 0.06 145)"
            letterSpacing="0.08em"
          >
            BERSIH
          </text>
        </g>
      )}
    </svg>
  );
}

function PlaceholderLeaf() {
  return (
    <svg
      viewBox="0 0 240 180"
      className={styles.placeholderSvg}
      aria-hidden="true"
    >
      <g stroke="var(--ink-3)" strokeWidth="0.6" fill="none" opacity="0.5">
        <path
          d="M 60 90 Q 60 50 120 50 Q 180 50 180 90 Q 180 130 120 130 Q 60 130 60 90 Z"
          strokeDasharray="4 4"
        />
        <path d="M 120 50 L 120 130 M 80 70 L 160 110 M 80 110 L 160 70" opacity="0.3" />
      </g>
      <text
        x="120"
        y="156"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        fill="var(--ink-3)"
        letterSpacing="0.16em"
      >
        AWAITING SAMPLE
      </text>
    </svg>
  );
}

function ResultIdle() {
  return (
    <div className={styles.idleState}>
      <p className={styles.idleHeading}>Pilih sampel untuk lihat cara Agri-Scan membaca.</p>
      <p className={styles.idleHelper}>
        Tujuh kasus dari kebun Indonesia: cabai, tomat, kembang kol, sawi, alpukat, jeruk, kopi. Klik salah satu, atau gunakan tombol panah.
      </p>
    </div>
  );
}

function ResultLoading() {
  return (
    <div className={styles.loadingState} aria-busy="true">
      <p className={`label ${styles.loadingLabel}`}>
        <span className={styles.spinDot} aria-hidden="true" />
        Membaca pola lesi
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </p>
      <div className={styles.skeletonRows}>
        <div className={`${styles.skeleton} ${styles.skeletonLg}`} />
        <div className={`${styles.skeleton} ${styles.skeletonMd}`} />
        <div className={`${styles.skeleton} ${styles.skeletonSm}`} />
      </div>
    </div>
  );
}

function ResultBody({ sample }: { sample: Sample }) {
  const conf = Math.round(sample.confidence * 100);
  const severityCopy = {
    healthy: 'Tidak terdeteksi infeksi',
    infected: 'Terdeteksi penyakit',
    uncertain: 'Tidak yakin',
  }[sample.severity];

  return (
    <div className={styles.resultBody} data-severity={sample.severity}>
      <InkStamp />
      <div className={styles.resultHead}>
        <p className={`label ${styles.classLabel}`}>Klasifikasi</p>
        <h3 className={styles.className}>
          {sample.crop} · {sample.classification}
        </h3>
        <p className={styles.classScientific}>{sample.scientific}</p>
      </div>

      <ConfidenceBar value={conf} severity={sample.severity} severityLabel={severityCopy} />

      <div className={styles.actionsBlock}>
        <p className={`label ${styles.blockLabel}`}>Tindakan</p>
        <ol className={styles.actionList}>
          {sample.actions.map((a, i) => (
            <li key={i} className={styles.actionItem}>
              <span className={`mono ${styles.actionIndex}`}>{String(i + 1).padStart(2, '0')}</span>
              <span>{a}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.limitBlock}>
        <p className={`label ${styles.blockLabel}`}>Batasan model</p>
        <p className={styles.limitText}>{sample.limit}</p>
      </div>
    </div>
  );
}

const ID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function InkStamp() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = ID_MONTHS[now.getMonth()];

  return (
    <div className={styles.stamp} aria-hidden="true">
      <span className={styles.stampInk}>
        <span className={styles.stampInkLabel}>Tertulis</span>
        <span className={`mono ${styles.stampInkDate}`}>
          {day} {month}
        </span>
      </span>
    </div>
  );
}

function ConfidenceBar({
  value,
  severity,
  severityLabel,
}: {
  value: number;
  severity: 'healthy' | 'infected' | 'uncertain';
  severityLabel: string;
}) {
  const color =
    severity === 'healthy'
      ? 'var(--moss)'
      : severity === 'uncertain'
        ? 'var(--sulphur)'
        : 'var(--accent)';

  return (
    <div className={styles.confidence}>
      <div className={styles.confHead}>
        <span className={`label ${styles.blockLabel}`}>Tingkat keyakinan</span>
        <span
          className={`mono ${styles.confValue}`}
          style={{ color }}
        >
          {value}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Tingkat keyakinan ${value} persen, ${severityLabel}`}
        className={styles.confTrack}
      >
        <div
          className={styles.confFill}
          style={
            {
              width: `${value}%`,
              background: color,
            } as React.CSSProperties
          }
        />
        <div className={styles.confTicks} aria-hidden="true">
          {[20, 40, 60, 80].map((t) => (
            <span key={t} className={styles.confTick} style={{ left: `${t}%` }} />
          ))}
        </div>
      </div>
      <p className={styles.confHelp}>
        <span className="mono">{severityLabel}</span> · ambang minimum keyakinan:{' '}
        <span className="mono">60%</span>
      </p>
    </div>
  );
}
