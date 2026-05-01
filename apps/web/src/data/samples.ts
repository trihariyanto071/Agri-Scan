export type Severity = 'healthy' | 'infected' | 'uncertain';

export interface LesionMark {
  cx: number;
  cy: number;
  r: number;
  tone: 'rust' | 'sulphur' | 'moss';
}

export interface SampleColors {
  /** Gradient stop 0% on the leaf/fruit fill. Defaults to leaf green per severity. */
  light?: string;
  /** Gradient stop 100% on the leaf/fruit fill. Defaults to leaf green per severity. */
  dark?: string;
  /** Outline stroke around the leaf/fruit silhouette. Defaults to dark leaf green. */
  stroke?: string;
}

export interface Sample {
  id: string;
  crop: string;
  cropLatin: string;
  /** Compact path for a 32x32 chip glyph viewBox. */
  chipGlyph: string;
  /** Larger silhouette path, viewBox 0 0 240 180 (used in result preview). */
  leafPath: string;
  /**
   * 'leaf' renders midrib + venation. 'fruit' renders smooth fruit body without veins.
   * Default 'leaf'.
   */
  subjectKind?: 'leaf' | 'fruit';
  /** Optional palette override for the silhouette. Curd & citrus need cream / orange tones. */
  colors?: SampleColors;
  lesions: LesionMark[];
  classification: string;
  scientific: string;
  confidence: number;
  severity: Severity;
  actions: string[];
  limit: string;
}

export const samples: Sample[] = [
  {
    id: 'cabai-anthracnose',
    crop: 'Cabai',
    cropLatin: 'Capsicum annuum',
    chipGlyph:
      'M16 3 C 9 6 5 12 5 18 C 5 24 10 29 16 29 C 22 29 27 24 27 18 C 27 12 23 6 16 3 Z',
    leafPath:
      'M120 14 C 60 30 26 64 26 100 C 26 138 64 168 120 168 C 176 168 214 138 214 100 C 214 64 180 30 120 14 Z',
    subjectKind: 'leaf',
    lesions: [
      { cx: 78, cy: 60, r: 9, tone: 'rust' },
      { cx: 95, cy: 100, r: 6, tone: 'rust' },
      { cx: 150, cy: 78, r: 11, tone: 'rust' },
      { cx: 168, cy: 130, r: 7, tone: 'sulphur' },
    ],
    classification: 'Anthracnose',
    scientific: 'Colletotrichum spp.',
    confidence: 0.78,
    severity: 'infected',
    actions: [
      'Pangkas dan bakar daun atau buah terinfeksi, jangan dikompos.',
      'Semprot fungisida tembaga atau mankozeb tiap 7 hari, 2 sampai 3 siklus.',
      'Hindari penyiraman dari atas, jaga jarak antar tanaman 50 cm.',
      'Pantau ulang dalam 14 hari.',
    ],
    limit:
      'Akurasi tertinggi pada cahaya difus, jarak 20 sampai 30 cm. Pada tahap awal sulit dibedakan dari bercak Cercospora capsici. Pembeda: anthracnose lebih sering pada buah masak dengan bercak cekung dan masa spora oranye.',
  },
  {
    id: 'tomat-early-blight',
    crop: 'Tomat',
    cropLatin: 'Solanum lycopersicum',
    chipGlyph:
      'M16 3 L 22 9 L 28 8 L 26 14 L 30 18 L 24 21 L 24 28 L 16 25 L 8 28 L 8 21 L 2 18 L 6 14 L 4 8 L 10 9 Z',
    leafPath:
      'M 120 8 C 95 16 70 38 60 70 C 48 92 48 116 60 138 C 75 162 96 172 120 172 C 144 172 165 162 180 138 C 192 116 192 92 180 70 C 170 38 145 16 120 8 Z',
    subjectKind: 'leaf',
    lesions: [
      { cx: 88, cy: 130, r: 11, tone: 'rust' },
      { cx: 130, cy: 142, r: 9, tone: 'rust' },
      { cx: 158, cy: 108, r: 10, tone: 'rust' },
      { cx: 86, cy: 96, r: 7, tone: 'rust' },
    ],
    classification: 'Early blight',
    scientific: 'Alternaria solani',
    confidence: 0.85,
    severity: 'infected',
    actions: [
      'Pangkas daun bawah terinfeksi, mulai dari yang paling tua.',
      'Pasang mulsa plastik atau jerami untuk mencegah percikan tanah ke daun.',
      'Aplikasi fungisida mankozeb, klorotalonil, atau azoksistrobin tiap 7 hari, rotasi mode kerja.',
      'Untuk musim berikutnya, pertimbangkan varietas yang lebih tahan blight seperti Mountain Magic.',
    ],
    limit:
      'Bercak concentric ring pada early blight bisa keliru dengan Septoria leaf spot pada tahap awal. Pembeda: Septoria umumnya bercak lebih kecil 1 sampai 3 mm dengan pycnidia hitam di tengah. Early blight muncul pada daun bawah lebih dahulu, Septoria menyebar lebih cepat ke seluruh daun.',
  },
  {
    id: 'kembang-kol-sehat',
    crop: 'Kembang kol',
    cropLatin: 'Brassica oleracea var. botrytis',
    chipGlyph:
      'M 16 4 C 11 4 8 7 8 11 C 5 11 3 13 3 16 C 3 19 5 21 8 21 C 8 23 9 25 11 26 C 11 28 13 28 16 28 C 19 28 21 28 21 26 C 23 25 24 23 24 21 C 27 21 29 19 29 16 C 29 13 27 11 24 11 C 24 7 21 4 16 4 Z',
    leafPath:
      'M 120 26 C 100 26 90 36 90 50 C 75 50 64 60 64 76 C 50 80 42 92 42 110 C 42 130 60 144 84 146 C 88 158 102 168 120 168 C 138 168 152 158 156 146 C 180 144 198 130 198 110 C 198 92 190 80 176 76 C 176 60 165 50 150 50 C 150 36 140 26 120 26 Z',
    subjectKind: 'leaf',
    colors: {
      light: 'oklch(0.94 0.010 88)',
      dark: 'oklch(0.84 0.012 88)',
      stroke: 'oklch(0.52 0.014 88)',
    },
    lesions: [],
    classification: 'Tidak terdeteksi infeksi',
    scientific: 'curd intact, baseline',
    confidence: 0.93,
    severity: 'healthy',
    actions: [
      'Pertahankan jadwal pengairan teratur, hindari fluktuasi air yang memicu tipburn.',
      'Periksa rutin tiap 5 hari, terutama pagi hari sebelum embun mengering.',
      'Dokumentasikan curd ini sebagai baseline pembanding panen.',
      'Lanjutkan rotasi tanam minimal tiga musim untuk mencegah akar gada.',
    ],
    limit:
      'Tidak terdeteksi penyakit pada permukaan curd. Bukan jaminan absen: akar gada (Plasmodiophora brassicae) tidak terlihat dari foto kepala bunga, dan defisiensi Boron (whiptail) muncul pada daun, bukan curd. Periksa pangkal batang dan akar secara langsung untuk konfirmasi.',
  },
  {
    id: 'sawi-black-rot',
    crop: 'Sawi',
    cropLatin: 'Brassica rapa var. parachinensis',
    chipGlyph:
      'M 16 4 C 22 4 25 8 25 13 C 27 14 27 18 25 19 C 25 24 22 28 17 28 L 17 30 L 15 30 L 15 28 C 10 28 7 24 7 19 C 5 18 5 14 7 13 C 7 8 10 4 16 4 Z',
    leafPath:
      'M 120 14 C 80 22 48 56 48 100 C 48 138 80 170 116 174 L 116 178 L 124 178 L 124 174 C 160 170 192 138 192 100 C 192 56 160 22 120 14 Z',
    subjectKind: 'leaf',
    lesions: [
      { cx: 56, cy: 60, r: 18, tone: 'sulphur' },
      { cx: 60, cy: 130, r: 16, tone: 'sulphur' },
      { cx: 196, cy: 90, r: 17, tone: 'sulphur' },
    ],
    classification: 'Black rot',
    scientific: 'Xanthomonas campestris pv. campestris',
    confidence: 0.88,
    severity: 'infected',
    actions: [
      'Cabut dan bakar tanaman sakit, jangan dikompos.',
      'Hindari pengairan dari atas, gunakan sistem tetes atau aliran dasar.',
      'Disinfeksi alat pemotong dengan klorin 10% antar tanaman saat panen.',
      'Untuk musim berikutnya, gunakan benih bersertifikat dan rotasi minimal dua musim non-Brassicaceae.',
    ],
    limit:
      'Gejala V-shape kuning dari tepi daun adalah penanda khas Xanthomonas. Stadia awal dapat menyerupai kerusakan air pada tepi daun atau tipburn akibat defisiensi Ca lokal. Aliran getah hitam pada vena daun saat dipotong adalah konfirmasi tambahan untuk infeksi bakteri.',
  },
  {
    id: 'alpukat-anthracnose',
    crop: 'Alpukat',
    cropLatin: 'Persea americana',
    chipGlyph:
      'M 14 3 L 18 3 L 18 6 L 14 6 Z M 16 6 C 11 7 7 11 7 16 C 7 23 11 28 16 28 C 21 28 25 23 25 16 C 25 11 21 7 16 6 Z',
    leafPath:
      'M 116 14 L 124 14 L 124 22 C 154 30 178 60 178 100 C 178 142 152 170 120 170 C 88 170 62 142 62 100 C 62 60 86 30 116 22 Z',
    subjectKind: 'fruit',
    colors: {
      light: 'oklch(0.46 0.07 130)',
      dark: 'oklch(0.30 0.06 128)',
      stroke: 'oklch(0.22 0.04 130)',
    },
    lesions: [
      { cx: 100, cy: 132, r: 13, tone: 'rust' },
      { cx: 142, cy: 138, r: 11, tone: 'rust' },
      { cx: 128, cy: 100, r: 8, tone: 'rust' },
    ],
    classification: 'Anthracnose buah',
    scientific: 'Colletotrichum gloeosporioides',
    confidence: 0.80,
    severity: 'infected',
    actions: [
      'Petik dan musnahkan buah terinfeksi, pisahkan dari buah sehat saat panen.',
      'Kurangi luka panen, gunakan gunting buah, jangan ditarik.',
      'Pasca-panen rendam buah dalam air panas 50 derajat Celsius selama 5 menit untuk menekan inokulum laten.',
      'Aplikasi fungisida tembaga atau azoksistrobin pada fase pembentukan buah dan menjelang panen.',
    ],
    limit:
      'Bercak coklat-hitam cekung pada buah masak juga dapat disebabkan oleh stem-end rot (Lasiodiplodia theobromae). Pembeda: anthracnose dimulai pada kulit di mana saja, stem-end rot dimulai dari pangkal buah dan menjalar ke dalam. Konfirmasi dengan memeriksa daging buah di sekitar bercak.',
  },
  {
    id: 'jeruk-hlb',
    crop: 'Jeruk',
    cropLatin: 'Citrus reticulata',
    chipGlyph:
      'M 14 4 L 18 4 L 18 6 L 14 6 Z M 16 6 C 9 6 4 11 4 17 C 4 23 9 28 16 28 C 23 28 28 23 28 17 C 28 11 23 6 16 6 Z',
    leafPath:
      'M 120 12 C 86 18 56 44 56 86 C 56 132 86 166 120 172 C 154 166 184 132 184 86 C 184 44 154 18 120 12 Z',
    subjectKind: 'leaf',
    lesions: [
      { cx: 86, cy: 70, r: 12, tone: 'sulphur' },
      { cx: 106, cy: 100, r: 10, tone: 'sulphur' },
      { cx: 90, cy: 134, r: 9, tone: 'sulphur' },
      { cx: 116, cy: 60, r: 7, tone: 'sulphur' },
      { cx: 76, cy: 102, r: 6, tone: 'rust' },
      { cx: 158, cy: 110, r: 7, tone: 'sulphur' },
    ],
    classification: 'HLB / CVPD',
    scientific: 'Candidatus Liberibacter asiaticus',
    confidence: 0.66,
    severity: 'uncertain',
    actions: [
      'Konfirmasi dengan PCR di laboratorium fitopatologi sebelum mengambil tindakan eradikasi.',
      'Jika positif, eradikasi pohon dan musnahkan dengan dibakar di lokasi.',
      'Kendalikan vektor Diaphorina citri dengan insektisida sistemik berbasis imidakloprid pada flush daun muda.',
      'Untuk replanting, gunakan bibit bersertifikat bebas HLB dari Balitjestro atau penangkar resmi.',
    ],
    limit:
      'Blotchy mottle asimetris adalah penanda kuat HLB. Defisiensi Zn dan Mn menghasilkan mottle yang simetris pada vena daun, bukan asimetris. Pada tahap awal, model tidak dapat membedakan dengan keyakinan tinggi. Konfirmasi PCR di laboratorium tetap standar emas sebelum eradikasi pohon, tindakan yang tidak bisa dibatalkan.',
  },
  {
    id: 'kopi-karat',
    crop: 'Kopi',
    cropLatin: 'Coffea arabica',
    chipGlyph:
      'M16 4 C 8 6 4 12 4 18 C 4 24 9 28 16 28 C 23 28 28 24 28 18 C 28 12 24 6 16 4 Z',
    leafPath:
      'M120 16 C 56 28 22 60 22 100 C 22 138 62 162 120 168 C 178 162 218 138 218 100 C 218 60 184 28 120 16 Z',
    subjectKind: 'leaf',
    lesions: [
      { cx: 70, cy: 70, r: 10, tone: 'sulphur' },
      { cx: 92, cy: 110, r: 8, tone: 'rust' },
      { cx: 130, cy: 88, r: 12, tone: 'sulphur' },
      { cx: 168, cy: 124, r: 9, tone: 'rust' },
      { cx: 180, cy: 70, r: 7, tone: 'sulphur' },
    ],
    classification: 'Karat daun',
    scientific: 'Hemileia vastatrix',
    confidence: 0.81,
    severity: 'infected',
    actions: [
      'Pangkas cabang dengan defoliasi lebih dari 40%.',
      'Aplikasi fungisida tembaga atau campuran tembaga-mankozeb di awal musim hujan.',
      'Untuk replanting, pertimbangkan klon tahan karat seperti Sigararutang, Andungsari 2K, atau Komasti.',
      'Kurangi naungan padat untuk perbaiki sirkulasi udara dan turunkan kelembapan kanopi.',
    ],
    limit:
      'Gejala karat awal di permukaan atas daun (bercak kuning klorotik) bisa menyerupai defisiensi K atau Mg. Konfirmasi dengan memeriksa permukaan bawah daun: serbuk uredospora oranye adalah penanda kunci. Model dilatih pada Coffea arabica; performa pada Robusta dapat berkurang.',
  },
];

export const modelMeta = {
  version: 'v0.3',
  imagesTrained: 12_450,
  speciesCount: 31,
  lastUpdate: '2026-04-28',
};
