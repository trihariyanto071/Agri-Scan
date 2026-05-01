# Product

## Register

brand

## Users

Smallholder farmers di Indonesia — petani kebun kecil sampai menengah yang mengelola lahan sendiri (sayur, buah, padi, hortikultura). Konteks pakai utama: di lapangan, via HP Android kelas menengah-bawah, koneksi 4G yang sering naik-turun, kadang sambil tangan kotor. Sebagian akan mengakses landing dari laptop ketika riset awal atau diberitahu penyuluh. Literasi digital bervariasi — dari yang fasih app banking sampai yang baru pertama install app pertanian.

Job-to-be-done: dapat **kepastian cepat** tentang kondisi tanaman mereka — apakah daun ini sakit, apakah buah sudah siap panen, apakah varietas yang ditanam tetangga itu cocok untuk lahan mereka — tanpa harus menunggu kunjungan penyuluh atau menebak dari grup WhatsApp.

Audiens sekunder landing: penyuluh pertanian, mahasiswa agronomi, dan jurnalis/peneliti yang ingin memvalidasi klaim teknis Agri-Scan. Mereka membaca lebih kritis dan menilai kredibilitas dari bagaimana data, akurasi, dan metode dipresentasikan.

## Product Purpose

Agri-Scan adalah **instrumen scan multi-fungsi untuk tanaman** — satu app menangani deteksi penyakit & hama daun, identifikasi varietas, dan estimasi kualitas/kematangan panen. User memilih mode sebelum capture, lalu kamera mobile mengirim gambar ke API inference, hasilnya tampil dengan saran tindakan.

Tiga klien (web, mobile React Native, ESP32 IoT opsional) berbagi satu Express API. Landing page web ini adalah **pintu kepercayaan** — calon pengguna menentukan dalam 30 detik apakah Agri-Scan adalah alat yang serius atau sekadar app gimmick AI.

Sukses landing diukur lewat:
1. Pengunjung memahami apa yang Agri-Scan baca dan apa yang tidak, tanpa harus klik ke halaman lain.
2. Demo scan interaktif di hero meninggalkan kesan "alat ini punya substansi" — bukan ilustrasi, tapi simulasi yang mendekati pengalaman aslinya.
3. Petani yang lihat dari HP tidak merasa landing ini "untuk orang kantoran lain".

## Brand Personality

Tiga kata: **presisi, lapangan, jujur**.

- **Presisi** — Agri-Scan diposisikan sebagai instrumen, bukan asisten. Diction-nya teknis tapi tidak kasar; menyebut nama penyakit lengkap, mencantumkan tingkat keyakinan model, tidak bersembunyi di balik "AI canggih". Voice referensinya lebih dekat ke product page Leica / DJI Agras / Linear changelog daripada brosur SaaS.
- **Lapangan** — bukan presisi steril rak laboratorium. Tipografi & layout boleh tegas, tapi imagery dan copy harus bertanah: foto/komposisi yang terasa pernah dibawa ke kebun, contoh kasus yang spesifik (Cabai keriting daun, Padi blas leher), bahasa yang petani mengerti.
- **Jujur** — sebut keterbatasan. Model salah berapa persen, tidak bekerja di kondisi apa, kapan masih butuh penyuluh manusia. Trust dibangun dari calibrated honesty, bukan klaim 99%.

Ada tegangan produktif antara "scientific precision" dan "smallholder-friendly" — landing harus terasa seperti instrumen yang dipinjamkan ke petani, bukan dashboard enterprise yang dipaksa diturunkan.

## Anti-references

Hindari secara eksplisit:

- **SaaS template kontemporer** — gradient ungu/biru, hero-metric template (big number + small label + supporting stats), 3-card icon grid, "Trusted by" logo strip, dashboard-mockup-on-tilt. Sudah jenuh dan sinyal "produk belum punya identitas".
- **Stock-photo agriculture klise** — petani tersenyum di golden hour, tangan menggenggam tanah, ilustrasi flat leaf-icon hijau-toska, layout brosur Dinas Pertanian / Kementan. Membuat Agri-Scan terasa generik dan paternalistik terhadap audiens yang justru ingin dihormati.
- **Government-portal feel** — banner slider berlapis, headline tebal di atas foto stock, navigasi rakus, palet biru-kuning, blok teks padat tanpa hierarchy. Memicu asosiasi birokratis.
- **AI/ML hype aesthetic** — neon green on black, particle network diagram, glowing node, glitch text, "powered by AI" badge berlebihan. Justru merusak kredibilitas instrumen presisi.

Test cepat: kalau seseorang melihat halaman ini lalu berkata "kayak landing AI startup biasa" atau "kayak situs pemerintah" — gagal.

## Design Principles

1. **Show the instrument, not the marketing.** Hero menunjukkan scan beneran (atau simulasi yang dekat aslinya): gambar daun, output klasifikasi, confidence, saran. Tidak ada hero-metric template, tidak ada dashboard mockup palsu.
2. **Calibrated honesty over confident hype.** Setiap angka, klaim akurasi, atau klaim cakupan disertai konteks (model, dataset, kondisi optimal). Klaim tanpa kualifikasi terasa marketing — klaim dengan limit terasa instrument.
3. **Mobile-first as substance, not adaptation.** Komposisi hero dirancang untuk layar HP 360–414px lebih dahulu; versi desktop adalah ekspansi yang memanfaatkan ruang, bukan layout berbeda yang di-shrink. Performa di 4G sama pentingnya dengan look & feel.
4. **Bertanah, bukan berasap.** Imagery, contoh, dan copy harus spesifik dan kontekstual Indonesia (cabai, padi, jagung, kopi — bukan placeholder generic crops). Tipografi dan komposisi boleh editorial, tapi subject matter harus akrab.
5. **Bilingual readiness as a constraint on copy.** Setiap headline dan label ditulis agar pendek, ringkas, dan bisa diterjemahkan ID↔EN tanpa kehilangan makna. Idiom dihindari. Toggle bahasa belum dibangun di iterasi ini, tapi copy sudah disiapkan.

## Accessibility & Inclusion

- **WCAG 2.1 AA** sebagai baseline: kontras teks ≥ 4.5:1 untuk body, ≥ 3:1 untuk large text dan UI components; semua interactive elements punya focus-visible state yang jelas; navigasi keyboard penuh tanpa trap.
- **Mobile-first performance** sebagai a11y de facto: target Lighthouse Performance ≥ 90 di simulated 4G, hindari blocking JS di hero, image lazy-load di bawah fold pertama, font subset.
- **Bilingual-ready copy**: walaupun toggle ID/EN belum diimplementasi di craft ini, tulis copy agar siap dipisah ke i18n dictionary. Tidak ada string yang di-hardcode di tengah JSX dengan idiom yang sulit diterjemahkan.
- **Reduced motion**: efek atmosferik (parallax, reveal, hover) hormati `prefers-reduced-motion: reduce` — tidak hilangkan informasi, tapi kurangi gerakan dekoratif.
- **Color-independence**: status pada hasil scan (sehat, terinfeksi, tidak yakin) tidak bergantung warna saja — ada label, ikon, atau pola pendukung.
