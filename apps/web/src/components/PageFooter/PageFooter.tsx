import { useState, type FormEvent } from 'react';
import { useReveal } from '../../hooks/useReveal';
import styles from './PageFooter.module.css';

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'ok'; count: number }
  | { kind: 'error'; message: string };

export function PageFooter() {
  const { ref, revealed } = useReveal<HTMLElement>({ threshold: 0.18 });
  const [state, setState] = useState<SubmitState>({ kind: 'idle' });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.kind === 'submitting') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    if (!email) {
      setState({ kind: 'error', message: 'Isi email yang valid dulu.' });
      return;
    }

    setState({ kind: 'submitting' });
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      });
      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        count?: number;
      };
      if (!res.ok || !payload.ok) {
        const message =
          payload.message ?? 'Gagal mendaftar, coba lagi sebentar.';
        setState({ kind: 'error', message });
        return;
      }
      setState({ kind: 'ok', count: payload.count ?? 0 });
      form.reset();
    } catch {
      setState({
        kind: 'error',
        message:
          'Tidak bisa terhubung ke server. Pastikan API berjalan, atau coba lagi.',
      });
    }
  }

  const statusMessage = (() => {
    switch (state.kind) {
      case 'idle':
        return '';
      case 'submitting':
        return 'Mengirim ke daftar tunggu...';
      case 'ok':
        return state.count > 0
          ? `Tercatat. Kamu petani ke-${state.count} di daftar tunggu.`
          : 'Tercatat. Sampai jumpa di kebun.';
      case 'error':
        return state.message;
    }
  })();

  return (
    <footer
      ref={ref}
      id="waitlist"
      className={styles.footer}
      data-revealed={revealed || undefined}
      aria-labelledby="footer-title"
    >
      <div className={`page ${styles.layout}`}>
        <div className={styles.cta}>
          <p className="label">Akses awal</p>
          <h2 id="footer-title" className={styles.title}>
            Coba di kebunmu, sebelum musim berikutnya.
          </h2>
          <p className={styles.lede}>
            Agri-Scan dibangun bersama penyuluh dan kelompok tani di Jawa, Bali, dan Sulawesi Selatan. Bergabunglah ke daftar tunggu untuk dapat akses sebelum publik.
          </p>

          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <label className={styles.formField}>
              <span className={`label ${styles.fieldLabel}`}>Email</span>
              <input
                type="email"
                name="email"
                required
                placeholder="kamu@kebunmu.id"
                autoComplete="email"
                className={styles.input}
                disabled={state.kind === 'submitting'}
              />
            </label>
            <button
              type="submit"
              className={styles.submit}
              data-busy={state.kind === 'submitting' || undefined}
              aria-busy={state.kind === 'submitting' || undefined}
            >
              {state.kind === 'submitting' ? 'Mengirim...' : 'Daftar tunggu'}
            </button>
            <div
              className={styles.formStatus}
              role="status"
              aria-live="polite"
              data-state={state.kind === 'idle' ? 'idle' : state.kind}
            >
              {statusMessage}
            </div>
          </form>
        </div>

        <div className={styles.colophon}>
          <p className="label-mono">Project</p>
          <ul className={styles.list}>
            <li>Web (Vite + React)</li>
            <li>Mobile (React Native)</li>
            <li>Express API</li>
            <li>ESP32 sensor (opsional)</li>
          </ul>
          <p className={styles.dateline}>
            <span className={styles.datelineLabel}>Edisi</span>
            <span className="mono">v0.3</span>
            <span className={styles.datelineDot} aria-hidden="true" />
            <span className={styles.datelineLabel}>Diperbarui</span>
            <span className="mono">2026-04-28</span>
            <span className={styles.datelineDot} aria-hidden="true" />
            <span className={styles.datelineLabel}>Disusun</span>
            <span className="mono">di lapangan</span>
          </p>
          <p className={styles.copyright}>
            <span className="mono">© 2026 Agri-Scan.</span> Riset terbuka, kode publik.
          </p>
        </div>
      </div>
    </footer>
  );
}
