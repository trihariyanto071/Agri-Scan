---
crop: Tomat
latin: Solanum lycopersicum L.
family: Solanaceae
indonesia_relevance: tinggi, komoditas hortikultura strategis kedua setelah cabai dengan produksi 1,15 juta ton 2024, ditanam smallholder di dataran rendah hingga tinggi, sering oversupply musiman
key_growing_regions: [Jawa Barat, Sumatra Utara, Jawa Timur, Jawa Tengah, Bali, Sulawesi Selatan, Bengkulu]
phenology_stages_for_scan: [pembibitan, vegetatif, berbunga, buah hijau, buah masak, pasca-panen]
sources_count: 14
last_researched: 2026-05-01
---

# Tomat (Solanum lycopersicum)

## 1. Profil dan relevansi Indonesia

Tomat adalah komoditas sayuran buah utama Indonesia dengan total produksi 2024 sekitar 1,15 juta ton, naik 0,79 persen dari 2023. Tiga sentra utama: Jawa Barat 264,71 ribu ton (Garut, Bandung, Cianjur), Sumatra Utara 215,66 ribu ton (Karo, Simalungun), dan Jawa Timur 113,24 ribu ton (Magetan, Probolinggo, Malang). Ketiganya menyumbang lebih dari setengah produksi nasional. Puncak panen tipikal Maret dengan luas panen tertinggi sekitar 11,06 ribu hektar.

Tomat ditanam di dua agroekologi utama: dataran tinggi sejuk seperti Karo, Lembang, Garut, Magelang, Dieng, Kintamani yang merupakan sentra tomat sayur dan tomat buah, dan dataran rendah panas seperti Brebes, Probolinggo, Sumbawa Barat yang lebih sering produksi tomat varietas tahan panas seperti Permata. Petani smallholder dengan lahan 0,2 sampai 1 hektar mendominasi rantai produksi. Indonesia sering mengalami fenomena banjir tomat saat panen raya (Juni-Juli) yang menjatuhkan harga ke bawah ongkos produksi, jadi kualitas buah jadi pembeda kunci.

Masalah produksi terbesar yang relevan untuk scanning: kompleks penyakit busuk daun late blight di dataran tinggi, early blight di mana-mana, virus kuning keriting (TYLCV) yang mendorong pemuliaan varietas tahan, layu bakteri Ralstonia di tanah-tanah yang terus-menerus ditanami solanaceae, dan ancaman invasif Tuta absoluta yang sudah berada di "ambang pintu" Asia Tenggara (terdeteksi di Laos 2023, belum dikonfirmasi resmi di Indonesia per 2024 tetapi risiko tinggi).

## 2. Varietas yang umum ditanam petani Indonesia

Petani Indonesia membedakan tomat berdasarkan tipe pasar (sayur untuk dimasak, buah untuk segar, ceri untuk salad) dan habit (determinate vs indeterminate). Berikut varietas yang benar-benar beredar:

- **Servo F1** (Cap Panah Merah, East West Seed Indonesia): generasi terbaru pengganti Tymoti dan Tantyna, klaim tahan virus Gemini (TYLCV), buah bulat lonjong merah, ukuran sedang, indeterminate. Sangat populer di sentra dataran tinggi.
- **Tymoti F1, Tantyna F1, Lentana F1**: pendahulu Servo, masih banyak digunakan di Jawa Tengah dan Bali.
- **Permata F1**: hibrida determinate adaptasi dataran rendah, tahan Fusarium oxysporum ras 0 dan 1, TMV, dan Pseudomonas (Ralstonia) solanacearum, buah bulat merah ukuran sedang.
- **Mirah, 5048, 1927**: galur dengan ketahanan moderat terhadap TYLCV (intensitas serangan 11,85 sampai 18,98 persen pada uji Balitsa).
- **Marta F1, Karina, Lestari**: varietas dataran tinggi populer di Garut dan Karo.
- **Tomat ceri Ratna, Cherry Bomb**: tomat ceri kecil 15 sampai 25 g per buah untuk pasar premium dan hortikultura urban.
- **Tomat Apel atau Tomat Sayur**: morfotype dengan buah bulat keras berkulit tebal untuk pasar tradisional, banyak landrace tanpa nama dagang resmi.
- **Tymoti, Tantyna**: lihat Servo (digantikan), tetap diuji ulang untuk respons cekaman air.
- **Beberapa varietas Bisi, Known-You, Takii**: produk perusahaan benih lain yang juga beredar di Indonesia, varian buah lonjong dan bulat.

Implikasi untuk computer vision: daun tomat semua varietas relatif mirip secara morfologi (bipinnate, terdiri dari leaflet bergerigi), sehingga model lebih bisa generalize antar varietas dibandingkan cabai. Tetapi habit tanaman (determinate yang pendek vs indeterminate yang panjang sampai 2 meter) mempengaruhi sudut pengambilan gambar dan rasio daun-buah dalam frame.

## 3. Penyakit utama image-detectable

### Early blight atau bercak kering (Alternaria solani, kadang Alternaria tomatophila)
- **Patogen**: jamur ascomycete tular tanah dan udara.
- **Gejala visual khas**: bercak coklat tua sampai hitam dengan cincin konsentris jelas (target spot atau bull's eye atau "mata sapi"), diameter 5 sampai 13 mm, dimulai dari daun tua di bawah dan menjalar ke atas. Halo kuning kadang muncul di sekitar lesi. Pada lesi tua kadang terlihat lapisan beludru hitam yang merupakan masa konidia. Pada batang muncul lesi memanjang gelap juga konsentris. Pada buah, bercak cekung hitam dekat kelopak (calyx end) yang terus membesar. Tiap penambahan 1 persen intensitas penyakit dapat mengurangi hasil 1,36 persen.
- **Stadia rentan**: vegetatif lanjut hingga buah matang.
- **Confusable diseases**: Septoria leaf spot (lesinya lebih kecil 1,5 sampai 3 mm, tidak konsentris, ada pycnidia hitam di pusat), late blight awal (lesi water-soaked tanpa cincin, ada sporulasi putih di bawah), bacterial speck (lesi sangat kecil 1 sampai 2 mm hitam tanpa cincin).
- **Pemicu di Indonesia**: hujan rintik panjang, embun pagi, suhu 24 sampai 29 derajat C, kepadatan tanaman tinggi, kelembapan kanopi.
- **Pengendalian**: rotasi 2 sampai 3 tahun, mulsa, pemangkasan daun bawah, fungisida mankozeb, klorotalonil, azoksistrobin, piraclostrobin, tembaga.
- **Severity grading**: persentase area daun terinfeksi dan jumlah cincin konsentris terlihat (lesi muda lebih ringan dari lesi tua dengan cincin jelas).

### Late blight atau busuk daun (Phytophthora infestans)
- **Patogen**: oomycete obligate biotroph, sangat agresif. Galur clonal dengan resistensi terhadap metalaksil (A2 dan EU_13_A2) sudah dilaporkan di Asia.
- **Gejala visual khas**: bercak water-soaked hijau gelap awalnya, cepat membesar 1 sampai 5 cm dalam 24 jam, berubah menjadi coklat ungu sampai hitam, sering mulai dari tepi daun atau ujung. Di sisi bawah daun, pada kondisi lembap, terlihat lapisan tipis berbulu putih (sporulasi dengan sporangium). Batang juga terinfeksi dengan lesi gelap. Pada buah, bercak hijau zaitun sampai coklat keras tidak teratur dengan permukaan kasar bergelombang, sering mulai dari pundak buah (shoulder) karena spora jatuh dari atas. Berbeda dari penyakit lain, late blight tidak melembekkan buah saat kering tetapi menjadi keras dan mumifikasi.
- **Stadia rentan**: semua stadia, paling parah saat kondisi sejuk basah.
- **Confusable diseases**: early blight (lesi konsentris jelas, lebih lokal), bacterial speck (jauh lebih kecil), busuk Botrytis (ada miselium abu-abu, bukan putih halus).
- **Pemicu di Indonesia**: dataran tinggi sejuk dengan kelembapan di atas 90 persen, suhu 12 sampai 18 derajat C optimal sporulasi, pagi berkabut, hujan terus-menerus. Karo, Garut, Lembang, Dieng adalah hotspot.
- **Pengendalian**: varietas tahan jarang ada untuk Indonesia, fungisida sistemik metalaksil-mankozeb, dimetomorf, fluopikolid, siazofamid, mandipropamid, fosetil-Al. Pengendalian preventif dengan mankozeb saat cuaca rentan.
- **Severity grading**: dari kecepatan progresi lesi (24 jam doubling) dan persentase defoliasi.

### Septoria leaf spot (Septoria lycopersici)
- **Patogen**: jamur ascomycete dengan pycnidia khas.
- **Gejala visual khas**: bercak bulat kecil 1,5 sampai 3 mm, pusat abu-abu pucat sampai putih dengan tepi coklat tua tegas dan halo kuning samar. Diagnostik kunci: pada pusat lesi tampak titik-titik hitam kecil (pycnidia) yang adalah tubuh buah aseksual berisi konidia, terlihat sebagai bintik lada hitam. Daun yang banyak terinfeksi menguning, mengering, dan rontok dimulai dari bawah ke atas. Tidak menginfeksi buah secara signifikan, dominan masalah daun.
- **Stadia rentan**: vegetatif hingga generatif.
- **Confusable diseases**: early blight (lesinya lebih besar dan punya cincin konsentris), bacterial spot (halo kuning lebih lebar, tidak ada pycnidia), kerusakan thrips daun (silvery, tidak ada lesi terbatas).
- **Pemicu di Indonesia**: suhu 15 sampai 27 derajat C optimal 25 derajat C, hujan, irigasi siram daun, kanopi rapat. Penyakit serius di dataran menengah.
- **Pengendalian**: sanitasi sisa tanaman, irigasi tetes (bukan sprinkler), klorotalonil, mankozeb, tembaga.
- **Severity grading**: jumlah lesi per daun dan persentase daun yang gugur.

### Layu bakteri (Ralstonia solanacearum, ras 1 biovar 3 dan 4 di Indonesia)
- **Patogen**: bakteri Gram negatif tular tanah.
- **Gejala visual khas**: layu mendadak pada satu atau dua tangkai dahulu, lalu seluruh tanaman dalam 3 sampai 7 hari. Daun masih hijau saat layu (tidak menguning di awal, kontras dengan fusarium), tidak ada lesi daun. Diagnostik lapangan: potong batang dekat permukaan tanah, celup ke air bening dalam gelas. Streaming putih susu (ooze test) dari xilem mengkonfirmasi layu bakteri. Jaringan vaskular coklat tua. Akar membusuk lunak.
- **Stadia rentan**: vegetatif menjelang berbunga paling dramatis.
- **Confusable diseases**: layu fusarium (lambat, daun bawah kuning lebih dahulu, tidak ada streaming), busuk Phytophthora (ada lesi pangkal batang).
- **Pemicu di Indonesia**: tanah tergenang, pH netral, suhu 28 sampai 35 derajat C, monokultur solanaceae bertahun-tahun, nematoda Meloidogyne. Kerugian dapat 100 persen.
- **Pengendalian**: rotasi panjang dengan padi atau jagung, sambung pucuk dengan rootstock terong tahan (Solanum torvum), varietas tahan parsial seperti Permata. Tidak ada bakterisida lapangan yang efektif.
- **Severity grading**: persentase tanaman layu kumulatif per minggu di petak.

### Layu Fusarium (Fusarium oxysporum f.sp. lycopersici, ras 0, 1, 2, 3)
- **Patogen**: jamur tular tanah dengan ras berbeda yang spesifik gen R-gene tomat (I, I-2, I-3 untuk ras 0, 1, 2). Indonesia dominan ras 0 dan 1.
- **Gejala visual khas**: daun tua bawah menguning sepihak (asimetris) lebih dahulu, lalu seluruh tanaman menguning. Daun tua kemudian layu dan mati menggantung di batang sebelum gugur. Tulang daun memucat. Pada batang yang dipotong memanjang dekat pangkal terlihat diskolorasi vaskular coklat sampai kemerahan, lebih jelas dibandingkan layu bakteri. Tidak ada streaming putih saat ditest.
- **Stadia rentan**: vegetatif lanjut hingga berbuah.
- **Confusable diseases**: layu bakteri (cepat, tidak ada kuning awal), Fusarium crown and root rot, Verticillium wilt (jarang di tropis).
- **Pemicu di Indonesia**: tanah asam pH 5 sampai 5,5, suhu 24 sampai 28 derajat C, monokultur. Sangat persisten karena klamidospora bertahan tahunan.
- **Pengendalian**: varietas tahan dengan gen I (Permata punya I dan I-2), Trichoderma, mikoriza, rotasi.
- **Severity grading**: persentase tanaman layu dan ekstensi diskolorasi vaskular.

### Tomato Yellow Leaf Curl Virus (TYLCV) dan kompleks Begomovirus
- **Patogen**: Begomovirus, genus Geminiviridae. Strain Indonesia dominan TYLCV dan strain Asia.
- **Gejala visual khas**: daun pucuk mengeriting ke atas dengan tepi cupping (mangkuk), ukuran daun mengecil drastis, vein clearing menjadi kuning cerah, ruas batang memendek (stunting), tanaman kerdil. Bunga gugur dan buah kecil keriput jika infeksi awal. Berbeda dari mosaik karena tidak ada pola belang hijau muda dan hijau tua, melainkan kuning seragam dengan deformasi.
- **Stadia rentan**: pembibitan dan vegetatif awal kritis. Infeksi setelah berbunga dampaknya minim.
- **Confusable diseases**: kerusakan herbisida 2,4-D (cupping juga tetapi dengan distorsi tulang daun ekstrem), defisiensi Mg (tidak ada cupping atau vein clearing kuning cerah), kerusakan tungau (cupping ke bawah dengan gloss tembaga).
- **Pemicu di Indonesia**: kepadatan kutu kebul Bemisia tabaci, monokultur, varietas rentan. Kerugian hingga 100 persen pada infeksi dini.
- **Pengendalian**: varietas tahan dengan gen Ty-1 sampai Ty-6 (Servo dan beberapa galur Mirah), kelambu insectproof saat pembibitan, pengendalian vektor.
- **Severity grading**: indeks 0 sampai 4 berdasarkan derajat cupping dan stunting.

### Tobacco Mosaic Virus (TMV) dan Tomato Mosaic Virus (ToMV)
- **Patogen**: Tobamovirus, RNA untai tunggal, sangat stabil di luar tanaman (dapat bertahan di alat dan tangan).
- **Gejala visual khas**: pola mosaik daun belang-belang hijau muda dan hijau tua tidak teratur, kadang bercak kuning interveinal, daun mengecil dan deformasi, tanaman tidak begitu kerdil seperti TYLCV. Pada buah dapat muncul bercak kuning atau coklat tidak teratur (internal browning). Tidak ada cupping seperti TYLCV.
- **Stadia rentan**: semua stadia.
- **Confusable diseases**: TYLCV (cupping dan stunting jelas), CMV (mosaik mirip tetapi bisa ada shoestring leaves), defisiensi mikronutrient.
- **Pemicu di Indonesia**: petani perokok yang menularkan via tangan dari rokok (TMV bertahan di daun tembakau kering), alat tidak disanitasi, benih terinfeksi.
- **Pengendalian**: benih bersih, sanitasi tangan dan alat dengan susu skim atau bleach, varietas tahan dengan gen Tm-1 dan Tm-2.
- **Severity grading**: persentase area daun bermosaik.

### Powdery mildew (Leveillula taurica, jarang Oidium neolycopersici)
- **Patogen**: jamur ascomycete obligate biotroph, pada tomat di tropis dominan L. taurica yang endofitik.
- **Gejala visual khas**: bercak putih seperti tepung di permukaan bawah daun (L. taurica) atau permukaan atas (O. neolycopersici), bintik kuning di sisi atas yang berkorelasi dengan koloni di bawah, daun tua menguning dan mengering. Berbeda dari Septoria karena tidak ada pycnidia dan tepung putihnya jelas.
- **Stadia rentan**: vegetatif lanjut.
- **Pemicu di Indonesia**: dataran tinggi dengan suhu 20 sampai 26 derajat C, kelembapan sedang, tanaman ternaungi.
- **Pengendalian**: belerang, miclobutanil, trifloksistrobin, kalium bikarbonat.
- **Severity grading**: persentase area daun berkoloni.

### Bacterial canker (Clavibacter michiganensis subsp. michiganensis)
- **Patogen**: bakteri Gram positif tular benih dan tular tanah.
- **Gejala visual khas**: gejala dimulai sebagai layu sepihak pada satu cabang, daun menggulung, tepi daun menguning lalu coklat dengan perbatasan kuning tegas. Pada batang muncul retakan memanjang dan kanker terbuka, kadang keluar eksudat kuning. Pada buah muncul "bird's eye spot" yaitu bercak kecil putih 3 sampai 6 mm dengan pusat coklat ditengah, sangat khas. Permukaan buah bisa tampak marbled atau jaring.
- **Stadia rentan**: semua stadia, paling sering muncul setelah buah mulai terbentuk.
- **Confusable diseases**: layu fusarium (tidak ada bird's eye), layu bakteri Ralstonia (cepat dan tanpa bercak buah), bacterial spot Xanthomonas (lesi buah lebih besar dan tidak punya pusat coklat tegas).
- **Pemicu di Indonesia**: suhu 24 sampai 32 derajat C, kelembapan tinggi, benih terinfeksi, perlukaan saat pemangkasan. Status Indonesia perlu validasi karena laporan terbatas.
- **Pengendalian**: benih bersertifikat, sanitasi alat dengan bleach 10 persen, tembaga, antibiotik kasugamisin (legalitas tergantung negara).
- **Severity grading**: persentase tanaman dengan kanker batang dan jumlah bird's eye per buah.

### Buckeye rot (Phytophthora nicotianae var. parasitica, P. capsici, P. drechsleri)
- **Patogen**: oomycete tular tanah, berbeda dari P. infestans (late blight).
- **Gejala visual khas**: hanya pada buah yang menyentuh atau dekat tanah, bercak coklat dengan pola cincin konsentris alternasi coklat tua dan coklat muda (mirip mata kerbau atau buckeye), permukaan kulit halus dan basah, lesi cepat membesar. Berbeda dari early blight pada buah karena buckeye selalu di buah bagian bawah dan ada cincin lebih halus, sementara early blight di calyx end.
- **Stadia rentan**: buah hijau dan masak yang menyentuh tanah.
- **Confusable diseases**: late blight pada buah (lesinya keras dan gelap kehijauan, bukan coklat berair), antraknosa buah (lebih sering di tengah buah, dengan acervuli oranye).
- **Pemicu di Indonesia**: hujan terus dengan tanaman tidak diajir, drainase buruk, mulsa kurang. Status spesifik di Indonesia perlu validasi karena laporan langka di literatur lokal.
- **Pengendalian**: ajir untuk mengangkat buah dari tanah, mulsa plastik, klorotalonil, mankozeb, metalaksil.
- **Severity grading**: persentase buah dengan lesi cincin.

## 4. Hama image-detectable

### Tuta absoluta atau tomato leafminer (Phthorimaea absoluta, sebelumnya Tuta absoluta)
- **Latin lengkap**: Phthorimaea absoluta Meyrick (Lepidoptera, Gelechiidae).
- **Status Indonesia**: belum dikonfirmasi resmi terdeteksi di Indonesia per data 2024 (perlu validasi terkini), namun risiko sangat tinggi. Sudah terdeteksi di Myanmar 2017 sampai 2019, Bangladesh 2016, Nepal 2016, Taiwan 2020, dan Laos 2023. WorldVeg dan Kementerian Pertanian melatih petugas karantina untuk mencegah masuk via impor buah segar dan kemasan dari negara terinfestasi. Skenario "kapan, bukan apakah" untuk masuk Indonesia.
- **Gejala kerusakan visual**: terowongan (mining) tidak teratur pada daun yang awalnya transparan kemudian coklat. Larva memakan parenkima mesofil dan meninggalkan epidermis atas dan bawah, menciptakan blotch tipis seperti kantong yang isinya kotoran hitam terlihat dari luar. Pada infestasi berat daun terlihat seperti terbakar. Larva instar 3 sampai 4 menggali ke dalam batang, kuncup, dan buah, meninggalkan lubang masuk kecil dengan kotoran. Buah membusuk dari dalam.
- **Stadia hama yang terlihat**: larva hijau sampai krem dengan kepala coklat, panjang sampai 8 mm, mudah terlihat saat membelah daun. Imago ngengat coklat keperakan kecil 6 sampai 7 mm.
- **Implikasi UI**: Agri-Scan harus punya kelas "tomato leafminer suspect" untuk mining tracks, dengan flag karantina dan saran lapor ke BPTPH terdekat. Ini fitur strategis nasional.

### Helicoverpa armigera atau ulat buah
- **Latin lengkap**: Helicoverpa armigera Hubner (Lepidoptera, Noctuidae).
- **Gejala kerusakan visual**: lubang gerigit melingkar pada buah, larva sering separuh masuk dan separuh keluar. Buah membusuk sekunder. Daun bisa tergigit sobek juga.
- **Stadia hama yang terlihat**: ulat 30 sampai 40 mm panjang, warna bervariasi dari hijau, krem, sampai coklat, dengan garis longitudinal. Imago ngengat coklat keabuan.
- **Catatan Indonesia**: hama umum lintas dataran rendah dan tinggi, polifag (juga cabai dan jagung).

### Spodoptera litura dan S. exigua atau ulat grayak
- **Latin lengkap**: Spodoptera litura Fabricius, Spodoptera exigua Hubner (Lepidoptera, Noctuidae).
- **Gejala kerusakan visual**: ulat muda mengikis epidermis bawah daun meninggalkan jendela transparan, ulat dewasa makan seluruh daun termasuk tulang sampai gundul. Sering serentak berkelompok di awal infestasi karena telur diletakkan dalam massa terselimuti rambut. Kotoran hijau gelap di sekitar daun.
- **Stadia hama yang terlihat**: ulat 25 sampai 45 mm dengan dua titik hitam di sisi punggung tiap segmen, polifag.

### Bemisia tabaci atau kutu kebul
- **Latin lengkap**: Bemisia tabaci Gennadius (Hemiptera, Aleyrodidae).
- **Gejala kerusakan visual**: imago putih kecil 1 mm beterbangan saat tanaman digoyang. Embun madu lengket di permukaan daun dengan jelaga hitam (sooty mold). Daun menguning dan rontok pada infestasi berat. Vektor utama TYLCV dan ToCV (Tomato chlorosis virus). Kerugian via virus jauh lebih besar dari kerusakan langsung.
- **Stadia hama yang terlihat**: nimfa pipih kuning kehijauan menempel di permukaan bawah daun seperti sisik kecil, sulit terlihat tanpa loupe. Pupa lebih bulat dengan bulu di tepi.
- **Catatan Indonesia**: populasi tinggi musim kemarau, resisten banyak insektisida, biotipe Asia I dan MEAM1 dominan.

### Tungau merah dan tungau labah-labah (Tetranychus urticae, T. cinnabarinus, dan kadang Polyphagotarsonemus latus pada tomat)
- **Latin lengkap**: Tetranychus urticae Koch (Acari, Tetranychidae).
- **Gejala kerusakan visual**: bintik-bintik kuning kecil tidak teratur (stippling) di permukaan atas daun yang membentuk pola seperti cipratan, daun tampak pucat keseluruhan, jaring laba-laba halus di permukaan bawah dan ketiak daun pada infestasi berat, daun mengering dan rontok. Tungau merah betina 0,5 mm tampak seperti titik merah bergerak.
- **Stadia hama yang terlihat**: imago dan nimfa di sisi bawah daun, butuh loupe.
- **Catatan Indonesia**: paling sering musim kemarau dan di rumah kasa.

### Liriomyza sativae dan L. huidobrensis atau pengorok daun (jangan dikira Tuta)
- **Latin lengkap**: Liriomyza sativae Blanchard, L. huidobrensis Blanchard (Diptera, Agromyzidae).
- **Gejala kerusakan visual**: terowongan pengorokan berkelok-kelok (serpentine mines) di daun, tipis seperti garis putih, mulai sempit dan membesar mengikuti pertumbuhan larva. Berbeda dari Tuta absoluta yang menciptakan blotch besar tidak beraturan; Liriomyza membuat garis sempit yang khas berliku.
- **Stadia hama yang terlihat**: larva kuning kecil dalam terowongan, imago lalat hitam kuning kecil 2 mm di permukaan daun.
- **Catatan Indonesia**: hama lama yang sudah established, sering disalahkenali sebagai Tuta padahal pola kerusakan beda. UI Agri-Scan perlu pembedaan eksplisit.

## 5. Defisiensi nutrisi yang sering misclassified sebagai penyakit

### Defisiensi kalsium (Ca) dan blossom-end rot
- **Gejala visual khas**: lesi cekung coklat sampai hitam pada ujung buah (sisi blossom), awalnya tampak seperti memar water-soaked, kemudian mengeras dan kulit menebal. Pada tomat lebih sering pada varietas paste atau Roma yang memanjang. Daun masih bisa terlihat sehat.
- **Lokasi**: ujung buah saja.
- **Pembeda dari penyakit**: tidak ada cincin konsentris seperti early blight pada buah, tidak ada miselium seperti late blight, tidak menular antar buah.
- **Pemicu di Indonesia**: irigasi tidak konsisten, pemupukan N atau K berlebih, pH rendah, evaporasi tinggi saat siang.
- **Catatan**: blossom-end rot adalah misdiagnosis paling umum oleh petani yang mengira itu busuk patogen. Salah penanganan: penyemprotan fungisida sia-sia. Solusi tepat: irigasi konsisten dan kalsium foliar (kalsium klorida atau nitrat).

### Defisiensi magnesium (Mg)
- **Gejala visual khas**: klorosis interveinal pada daun tua, area antar tulang daun menguning, tulang daun tetap hijau, pola "Christmas tree" atau "tulang ikan". Daun tua menguning dan rontok dimulai dari bawah. Pada tomat indeterminate gejala bisa muncul di tengah tanaman.
- **Lokasi**: daun tua dulu (Mg mobile).
- **Pembeda dari penyakit**: tidak ada lesi diskret, distribusi simetris kanan-kiri.
- **Pemicu di Indonesia**: tanah asam, K berlebih, kurang dolomit.

### Defisiensi kalium (K)
- **Gejala visual khas**: tepi daun tua mengering coklat (marginal scorch), kadang ada bercak coklat di antara tulang daun, tepi daun keriting ke atas. Buah matang tidak merata dengan pundak hijau (green shoulder atau yellow shoulder).
- **Lokasi**: daun tua dulu.
- **Pembeda dari penyakit**: tidak ada lesi bercak konsentris, distribusi merata di tepi seluruh tanaman.

### Defisiensi nitrogen (N)
- **Gejala visual khas**: seluruh daun terutama bawah menguning pucat seragam, batang ramping ungu kemerahan, pertumbuhan kerdil, buah kecil.
- **Pembeda dari penyakit**: warna kuning seragam, tidak ada bercak.

### Defisiensi besi (Fe)
- **Gejala visual khas**: klorosis interveinal pada daun pucuk muda, tulang daun tetap hijau gelap, tampak seperti jaringan hijau di atas latar kuning pucat sampai putih.
- **Lokasi**: daun muda di pucuk.
- **Pembeda dari Mg**: Mg di daun tua, Fe di daun muda. Pembeda dari TYLCV: tidak ada cupping atau stunting.
- **Pemicu di Indonesia**: tanah alkalin, genangan air, kompetisi Mn.

### Defisiensi boron (B) dan magnesium kompleks
- **Gejala visual khas**: buah retak memanjang, deformasi bunga, pucuk mati. Pada daun tampak rapuh dan tebal.
- **Pembeda dari penyakit**: kerusakan struktural retak, bukan lesi.

## 6. Kondisi abiotik dan gangguan fisik

- **Sunscald pada buah**: bercak putih kekuningan di sisi buah yang terkena matahari langsung setelah daun rontok karena penyakit atau pemangkasan, kulit menjadi tipis dan berkerut seperti kertas saat matang. Mudah dikira early blight pada buah, tetapi sunscald tidak punya cincin konsentris.
- **Heat cracking atau radial cracking**: retakan radial dari tangkai (crown crack) atau konsentris pada pundak buah saat hujan setelah kemarau panjang, akibat ekspansi cepat. Sering memicu infeksi sekunder (busuk Geotrichum atau Rhizopus).
- **Catface**: deformasi buah dengan bekas luka cekung di blossom end karena pollination tidak sempurna pada suhu rendah saat berbunga (di bawah 13 derajat C). Bukan penyakit.
- **Genangan dan asfiksia akar**: layu seperti penyakit tetapi tanpa lesi vaskular, daun bawah kuning cepat. Sering misclassified sebagai layu fusarium atau bakteri.
- **Fitotoksisitas pestisida**: bercak terbakar tidak teratur dengan distribusi searah arah semprot, sering simetris pada satu sisi tanaman.
- **Kerusakan herbisida (drift 2,4-D, glifosat)**: cupping ekstrem dengan tulang daun memanjang seperti tanduk, sangat mirip TYLCV. Pembedaan: 2,4-D drift menyerang tanaman dewasa cepat dan seragam di seluruh tanaman, TYLCV bertahap mulai dari pucuk.
- **Kerusakan dingin (chilling injury)**: pada buah pasca-panen yang disimpan di bawah 10 derajat C, muncul lubang kecil, perubahan warna, dan tekstur menjadi mealy.

## 7. Phenology dan stadia tanaman untuk konteks scan

| Stadia | Umur HST | Penyakit dan hama dominan | Catatan UI |
|---|---|---|---|
| Pembibitan | 0 sampai 30 | Damping-off, kutu kebul awal pembawa TYLCV | Critical untuk virus, perlu kelambu |
| Vegetatif | 30 sampai 60 | TYLCV, layu fusarium awal, early blight bawah | Stadia paling kritis untuk virus dan layu |
| Berbunga | 60 sampai 75 | Early blight, layu bakteri, blossom drop | Catface bisa muncul jika dingin |
| Buah hijau | 75 sampai 95 | Late blight, bacterial canker (bird's eye), Helicoverpa | Late blight di dataran tinggi paling agresif |
| Buah masak | 95 sampai 120 | Early blight buah, BER, sunscald, antraknosa | Banyak gejala buah, BER paling sering |
| Pasca-panen | setelah panen | Botrytis, Rhizopus, Geotrichum, late blight progresif | Penting untuk grading |

UI Agri-Scan idealnya menanyakan stadia tanaman atau lokasi (dataran rendah vs tinggi) untuk mengkalibrasi prior probability. Late blight di Brebes sangat tidak mungkin, sangat mungkin di Karo.

## 8. Tantangan khusus untuk computer vision

- **Variasi morfologi varietas**: daun tomat lebih konsisten antar varietas dibandingkan cabai, tetapi varietas indeterminate vs determinate menghasilkan habit dan rasio daun-buah berbeda. Tomat ceri punya daun lebih kecil dan tipis.
- **Konfusi early-stage gejala**: Septoria, early blight muda, dan bacterial spot semuanya berupa bercak coklat kecil di bawah 5 mm. Pembedaan butuh detail seperti pycnidia hitam (Septoria), cincin konsentris (Alternaria muda kadang belum jelas), atau halo kuning lebar (Xanthomonas).
- **Late blight vs early blight**: keduanya bisa coexist. Late blight menyebar dari tepi dan ujung daun dengan water-soaked, early blight dari tengah daun tua dengan cincin konsentris. Co-infection sangat sering di dataran tinggi musim hujan.
- **Confusing leafminers**: Liriomyza (serpentine) vs Tuta absoluta (blotch) vs kerusakan tetes pestisida (irreguler). Tuta khusus penting karena status karantina.
- **Pencahayaan kebun**: rumah kasa di Karo dan Lembang menyebabkan diffuse light yang berbeda dari kebun terbuka di Brebes. Late blight sporulation putih hanya terlihat saat lembap pagi, hilang siang.
- **Dataset bias**: PlantVillage tomat semua kondisi lab. Tomat lapangan punya banyak daun saling tindih, debu, percikan tanah, dan kadang tag plastik biru-merah yang bisa membingungkan.
- **Co-infection**: TYLCV plus tungau, atau early blight plus late blight, sering muncul bersama. Single-label classifier akan gagal.
- **Tomat indeterminate yang tinggi**: petani sering scan dari bawah (under-canopy) dengan latar belakang daun lain atau langit. Sudut pengambilan sangat berbeda dari dataset PlantVillage (frontal close-up).

## 9. Dataset terbuka relevan untuk training

- **PlantVillage**: 54.303 gambar, kelas tomat mencakup Bacterial spot, Early blight, Late blight, Leaf mold, Septoria leaf spot, Target Spot, Mosaic virus, Yellow Leaf Curl Virus, Two-spotted spider mite, dan healthy. Total 10 kelas tomat sekitar 18.000 gambar. Lisensi CC0 atau MIT. Kekuatan: kelas penyakit utama tomat lengkap. Kelemahan: lab condition, tidak ada Indonesia varietas, tidak ada Tuta absoluta, tidak ada Septoria pycnidia detail, tidak ada bacterial canker bird's eye, kerusakan abiotik nihil.
- **PlantDoc**: 2.482 gambar in-the-wild, ada kelas Tomato Septoria leaf spot, Tomato Early blight, Tomato Late blight, Tomato leaf mold. Ukuran kecil per kelas. Kekuatan: realistis lapangan. Kelemahan: ukuran kecil, tidak Indonesia.
- **Tomato-Village dataset (Bangladesh, 2023)**: 731 gambar lapangan dengan Early Blight, Late Blight, Leaf Mold, Bacterial Spot, Target Spot, dan healthy. Lisensi CC-BY. Kekuatan: lapangan tropis, dekat Indonesia secara agroekologi. Kelemahan: tidak ada TYLCV, tidak ada Tuta, ukuran masih moderat.
- **Kaggle Tomato Leaf Disease Detection (kaustubhb999, ashishmotwani, ahmadzargar)**: berbagai dataset 1.000 sampai 20.000 gambar, banyak yang turunan PlantVillage atau augmentasi.
- **Dataset YOLOv8 tomat**: dataset object detection dengan bounding box, lebih sesuai untuk deployment mobile real-time.
- **PlantSeg (2024)**: dataset segmentasi penyakit tanaman in-the-wild yang lebih besar, kelas tomat termasuk.
- **Dataset Indonesia spesifik untuk tomat**: hampir tidak ada publik. Studi BRIN, Balitsa Lembang, dan IPB punya dataset internal kecil tetapi tidak dirilis. Tomat-Village Bangladesh adalah proxy terbaik secara klimat.
- **Catatan jujur**: coverage TYLCV pada dataset publik sangat tipis di luar PlantVillage lab, dan Tuta absoluta nyaris tidak ada. Untuk Agri-Scan diperlukan koleksi data lapangan Indonesia, idealnya bermitra dengan Balitsa Lembang dan dinas pertanian dataran tinggi (Karo, Garut).

## 10. Sumber referensi

- [Produksi Tanaman Sayuran Menurut Provinsi 2024](https://www.bps.go.id/en/statistics-table/3/ZUhFd1JtZzJWVVpqWTJsV05XTllhVmhRSzFoNFFUMDkjMw==/produksi-tanaman-sayuran-dan-buah-buahan-semusim-menurut-provinsi-dan-jenis-tanaman----2024.html?year=2024) BPS Statistics Indonesia, 2024. Data sentra produksi tomat per provinsi.
- [Buku Angka Tetap Hortikultura 2024](https://hortikultura.pertanian.go.id/wp-content/uploads/2025/08/buku_ATAP_2024.pdf) Direktorat Jenderal Hortikultura, 2025. Data komprehensif tomat dan komoditas lain.
- [RI Banjir Tomat, Siapa Mau Makan?](https://www.cnbcindonesia.com/research/20250707121852-128-646862/ri-banjir-tomat-siapa-mau-makan) CNBC Indonesia, 2025. Konteks oversupply musiman tomat Indonesia.
- [Pengaruh Beberapa Fungisida Terhadap Alternaria solani Penyebab Bercak Kering Tomat](https://jurnalhpt.ub.ac.id/index.php/jhpt/article/view/378) Jurnal HPT Universitas Brawijaya, 2023. Studi lapangan early blight di Indonesia.
- [Late Blight Phytophthora infestans on Tomato in the Tropics](https://www.researchgate.net/publication/248729231_Late_blight_Phytophthora_infestans_on_tomato_in_the_tropics) ResearchGate, jurnal plant pathology tropis. Khusus epidemiologi late blight tropis.
- [Penyakit Layu Bakteri Masih Ancam Petani Tomat](https://ugm.ac.id/id/berita/10002-penyakit-layu-bakteri-masih-ancam-petani-tomat/) Universitas Gadjah Mada, 2023. Status Ralstonia solanacearum di Indonesia.
- [Uji Ketahanan terhadap Tomato Yellow Leaf Curl Virus pada Beberapa Galur Tomat](http://ejurnal.litbang.pertanian.go.id/index.php/jhort/article/view/3382) Jurnal Hortikultura Balitbang Pertanian, Gunaeni dkk. Pemuliaan tomat tahan TYLCV di Balitsa.
- [BRIN Lakukan Survei untuk Pengembangan Tomat Tahan Virus TYLCV](https://sayuran.brmp.pertanian.go.id/berita/brin-lakukan-survei-untuk-pengembangan-tomat-tahan-virus-tylcv) BRMP Sayuran BRIN, 2025. Program pemuliaan terkini.
- [Reducing Risks of an Absoluta Disaster for Tomato Producers in Southeast Asia](https://avrdc.org/reducing-risks-of-an-absoluta-disaster-for-tomato-producers-in-southeast-asia/) World Vegetable Center, 2022. Status karantina Tuta absoluta untuk Indonesia.
- [An Overview of Sustainable Management Strategies for Tuta absoluta](https://www.tandfonline.com/doi/full/10.1080/09670874.2025.2456590) Taylor and Francis International Journal of Pest Management, 2025. Strategi pengelolaan Tuta absoluta global.
- [Mewaspadai Invasi Tuta absoluta ke Kebun Tomat Kita](https://www.serbaserbihama.com/2023/01/ulat-pengorok-daun-tomat-tuta-absoluta.html) Serba Serbi Hama, 2023. Penjelasan teknis Tuta absoluta dalam Bahasa Indonesia (perlu validasi karena blog).
- [Bacterial Canker of Tomato: Revisiting a Global and Economically Damaging Seedborne Pathogen](https://apsjournals.apsnet.org/doi/10.1094/PDIS-08-20-1732-FE) Plant Disease APS Journal, 2021. Tinjauan komprehensif Clavibacter michiganensis.
- [Tomato Septoria Leaf Spot](https://vegpath.plantpath.wisc.edu/diseases/tomato-septoria-leaf-spot/) UW Vegetable Pathology, University of Wisconsin. Diagnosis pycnidia Septoria.
- [Tomato-Village Dataset for End-to-end Tomato Disease Detection](https://dl.acm.org/doi/10.1007/s00530-023-01158-y) Multimedia Systems, 2023. Dataset penyakit tomat lapangan Bangladesh, paling relevan untuk Indonesia secara iklim.
