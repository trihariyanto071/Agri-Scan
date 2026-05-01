import { useReveal } from '../../hooks/useReveal';
import styles from './CoverageCatalog.module.css';

interface Plate {
  no: string;
  crop: string;
  latin: string;
  family: string;
  diseasesCount: number;
  detail: string;
}

const plates: Plate[] = [
  {
    no: '01',
    crop: 'Cabai',
    latin: 'Capsicum annuum',
    family: 'Solanaceae',
    diseasesCount: 9,
    detail:
      'Anthracnose, Cercospora, layu Fusarium dan Ralstonia, virus kuning Begomovirus, busuk Phytophthora capsici, powdery mildew, bercak Xanthomonas. Hama utama: Thrips parvispinus, Bemisia tabaci.',
  },
  {
    no: '02',
    crop: 'Tomat',
    latin: 'Solanum lycopersicum',
    family: 'Solanaceae',
    diseasesCount: 10,
    detail:
      'Early blight, late blight, Septoria, layu bakteri, layu Fusarium, TYLCV, mosaik virus, powdery mildew, bacterial canker, buckeye rot. Tuta absoluta dipantau sebagai ancaman invasif belum terkonfirmasi Indonesia.',
  },
  {
    no: '03',
    crop: 'Kembang kol',
    latin: 'Brassica oleracea var. botrytis',
    family: 'Brassicaceae',
    diseasesCount: 8,
    detail:
      'Black rot Xanthomonas, akar gada Plasmodiophora, downy mildew, Alternaria, white rust, soft rot, Sclerotinia, damping-off bibit. Whiptail (defisiensi Mo) dan brown bead sering disangka penyakit.',
  },
  {
    no: '04',
    crop: 'Sawi',
    latin: 'Brassica rapa & Brassica juncea',
    family: 'Brassicaceae',
    diseasesCount: 9,
    detail:
      'Black rot, soft rot, downy mildew, Alternaria, akar gada, karat putih, damping-off, mosaik virus, black speck. Tipburn pada sawi putih sering keliru disangka serangan bakteri.',
  },
  {
    no: '05',
    crop: 'Alpukat',
    latin: 'Persea americana',
    family: 'Lauraceae',
    diseasesCount: 9,
    detail:
      'Anthracnose buah, scab, Cercospora, stem-end rot, Phytophthora root rot, sun blotch, algal leaf spot, powdery mildew, kanker bakteri. Hama utama: Helopeltis, kutu putih, Polyphagous Shot Hole Borer dipantau.',
  },
  {
    no: '06',
    crop: 'Jeruk',
    latin: 'Citrus reticulata, sinensis, maxima, hystrix',
    family: 'Rutaceae',
    diseasesCount: 12,
    detail:
      'HLB / CVPD (Candidatus Liberibacter), citrus canker, greasy spot, kudis, melanose, anthracnose, Phytophthora foot rot, tristeza CTV, psorosis, bercak hitam, busuk pasca-panen. Vektor utama: Diaphorina citri.',
  },
  {
    no: '07',
    crop: 'Kopi',
    latin: 'Coffea arabica & Coffea canephora',
    family: 'Rubiaceae',
    diseasesCount: 11,
    detail:
      'Karat daun Hemileia, Cercospora brown eye, anthracnose, pink disease, algal leaf spot, sooty mold, bacterial blight. Hama: PBKo Hypothenemus hampei, stem borer Zeuzera, Coccus viridis, tungau merah.',
  },
];

export function CoverageCatalog() {
  const { ref, revealed } = useReveal<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      id="cakupan"
      className={styles.section}
      data-revealed={revealed || undefined}
      aria-labelledby="cakupan-title"
    >
      <div className={`page ${styles.layout}`}>
        <header className={styles.head}>
          <p className="label">Cakupan</p>
          <h2 id="cakupan-title" className={styles.title}>
            Tujuh entri sudah ditandatangani penyuluh<span className={styles.period}>.</span>
          </h2>
          <p className={styles.lede}>
            Setiap entri disusun dari literatur Indonesia, ditinjau silang dengan Balitsa, Balitjestro, Puslitkoka, dan Balitbu Tropika, lalu diuji ulang pada kasus lapangan. Daftar gejala visual, foto referensi, dan keterbatasan model dimuat di catatan metode.
          </p>
        </header>

        <ol className={styles.plates}>
          {plates.map((p, i) => (
            <li
              key={p.no}
              className={styles.plate}
              style={{ '--plate-i': i } as React.CSSProperties}
            >
              <span className={`mono ${styles.plateNo}`}>Pl. {p.no}</span>
              <div className={styles.plateMain}>
                <div className={styles.plateHead}>
                  <h3 className={styles.plateTitle}>
                    {p.crop}{' '}
                    <em className={styles.plateLatin}>{p.latin}</em>
                  </h3>
                  <span className={styles.plateLeader} aria-hidden="true" />
                  <span className={`mono ${styles.plateMeta}`}>
                    {p.diseasesCount} penyakit
                  </span>
                </div>
                <p className={styles.plateBody}>
                  <span className={`label-mono ${styles.plateFamily}`}>
                    {p.family}
                  </span>
                  <span className={styles.plateBodyText}>{p.detail}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.footnote}>
          <span className="mono">Edisi v0.3</span> mencakup{' '}
          <span className="mono">31</span> spesies dalam basis pelatihan model.
          Tujuh entri di atas sudah ditinjau lengkap dengan tabel gejala dan
          batasan. Sisanya didokumentasikan ringkas di catatan metode dan akan
          diangkat ke entri penuh pada edisi mendatang.
        </p>
      </div>
    </section>
  );
}
