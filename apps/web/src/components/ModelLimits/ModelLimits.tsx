import { useReveal } from '../../hooks/useReveal';
import styles from './ModelLimits.module.css';

interface Limit {
  no: string;
  title: string;
  body: string;
}

const limits: Limit[] = [
  {
    no: '01',
    title: 'Cahaya rendah dan daun basah',
    body: 'Model dilatih pada cahaya difus, jarak 20 sampai 30 cm, daun kering. Foto malam, golden hour, atau setelah hujan deras menurunkan akurasi 10 sampai 25 persen tergantung patogen. Tunggu daun kering, gunakan naungan tipis bila matahari terlalu keras.',
  },
  {
    no: '02',
    title: 'Hama berukuran di bawah dua milimeter',
    body: 'Diaphorina citri (vektor HLB jeruk), Thrips parvispinus, kutu kebul, dan penggerek buah kopi PBKo terlalu kecil untuk kamera HP standar pada jarak normal. Pakai lensa makro atau klip lensa eksternal kalau perlu identifikasi vektor.',
  },
  {
    no: '03',
    title: 'Penyakit akar dan soil-borne',
    body: 'Phytophthora root rot pada alpukat, akar gada Plasmodiophora pada Brassicaceae, layu Ralstonia dan Fusarium memunculkan gejala daun yang nonspesifik. Diagnosis dari foto daun saja tidak cukup, butuh pemeriksaan akar dan batang langsung.',
  },
  {
    no: '04',
    title: 'HLB jeruk pada tahap awal',
    body: 'Blotchy mottle asimetris adalah penanda HLB. Defisiensi Zn dan Mn menghasilkan mottle yang simetris pada vena daun. Pada tahap awal sebelum gejala matang, model menurunkan keyakinan dan menyarankan konfirmasi PCR sebelum eradikasi pohon.',
  },
  {
    no: '05',
    title: 'Hama invasif tanpa konfirmasi resmi Indonesia',
    body: 'Tuta absoluta penggorek tomat dan Stenoma catenifer penggerek alpukat belum dikonfirmasi resmi di Indonesia per 2026, meski sudah hadir di negara tetangga. Model menandai gejala mirip sebagai kandidat karantina dan meminta lapor BPTPH, bukan diagnosis pasti.',
  },
  {
    no: '06',
    title: 'Varietas dan klon di luar dataset latih',
    body: 'Cakupan utama: cabai keriting dan rawit Indonesia, klon BP Robusta, Arabica heritage Sigararutang, Andungsari, Komasti, jeruk Siam dan Keprok lokal. Performa pada Hass alpukat baru, Robusta klon non-BP, atau cultivar luar negeri turun. Setiap rilis model mencantumkan akurasi per kelas.',
  },
];

export function ModelLimits() {
  const { ref, revealed } = useReveal<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      id="batasan"
      className={styles.section}
      data-revealed={revealed || undefined}
      aria-labelledby="batasan-title"
    >
      <div className={`page ${styles.layout}`}>
        <header className={styles.head}>
          <p className="label">Batasan</p>
          <h2 id="batasan-title" className={styles.title}>
            Yang Agri-Scan belum bisa baca<span className={styles.period}>.</span>
          </h2>
          <p className={styles.lede}>
            Setiap rilis model dilampirkan dengan addendum: kondisi yang membuat
            akurasi turun, kasus yang sengaja tidak dicover, situasi yang harus
            dikonfirmasi laboratorium. Daftar ini bukan kelemahan yang
            disembunyikan, melainkan instruksi pemakaian.
          </p>
        </header>

        <ol className={styles.limits}>
          {limits.map((lim, i) => (
            <li
              key={lim.no}
              className={styles.limit}
              style={{ '--limit-i': i } as React.CSSProperties}
            >
              <span className={`mono ${styles.limitNo}`}>{lim.no}</span>
              <div className={styles.limitMain}>
                <h3 className={styles.limitTitle}>{lim.title}</h3>
                <p className={styles.limitBody}>{lim.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.footer}>
          <span className="mono">Catatan</span> · daftar ini bertambah seiring
          model belajar dan kelas baru ditambahkan. Ikuti edisi terbaru di
          catatan metode atau berlangganan ringkasan kuartalan.
        </p>
      </div>
    </section>
  );
}
