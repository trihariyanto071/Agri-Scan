import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/global.css';

if (typeof window !== 'undefined') {
  console.log(
    '%c  Agri-Scan  %c\n%cAlmanak tani, pratinjau lapangan.\n%cEdisi v0.3 · 12.450 entri terlatih · 31 jenis tanaman\nDiperbarui 2026-04-28 · disusun bersama penyuluh\nAkurasi 78–88% pada kondisi optimal. Tetap kombinasikan dengan penilaian manusia.\n%cKalibrasi terbuka. Riset, dataset, dan kode menyusul di /metode.',
    'background:oklch(0.185 0.018 92);color:oklch(0.985 0.004 82);padding:6px 10px;font-weight:600;border-radius:3px;font-family:Geist,system-ui,sans-serif;letter-spacing:-0.01em',
    '',
    'color:oklch(0.46 0.14 42);font-weight:500;font-family:Geist,system-ui,sans-serif;font-size:12px',
    'color:oklch(0.40 0.014 88);font-family:Geist Mono,ui-monospace,monospace;font-size:11px;line-height:1.65',
    'color:oklch(0.58 0.012 86);font-style:italic;font-size:11px;line-height:1.65'
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
