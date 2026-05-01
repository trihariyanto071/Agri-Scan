# Agri-Scan Research

Dokumentasi domain knowledge yang menjadi dasar Agri-Scan: profil tanaman, penyakit, hama, defisiensi nutrisi, kondisi abiotik, dan tantangan computer vision spesifik per crop. Riset ini bukan kumpulan textbook, melainkan kompilasi *Indonesia-pertama* yang ditujukan untuk:

1. **Mendefinisikan target deteksi** model v1.x: kelas penyakit/hama mana yang harus dicakup, mana yang sengaja tidak (karena tidak image-detectable atau tidak relevan Indonesia).
2. **Memandu data collection**: di mana dataset publik cukup, di mana harus kolaborasi lokal (Balitsa, Balitjestro, Puslitkoka, Balitbu, IPB, BRIN, UGM).
3. **Mendukung calibrated honesty UI**: tiap penyakit punya catatan "confusable diseases" yang harus tampil di hasil scan supaya petani tidak salah tindakan.
4. **Menjadi sumber sample data** untuk demo dan testing aplikasi (`apps/web/src/data/samples.ts` saat ini hanya cover 4 dari 7 crop).

## Indeks crop

| Crop | File | Famili | Cakupan utama | Kata | Sumber |
| --- | --- | --- | --- | --: | --: |
| Cabai | [crops/cabai.md](crops/cabai.md) | Solanaceae | 9 penyakit, hama Thrips parvispinus & Bemisia, virus kuning | 4.244 | 14 |
| Tomat | [crops/tomat.md](crops/tomat.md) | Solanaceae | 10 penyakit, status Tuta absoluta, TYLCV | 4.502 | 14 |
| Kembang kol | [crops/kembang-kol.md](crops/kembang-kol.md) | Brassicaceae | 8 penyakit + brown bead, akar gada Tomohon | 4.819 | 14 |
| Sawi | [crops/sawi.md](crops/sawi.md) | Brassicaceae | 9 penyakit, 4 varian (caisim/pakcoy/sawi putih/sawi pahit) | 4.445 | 14 |
| Alpukat | [crops/alpukat.md](crops/alpukat.md) | Lauraceae | 9 penyakit (anthracnose, Phytophthora, Cephaleuros), Helopeltis, ASBVd | 4.873 | 28 |
| Jeruk | [crops/jeruk.md](crops/jeruk.md) | Rutaceae | 12 penyakit (HLB sentral), Diaphorina, citrus canker | 4.876 | 22 |
| Kopi | [crops/kopi.md](crops/kopi.md) | Rubiaceae | 11 penyakit (karat, Cercospora), PBKo Hypothenemus | 3.899 | 22 |

**Total**: ~31.700 kata domain knowledge, ~70 penyakit + 30 hama dicover, 128 sumber.

## Konvensi dokumen

Setiap file crop mengikuti struktur 10 bagian:

1. Profil & relevansi Indonesia
2. Varietas yang umum ditanam petani
3. Penyakit utama image-detectable (struktur per penyakit: patogen, gejala visual, stadia rentan, confusable, pemicu Indonesia, pengendalian, severity)
4. Hama image-detectable
5. Defisiensi nutrisi (yang sering misclassified sebagai penyakit)
6. Kondisi abiotik
7. Phenology / stadia tanaman
8. Tantangan khusus untuk computer vision
9. Dataset terbuka relevan
10. Sumber referensi

**Frontmatter wajib**: `crop`, `latin`, `family`, `indonesia_relevance`, `key_growing_regions`, `phenology_stages_for_scan`, `sources_count`, `last_researched`.

**Bahasa**: prosa Indonesia, istilah teknis (latin patogen, bahan aktif kimia, terminologi plant pathology) tetap Latin/Inggris. Tidak ada em-dash dalam prosa per design guideline project.

## Metodologi

Setiap crop diriset oleh agent paralel dengan akses `WebSearch` + `WebFetch`. Sumber prioritas:

- **Indonesia**: Balitsa, Balitbu Tropika Solok, Balitjestro Tlekung, Puslitkoka/ICCRI Jember, BRIN, BPS, Cybex Kementan, jurnal IPB (Fitopatologi Indonesia, JFITI, Hortikultura Indonesia), UGM, UB, USU, UNSRAT.
- **Internasional**: CABI Compendium, FAO, World Vegetable Center (AVRDC), International Coffee Organization, Florida HLB research, APS Plant Disease, Penn State Extension, NC State, UF/IFAS, World Avocado Congress.
- **Dataset**: PlantVillage, PlantDoc, Mendeley plant disease datasets, Kaggle, BRACOL (kopi Brasil), JMuBEN (kopi Kenya), VegNet (Brassica Bangladesh), Tomato-Village, AI Crowd Plant Pathology.

Setiap klaim spesifik (angka prevalensi, ukuran lesi, status invasif hama, varietas spesifik) di-cross-check di minimal 2 sumber. Klaim yang tidak konfirmasi ditandai `(perlu validasi)` dalam dokumen.

## Temuan lintas crop

Beberapa pola muncul di banyak crop dan punya implikasi langsung untuk arsitektur Agri-Scan, bukan hanya satu file:

### 1. Hama invasif yang status Indonesia-nya bergerak cepat

| Hama | Crop | Status Indonesia (per riset 2026-05-01) | Implikasi UI Agri-Scan |
| --- | --- | --- | --- |
| *Thrips parvispinus* | Cabai (utama), Tomat | Endemik, ledakan 2017-2024, penurunan produktivitas 12-74% | Kelas deteksi prioritas tinggi |
| *Tuta absoluta* | Tomat | **Belum** confirmed Indonesia, tapi sudah Laos 2023, Myanmar 2017, Taiwan 2020 | Kelas "leafminer suspect" + flag karantina, saran lapor BPTPH |
| *Stenoma catenifer* | Alpukat | **Belum** confirmed Indonesia | Tidak masuk kelas v1, monitor literatur |
| *Polyphagous Shot Hole Borer* (Euwallacea) | Alpukat | Status awal di kawasan, perlu cek terbaru | Flag warning, butuh foto batang bukan daun |

Hama invasif menuntut UI behavior berbeda dari hama endemik: bukan sekadar "diagnosa & saran tindakan" tapi "diagnosa, peringatan karantina, instruksi lapor pemerintah". Brand "calibrated honesty" Agri-Scan diuji di sini.

### 2. Penyakit image-only sulit (bukan kelemahan model, tapi keterbatasan modalitas)

Beberapa penyakit yang penting secara ekonomi memang sulit didiagnosa dari foto daun saja. Model harus jujur soal ini:

- **Phytophthora root rot pada alpukat**: penyakit terbesar global, gejala daun (menguning, dieback) nonspesifik, butuh konteks akar. Foto daun saja akan miss.
- **HLB pada jeruk awal**: blotchy mottle asimetris adalah ciri pembeda dari defisiensi Zn/Mn yang simetris, tapi pada tahap awal hampir mirip. Konfirmasi PCR tetap standar emas.
- **PBKo (Hypothenemus hampei) pada kopi**: lubang ~1 mm di pangkal ceri, hampir tidak terlihat di kamera HP standar.
- **Akar gada (Plasmodiophora) pada Brassicaceae**: gejala daun layu menguning, tapi penyebab di akar (umbi gada). Diagnosis butuh cabut tanaman.
- **Layu bakteri Ralstonia / layu Fusarium**: gejala daun mirip, pembedaan butuh batang dipotong (cek streaming bakteri di air).

**Implikasi**: hasil scan harus kasih confidence rendah dan suggest "perlu konfirmasi tambahan: foto akar / lab / dst" daripada memaksa klasifikasi.

### 3. Konfusi penyakit vs defisiensi nutrisi

Pola universal di hampir semua crop. Beberapa pasangan kunci yang harus model "tahu":

- **Tomat & Cabai**: blossom-end rot (defisiensi Ca lokal) sering dikira busuk patogen.
- **Jeruk**: defisiensi Zn/Mn simetris vs HLB asimetris.
- **Kembang kol**: whiptail (defisiensi Mo) di tanah masam dataran tinggi sering dikira virus.
- **Kembang kol & Sawi putih**: tipburn (defisiensi Ca lokal akibat fluktuasi air) sering dikira bakteri, petani semprot bakterisida tembaga sia-sia.
- **Kopi**: defisiensi K (margin scorching) vs karat awal (bercak klorotik).
- **Alpukat**: tip burn akibat salinitas Cl/Na sering dikira penyakit.

Solusi: kelas "defisiensi nutrisi" sebagai kelas terpisah dari "penyakit", bukan diabaikan. Brand-nya tetap jujur: "kemungkinan defisiensi Ca, bukan penyakit; konfirmasi dengan pola distribusi gejala".

### 4. Confusable disease pairs (perlu dataset yang fokus)

Pasangan yang gejala awalnya sangat mirip:

- Anthracnose (*Colletotrichum*) vs Cercospora pada cabai
- Early blight (*Alternaria solani*) vs Septoria pada tomat
- Karat (*Hemileia*) awal vs Cercospora kopi awal
- Anthracnose vs Scab pada alpukat
- Citrus scab vs Melanose pada jeruk

Model harus dilatih dengan dataset yang khusus include kasus borderline, bukan hanya gejala "khas tahap lanjut". Konsekuensi: dataset Indonesia harus mencakup foto stadia awal, bukan hanya gejala matang.

### 5. UI prompt: minta foto sisi yang tepat

Beberapa diagnosa butuh sisi spesifik daun atau bagian tanaman:

- **Karat kopi (Hemileia)**: spora oranye di permukaan **bawah** daun, bukan atas.
- **Downy mildew Brassicaceae**: bercak kuning di **atas**, beludru abu-abu di **bawah**.
- **Greasy spot jeruk**: bercak minyak di **bawah** daun.
- **PBKo kopi**: lubang di pangkal **ceri**, bukan daun.
- **Akar gada Brassicaceae**: butuh foto **akar** yang dicabut.
- **Citrus canker**: gejala terbaik dari **buah & ranting**, bukan daun.
- **Phytophthora alpukat**: butuh foto **akar / batang**.

UI Agri-Scan harus prompt petani untuk foto bagian yang tepat berdasarkan crop & gejala awal yang dipilih. Tidak cukup "ambil foto daun".

## Gap dataset (prioritas data collection)

Audit dataset publik per crop:

| Crop | Dataset Indonesia-spesifik tersedia | Gap utama |
| --- | --- | --- |
| Cabai | Hampir tidak ada | Cabai keriting/rawit (PlantVillage hanya bell pepper), virus kuning, Thrips parvispinus, antraknosa Indonesia |
| Tomat | PlantVillage tomato (lab condition) | TYLCV strain Indonesia, Tuta absoluta (preventif), buckeye rot |
| Kembang kol | VegNet Bangladesh (3 kelas) | Whiptail, brown curd, akar gada, Plutella |
| Sawi | Tidak ada | Pakcoy hidroponik, klasifikasi varian sawi |
| Alpukat | Tidak ada (PlantVillage tidak punya alpukat) | Semua: varietas Indonesia, Helopeltis, Cephaleuros |
| Jeruk | Sebagian (CRDF, Florida HLB) | Siam, Keprok lokal, Pomelo Indonesia |
| Kopi | BRACOL (Brasil), JMuBEN (Kenya) | Klon Puslitkoka (BP-series, Sigararutang, Andungsari, Komasti), Cercospora Indonesia |

**Kesimpulan**: dataset publik internasional bisa jadi pretrain base, tapi Indonesia-specific finetuning **wajib** untuk akurasi production. Mitra prioritas:

- Balitsa Lembang (cabai, tomat, kembang kol, sawi)
- Balitjestro Tlekung Batu (jeruk, HLB calibration)
- Puslitkoka/ICCRI Jember (kopi, klon Indonesia)
- Balitbu Tropika Solok (alpukat, varietas ekspor)
- IPB, UGM, UB, USU jurusan Hama Penyakit Tanaman (akademik)

## Implikasi untuk Agri-Scan

### Untuk web demo (`apps/web/src/data/samples.ts`)

Saat ini sample mencakup: Cabai (anthracnose), Padi (blas leher), Kopi (karat), Tomat (sehat). Padi tidak masuk target riset awal. Sample tambahan yang sesuai temuan riset:

- Tomat: **Early blight** (lebih edukatif daripada baseline sehat) atau **TYLCV**
- Kembang kol / sawi: **Black rot** (gejala V-shape kuning sangat khas)
- Alpukat: **Anthracnose buah** atau **Cephaleuros leaf spot**
- Jeruk: **HLB** (kasus paling penting di Indonesia, calibrated honesty showcase)
- Kopi: **Cercospora** (pelengkap karat yang sudah ada)

### Untuk model architecture v1

Kelas deteksi minimum (target produksi):

- ~70 penyakit + ~30 hama image-detectable (lihat per file crop)
- 5-7 kategori defisiensi nutrisi (sebagai kelas terpisah)
- 3-4 kategori abiotik (sunscald, tipburn, fitotoksisitas, kekeringan)
- Per-crop classifier varietas (cabai, jeruk, alpukat, kopi punya banyak varietas image-distinguishable)
- Status "uncertain / butuh konfirmasi tambahan" sebagai output sah, bukan fallback

### Untuk UI

- Per crop, prompt foto bagian spesifik (atas/bawah daun, buah, ranting, akar tergantung gejala)
- Hasil scan menampilkan "confusable diseases" yang gejalanya mirip
- Flag karantina untuk hama/penyakit invasif (Tuta, citrus canker, ASBVd)
- Confidence rendah → tampilkan "perlu konfirmasi" path, bukan klasifikasi paksa

### Untuk roadmap data collection

1. Q3 2026: kerjasama Balitsa untuk dataset cabai (Thrips, virus kuning, anthracnose)
2. Q4 2026: kerjasama Balitjestro untuk dataset jeruk (HLB di varietas Siam/Keprok)
3. Q1 2027: kerjasama Puslitkoka untuk dataset kopi klon Indonesia
4. Mulai field photo collection paralel dengan kelompok tani di sentra produksi

## Status & next steps

Riset ini adalah **iterasi 1**. Update direncanakan saat:

- Status hama invasif berubah (Tuta absoluta confirmed Indonesia, ras Hemileia baru, dll)
- Klon/varietas baru rilis dari pusat penelitian Indonesia
- Dataset publik baru muncul
- Field validation dari kelompok tani mengoreksi klaim riset

**Kontribusi**: PR dengan source baru, koreksi klaim, atau crop tambahan disambut. Setiap update file crop wajib update `last_researched` dan `sources_count` di frontmatter.

Riset selanjutnya yang masuk pertimbangan (belum mulai):

- Padi (sudah ada di samples.ts demo, perlu file riset lengkap)
- Bawang merah (komoditas inflasi penting Indonesia)
- Mangga (ekspor, hama lalat buah Bactrocera)
- Cokelat / kakao (komoditas ekspor, sister crop kopi)
- Pisang (Fusarium TR4, ancaman global)
