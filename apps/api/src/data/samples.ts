/**
 * Mock catalog mirroring `apps/web/src/data/samples.ts`. Duplicated on
 * purpose for now: the API and the web client both ship enough samples to
 * run the demo independently. When a `packages/shared` workspace lands,
 * lift this and the web copy into it and have both import.
 *
 * Schema: a subset of the web's Sample type. The web carries SVG path
 * data for rendering; the API only needs the inference-shaped fields
 * (classification, confidence, severity, actions, limit). Web client
 * keeps its own SVG paths and merges by id when displaying API results.
 */

export type Severity = 'healthy' | 'infected' | 'uncertain';

export interface ApiSample {
  id: string;
  crop: string;
  cropLatin: string;
  classification: string;
  scientific: string;
  confidence: number;
  severity: Severity;
  actions: string[];
  limit: string;
}

export const samples: ApiSample[] = [
  {
    id: 'cabai-anthracnose',
    crop: 'Cabai',
    cropLatin: 'Capsicum annuum',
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
    classification: 'Anthracnose buah',
    scientific: 'Colletotrichum gloeosporioides',
    confidence: 0.8,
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

export function findSample(id: string): ApiSample | undefined {
  return samples.find((s) => s.id === id);
}
