---
crop: Sawi (keluarga sawi konsumsi daun)
latin: Brassica rapa (parachinensis, chinensis, pekinensis groups) dan Brassica juncea
family: Brassicaceae
indonesia_relevance: tinggi — sawi adalah sayuran daun yang paling luas dibudidayakan di seluruh agroekosistem Indonesia, dari dataran rendah hingga tinggi, oleh smallholder skala kecil maupun produsen hidroponik
key_growing_regions: [seluruh Pulau Jawa terutama Jawa Barat (Cipanas, Lembang, Garut, Bogor), Jawa Tengah (Magelang, Boyolali, Salatiga, Wonosobo), Jawa Timur (Batu, Pasuruan), Sumatera Utara (Karo, Berastagi), Sulawesi Utara (Tomohon), Bali (Bedugul), serta kebun komersial dataran rendah di sekitar Jabodetabek dan kota-kota besar]
phenology_stages_for_scan: [persemaian (0-14 HSS), vegetatif daun (15-25 HST untuk caisim/pakcoy, 30-50 HST untuk sawi putih), pembentukan krop (sawi putih saja, 35-60 HST), siap panen, pasca-panen]
sources_count: 14
last_researched: 2026-05-01
---

# Sawi

## 1. Profil dan relevansi Indonesia

"Sawi" di Indonesia adalah istilah payung untuk beberapa spesies dan varietas Brassicaceae yang ditanam untuk daun. Empat tipe utama yang dipakai petani dan konsumen Indonesia adalah caisim (sawi hijau, *Brassica rapa* var. *parachinensis*), pakcoy atau bok choy (*Brassica rapa* var. *chinensis*), sawi putih atau napa cabbage (*Brassica rapa* var. *pekinensis*), dan sawi pahit atau sawi India (*Brassica juncea*). Secara pasar, caisim dan pakcoy adalah komoditas paling masif karena umur sangat genjah (25-30 hari) dan permintaan harian dari rumah tangga, restoran, dan industri olahan; sawi putih lebih sebagai komoditas musiman dataran tinggi dengan umur panen 50-70 hari; sawi pahit ditanam terbatas untuk pasar etnis dan olahan asin sayur asin.

Geografi produksi: caisim dan pakcoy ditanam di hampir seluruh provinsi karena toleransi suhu luas (16-32 derajat Celsius), dengan sentra paling masif di sabuk hijau Jabodetabek, sentra hortikultura Jawa Tengah dan Jawa Timur, serta semakin meningkat di sistem hidroponik perkotaan. Sawi putih terkonsentrasi di dataran tinggi seperti Cipanas-Cianjur, Lembang, Magelang, Wonosobo, dan Berastagi karena membutuhkan suhu malam dingin untuk pembentukan krop yang baik. Sawi pahit lebih banyak di sentra Jawa Tengah (Boyolali) dan Jawa Timur untuk industri sayur asin.

Masalah produksi yang paling relevan untuk computer-vision scanning meliputi serangan ulat Plutella dan Crocidolomia yang membuat lubang khas, serangan Hellula dan ulat grayak Spodoptera litura, kutu daun yang juga vektor virus, busuk lunak Pectobacterium yang mendominasi pasca-panen, downy mildew yang meledak di musim hujan, Alternaria di musim peralihan, akar gada di sentra dataran tinggi yang sudah lama, tipburn pada sawi putih yang sering keliru dianggap penyakit, dan defisiensi mikronutrien terutama Mo dan Mg.

## 2. Varietas yang umum ditanam petani Indonesia

### Caisim / sawi hijau (*B. rapa* var. *parachinensis*)

- **Tosakan (Cap Panah Merah)**: tanaman tegak, produktif, tidak cepat berbunga (slow bolting), umur panen 25-30 HST, daun lonjong hijau cerah dengan tangkai putih kehijauan ramping memanjang.
- **Shinta**: varietas caisim populer untuk dataran rendah-medium, daun lebar hijau muda.
- **Mei Jin / LV-145**: varietas caisim dataran rendah, batang lebih panjang.

### Pakcoy / sawi sendok (*B. rapa* var. *chinensis*)

- **Nauli F1 (Cap Panah Merah / East West Seed)**: hibrida unggulan, tinggi 22-25 cm, daun hijau segar dengan tangkai tebal dan kokoh berwarna putih kehijauan, umur panen 25-27 HST, potensi hasil 37-40 ton/ha, klaim tahan terhadap busuk hitam dan busuk lunak. Sangat populer di hidroponik.
- **Green Pakcoy / Pakcoy Hijau lokal**: tipe daun dan tangkai sama-sama hijau, lebih kecil.
- **White Pakcoy (sawi sendok putih)**: tangkai daun jelas putih dan tebal seperti sendok, daun lebih bulat hijau gelap. Populer di pasar tradisional.
- **Flamingo F1**: pakcoy hibrida dengan tangkai berwarna kemerahan/ungu, varian premium.

### Sawi putih / petsai / napa cabbage (*B. rapa* var. *pekinensis*)

- **Eikun (Takii Seed)**: hibrida sawi putih populer, krop padat lonjong, daun bagian luar bergelombang.
- **Hanakan / Manoko / Hilton**: varietas sawi putih lain yang umum di sentra dataran tinggi.
- **Tropical Delight / Kingdom 65**: varietas tahan panas relatif untuk dataran menengah.

### Sawi pahit / sawi India / sawi keriting (*B. juncea*)

- **Sawi pahit lokal (open pollinated)**: daun lebar hijau gelap dengan tepi sedikit bergelombang, rasa pedas-pahit. Kultivar lokal banyak di Boyolali dan Magelang.
- **Sawi keriting (B. juncea var. crispifolia)**: daun bergerigi keriting, hijau gelap.
- **Giant Red Mustard / sawi merah**: daun ungu-merah dengan urat hijau, untuk pasar premium dan salad.

### Pembeda visual antar varietas (penting untuk klasifikasi model)

Pada stadia bibit (cotyledon hingga 2-3 daun sejati), keempat tipe sawi sangat sulit dibedakan secara visual: kotiledon berbentuk hati semua, daun sejati awal hijau muda dengan urat halus. Pembeda mulai jelas pada 10-15 HST:

- **Caisim**: tangkai daun panjang ramping, gilig (silindris) putih-hijau, lamina daun lonjong-oval hijau cerah tipis, pertumbuhan tegak terbuka.
- **Pakcoy**: tangkai daun pendek tebal seperti sendok, putih kehijauan atau hijau penuh tergantung varietas, lamina daun bulat sampai oval cekung, pertumbuhan rosette padat.
- **Sawi putih**: pada awal mirip caisim, tetapi setelah 25-30 HST mulai membentuk krop dengan daun-daun saling berhimpit melingkar, daun bagian dalam hijau pucat hingga putih kekuningan dengan tekstur bergelombang dan tepi tidak rata; bagian batang putih lebar dan mengerucut.
- **Sawi pahit (B. juncea)**: lamina daun lebih besar dan tegas hijau gelap, tepi daun bergerigi atau bergelombang, sering ada nuansa keunguan; aroma pedas khas saat dipatahkan. Tangkai daun lebih pendek dan tidak sebening caisim.

Pembedaan caisim vs pakcoy adalah tantangan klasifikasi paling sering karena keduanya genus dan species sama (*B. rapa*) dan banyak varietas hybrid intermediate; pembeda kunci pada 15+ HST adalah rasio panjang tangkai daun:lamina (caisim mendekati 1:1 atau tangkai lebih panjang, pakcoy tangkai jauh lebih pendek).

## 3. Penyakit utama image-detectable

### Busuk lunak / soft rot (*Pectobacterium carotovorum* subsp. *carotovorum*)

- **Patogen**: bakteri *Pectobacterium carotovorum* subsp. *carotovorum* (sin. *Erwinia carotovora*).
- **Gejala visual khas**: lesio basah di tangkai daun atau pangkal krop, jaringan lunak berlendir berwarna abu-coklat dan berbau busuk khas (sulfur asam). Pada sawi putih, bagian dalam krop yang terinfeksi runtuh menjadi massa lendir kuning-coklat dalam 2-3 hari pada suhu hangat. Di pakcoy dan caisim pasca-panen, tangkai daun cepat membusuk dari titik luka.
- **Stadia rentan**: pembentukan krop (sawi putih) dan sepanjang fase vegetatif jika ada luka, terutama pasca-panen.
- **Confusable diseases**: Sclerotinia membentuk miselium kapas putih dan sklerotia hitam yang absent pada soft rot; busuk hitam Xanthomonas kering dan tidak berbau, dengan vena hitam.
- **Pemicu di Indonesia**: musim hujan dengan kelembapan tinggi, luka oleh Crocidolomia atau Plutella, penanganan kasar saat panen, pengangkutan tidak dingin. Riset IPB pada sawi putih mengkonfirmasi patogen ini sebagai penyakit penting.
- **Pengendalian**: hindari luka, panen pagi suhu rendah, sortasi ketat, sanitasi alat panen, bakterisida tembaga, antagonis bakteri filosfer.
- **Severity grading**: ringan (lesio kecil tunggal di daun luar), sedang (>2 daun atau pangkal krop terinfeksi), berat (kepala/batang runtuh, tidak layak jual).

### Busuk hitam / black rot (*Xanthomonas campestris* pv. *campestris*)

- **Patogen**: bakteri *Xanthomonas campestris* pv. *campestris*.
- **Gejala visual khas**: lesio V-shape kuning bermula dari tepi daun menuju tulang utama dengan vena hitam internal akibat kolonisasi pembuluh. Pada sawi putih dan pakcoy, jaringan dalam krop dapat berubah hitam meskipun bagian luar masih segar (busuk vaskular). Pada caisim, daun layu sepihak (one-sided wilting) sering kelihatan terlebih dahulu.
- **Stadia rentan**: vegetatif lanjut hingga pembentukan krop.
- **Confusable diseases**: tipburn (Ca defisiensi) memberikan tepi nekrotik tanpa pola V dan tanpa vena hitam; Alternaria bercak konsentris bulat; defisiensi K bercak tepi simetris tanpa vena hitam.
- **Pemicu di Indonesia**: musim hujan, percikan air, benih tercemar, suhu 25-30 derajat Celsius, varietas rentan tertanam berulang.
- **Pengendalian**: benih bersertifikat, perlakuan air panas 50 derajat Celsius 25 menit, rotasi 2-3 tahun non-Brassica, bakterisida tembaga, drainase. Varietas Nauli F1 diklaim tahan.
- **Severity grading**: ringan (1-3 daun outer dengan lesio V <2 cm), sedang (>30 persen daun atau krop terinfeksi), berat (krop hitam sistemik).

### Embun bulu / downy mildew (*Hyaloperonospora parasitica* / *H. brassicae*)

- **Patogen**: oomycete obligat *Hyaloperonospora parasitica*.
- **Gejala visual khas**: bercak kuning bersudut dibatasi tulang daun di permukaan atas, ukuran 2-15 mm, dengan lapisan beludru abu-abu keunguan halus tepat di balik bercak di permukaan bawah daun. Pada caisim dan pakcoy yang panennya cepat, gejala kadang baru terlihat sesaat sebelum panen sehingga merusak grade. Pada sawi putih, infeksi pada daun luar krop dapat menyebar ke daun dalam saat penyimpanan.
- **Stadia rentan**: bibit sangat fatal (rebah dengan kotiledon kuning), juga vegetatif.
- **Confusable diseases**: defisiensi Mg klorosis interveinal pada daun tua tanpa beludru bawah; Alternaria bercak konsentris coklat-hitam; mosaik virus tanpa bercak terbatas urat.
- **Pemicu di Indonesia**: kabut pagi panjang, suhu 8-16 derajat Celsius (puncak) sampai 24 derajat, kelembapan >90 persen 6-12 jam. Musim hujan dan transisi paling rawan, juga kondensasi greenhouse hidroponik yang ventilasinya kurang.
- **Pengendalian**: ventilasi, jarak tanam, hindari penyiraman sore, fungisida metalaksil-M, dimetomorf, mankozeb, propineb.
- **Severity grading**: ringan (<5 persen daun bercak kecil), sedang (5-25 persen), berat (krop terinfeksi atau bibit roboh).

### Bercak Alternaria / Alternaria leaf spot (*Alternaria brassicae*, *A. brassicicola*)

- **Patogen**: jamur *Alternaria brassicae* dan *A. brassicicola*; di *B. rapa* dan *B. juncea* lebih sering *A. brassicae*.
- **Gejala visual khas**: bercak coklat-hitam bulat dengan cincin konsentris (target spot) dan halo kuning di sekitarnya. Ukuran awal 2-5 mm membesar hingga 15-20 mm pada caisim dan sawi pahit, kadang lebih besar (~25 mm) pada sawi putih. Pusat bercak bisa pecah dan jatuh menimbulkan shothole. Spora hitam beludru pada bercak yang basah pagi.
- **Stadia rentan**: vegetatif pertengahan hingga panen.
- **Confusable diseases**: Cercospora bercak lebih kecil tanpa cincin konsentris jelas; lubang Phyllotreta berukuran lebih kecil bulat tanpa halo; bercak bakteri Pseudomonas lebih kecil bersudut tanpa cincin.
- **Pemicu di Indonesia**: hujan dengan suhu 20-30 derajat Celsius, kelembapan tinggi >87 persen, sporulasi setelah hujan singkat. Tanaman tua dan stres K rentan.
- **Pengendalian**: sanitasi, rotasi, fungisida klorotalonil, mankozeb, iprodion, azoksistrobin, benih sehat (patogen seed-borne).
- **Severity grading**: ringan (1-5 bercak per daun), sedang (>5 bercak atau bercak >1 cm dengan shothole), berat (bercak menyatu, daun nekrotik luas, krop terinfeksi).

### Akar gada / clubroot (*Plasmodiophora brassicae*)

- **Patogen**: protista soil-borne, spora bertahan 17-20 tahun di tanah.
- **Gejala visual khas**: tanaman kerdil, daun layu siang dan pulih sore, daun outer menguning kemudian keunguan akibat antosianin, akar membengkak menjadi gada tidak beraturan. Pada caisim dan pakcoy karena umur sangat pendek, akar gada sering belum kelihatan secara morfologi besar saat panen tetapi pertumbuhan tampak terhambat berat. Pada sawi putih, krop tidak terbentuk normal.
- **Stadia rentan**: bibit hingga vegetatif.
- **Confusable diseases**: layu Fusarium pembuluh menghitam tanpa pembengkakan akar; nematoda puru akar membentuk puru bulat lebih kecil; defisiensi P juga memberikan keunguan tanpa layu siang.
- **Pemicu di Indonesia**: tanah masam pH <6, drainase buruk, rotasi rapat di sentra dataran tinggi (Tomohon, Lembang, Magelang). Insidensi 46-52 persen tercatat di Tomohon.
- **Pengendalian**: kapur 2-4 ton/ha untuk pH >6.5, rotasi 4 tahun dengan padi/jagung, sanitasi alat, *Trichoderma harzianum*, fluazinam pada kasus berat.
- **Severity grading**: skala 0-4 (Horiuchi-Hori) seperti pada kembang kol.

### Karat putih / white rust (*Albugo candida*)

- **Patogen**: oomycete *Albugo candida*. Pada *B. juncea* (sawi pahit) seringkali lebih agresif dibanding pada *B. oleracea*.
- **Gejala visual khas**: pustul putih krem berkilau melepuh di permukaan bawah daun, diameter 1-3 mm, sering radial menyatu menjadi area lebih besar; di permukaan atas tampak klorosis kuning. Infeksi sistemik pada bunga sawi pahit menghasilkan distorsi parah (stagheads).
- **Stadia rentan**: vegetatif dan reproduktif pada sawi pahit yang dibiarkan untuk benih.
- **Confusable diseases**: powdery mildew (lapisan tepung di permukaan ATAS daun); downy mildew (lapisan beludru abu-keunguan).
- **Pemicu di Indonesia**: kelembapan tinggi, suhu 13-25 derajat Celsius, sering pada sawi pahit dataran menengah-tinggi.
- **Pengendalian**: rotasi, fungisida metalaksil-M, mankozeb, dimetomorf.
- **Severity grading**: ringan (pustul terbatas beberapa daun bawah), sedang (>20 persen daun), berat (sistemik / bunga distorsi).

### Damping-off bibit (*Pythium* spp., *Rhizoctonia solani*)

- **Patogen**: oomycete *Pythium* spp. dan jamur *Rhizoctonia solani*.
- **Gejala visual khas**: pre-emergence damping-off (benih busuk sebelum tumbuh), post-emergence (bibit roboh dengan pangkal batang basah-coklat). Akar Pythium hitam berair, akar Rhizoctonia coklat lebih kering. Sangat fatal pada sawi karena umur muda dan persemaian basah.
- **Stadia rentan**: 0-14 HSS.
- **Confusable diseases**: layu Fusarium pada bibit (kuning dari satu sisi tanpa kolaps basah), busuk akar Phytophthora (gejala lebih lambat).
- **Pemicu di Indonesia**: media semai padat, over-water, suhu ekstrem, tray bekas tidak steril. Persemaian musim hujan dan hidroponik dengan EC dan oksigenasi buruk paling rawan.
- **Pengendalian**: sterilisasi media, drainase, perlakuan benih thiram/metalaksil/Trichoderma, ventilasi, hindari over-water.
- **Severity grading**: ringan (<10 persen bibit), sedang (10-30 persen), berat (>30 persen).

### Mosaik virus (Turnip Mosaic Virus, TuMV; CaMV)

- **Patogen**: virus, terutama Turnip Mosaic Virus (genus Potyvirus) dan kadang Cauliflower Mosaic Virus.
- **Gejala visual khas**: mosaik klorosis hijau-kuning tidak teratur pada daun, vein clearing, distorsi lamina, daun keriting dan menyempit, kerdil. Pada sawi putih dapat muncul ringspot pada daun outer. Lesi nekrotik dapat berkembang di daun tua.
- **Stadia rentan**: setiap stadia setelah ditularkan kutu.
- **Confusable diseases**: defisiensi Mo (whiptail) memberikan distorsi lamina tanpa pola mosaik; fitotoksisitas herbisida memberikan distorsi simetris; defisiensi Fe interveinal kuning seragam pada daun muda tanpa pola mosaik mottled.
- **Pemicu di Indonesia**: populasi kutu daun tinggi (Brevicoryne, Lipaphis, Myzus), monokultur Brassicaceae berkepanjangan, gulma inang. Belum banyak survei spesifik di Indonesia (perlu validasi insidensi lokal).
- **Pengendalian**: kontrol vektor kutu, sanitasi gulma cruciferous, varietas tahan, eradikasi tanaman terinfeksi.
- **Severity grading**: ringan (mosaik ringan beberapa daun), sedang (distorsi lamina jelas, kerdil ringan), berat (kerdil signifikan, tidak layak panen).

### Black speck / pepper spot (gomasho) — sawi putih, abiotik

- **Patogen / penyebab**: gangguan fisiologis (bukan biotik), etiologi presisi belum sepenuhnya jelas; terkait pemupukan N tinggi, suhu rendah lapangan, kalium rendah, dan stres penyimpanan dingin pasca-panen.
- **Gejala visual khas**: titik-titik gelap kecil 1-2 mm berbentuk bulat atau memanjang pada midrib putih dan vena daun outer dan inner sawi putih. Tidak ada lendir, tidak meluas progresif. Sebaran cenderung mengikuti arah vena.
- **Stadia rentan**: pembentukan krop dan pasca-panen / penyimpanan.
- **Confusable diseases**: Pseudomonas peppery leaf spot juga bercak kecil ungu-coklat tetapi pada lamina dan halo kuning, bukan terbatas midrib. Black rot vena hitam internal bukan titik permukaan.
- **Pemicu di Indonesia**: pemupukan N berlebih, K rendah, panen overripe, penyimpanan dingin tidak optimal. Banyak ditemukan pada sawi putih dataran tinggi.
- **Pengendalian**: kalium yang cukup di tanah, hindari N berlebih, panen pada usia tepat, varietas toleran (Yara dan UF/IFAS merekomendasikan kultivar tertentu).
- **Severity grading**: ringan (sedikit titik di 1-2 daun outer), sedang (banyak titik di beberapa daun mengganggu penampilan), berat (titik menyebar luas di krop, tidak layak premium).

## 4. Hama image-detectable

### Plutella xylostella (ulat tritip / diamondback moth)

Hama paling penting Brassicaceae di Indonesia, termasuk pada sawi. Larva 2-12 mm, hijau muda kepala coklat, jika diganggu menjatuhkan diri dengan benang sutra. Gejala: lubang shothole 2-5 mm tidak beraturan, window-feeding pada larva muda menyisakan epidermis bawah seperti jendela transparan. Kepompong jala sutra di bawah daun. Pada caisim dan pakcoy, kerusakan estetik langsung mengurangi grade pasar karena daun adalah produk. Pengendalian: Bt-k, spinosad, klorantraniliprol, indoksakarb, emamectin benzoate (Proclaim 5 SG). Banyak kasus resistensi terhadap deltametrin sejak 1988, profenofos, dan piretroid lain di Indonesia. Tanaman perangkap dan parasitoid *Diadegma semiclausum*.

### Crocidolomia pavonana (ulat krop kubis / ulat krosi)

Lebih merusak pada sawi putih karena menyerang titik tumbuh dan krop. Larva muda berkelompok di bawah daun makan epidermis (window patches), instar 3-5 menyebar dan melubangi daun penyusun krop, sering menghancurkan satu kepala dalam beberapa hari. Larva hijau dengan garis dorsal hijau muda dan garis lateral lebih gelap, panjang akhir 18-20 mm. Pada caisim dan pakcoy, frekuensi serangan lebih rendah dibanding sawi putih karena umur tanaman pendek. Pengendalian: monitoring telur (kelompok hijau-kuning di bawah daun), Bt-k, spinosad, *Trichogrammatoidea* untuk parasitoid telur.

### Spodoptera litura (ulat grayak)

Polifag aktif malam, menyerang sawi terutama di tepi pertanaman dan di musim kemarau panjang. Larva berukuran 1-2.5 mm hingga 40-45 mm, abu-kehitaman ke hijau gelap dengan dua deret titik hitam di punggung. Gejala: lubang besar tidak beraturan, defoliasi cepat malam, frass hijau-coklat. Window-feeding instar awal mirip Plutella tetapi ukuran lebih besar. Pengendalian: SlNPV, Bt-aizawai, klorantraniliprol, emamectin benzoate, perangkap feromon.

### Brevicoryne brassicae dan Lipaphis erysimi (kutu daun)

Pada sawi (terutama caisim dan pakcoy), *Lipaphis erysimi* (turnip aphid, kutu daun mostar) lebih dominan dibanding *Brevicoryne brassicae*. *L. erysimi* hijau-kekuningan kecil tanpa lapisan tepung lilin, terkumpul rapat di pucuk dan bagian bawah daun. *B. brassicae* abu-hijau dengan lapisan tepung lilin keputihan, lebih sering di kubis dan sawi putih. Gejala: daun keriting, distorsi, klorosis, embun madu, sooty mold hitam. Vektor TuMV. Pengendalian: imidakloprid, tiametoksam, asetamiprid, minyak nimba, sabun insektisida, biocontrol *Aphidius colemani*. Pada hidroponik, infestasi dapat sangat cepat karena ekosistem terkontrol; sticky trap kuning sangat efektif untuk monitoring.

### Hellula undalis (cabbage webworm / penggorok pucuk)

Larva menggorok daun muda dan menggulung dengan benang sutra, merusak titik tumbuh sawi sehingga menghasilkan tanaman buntu (blind plant) terutama pada sawi putih. Lebih problematis di dataran rendah dan musim kemarau. Pengendalian: deteksi dini, Bt-k, spinosad, sanitasi gulma cruciferous.

### Phyllotreta spp. (kumbang daun, flea beetle)

Kumbang kecil 2-3 mm dengan dua garis kuning (P. striolata) atau biru-hitam mengkilap (P. cruciferae). Gejala: lubang membulat 1-3 mm bersih dan teratur (pinhole) yang khas, sangat berbeda dari shothole tidak beraturan Plutella. Lebih merusak pada bibit dan vegetatif awal sawi, serta pada sawi pahit di lapangan terbuka. Pengendalian: row cover di persemaian, mulsa reflektif, imidakloprid, beta-cyfluthrin.

## 5. Defisiensi nutrisi yang sering misclassified

### Defisiensi Nitrogen (N)

Daun pucat hijau muda merata dimulai dari daun tua, kemudian kuning seragam, pertumbuhan kerdil, daun kecil. Pada caisim dan pakcoy, N rendah langsung menurunkan biomassa daun yang dijual. Pembeda dari Mg: tidak ada pola interveinal. Pembeda dari clubroot: tanpa layu siang dan tanpa keunguan. Aplikasi urea atau NPK seimbang.

### Defisiensi Magnesium (Mg)

Mobile dalam tanaman, gejala muncul di daun tua: klorosis interveinal (jaringan antar tulang menguning, urat tetap hijau), tepi daun coklat lanjut. Pembeda dari N: pola interveinal jelas. Pembeda dari downy mildew: tanpa lapisan beludru bawah dan tanpa pola sudut. Aplikasi Mg-sulfat atau dolomit. Tanah berpasir dan tanah dengan K berlebih sering memicu.

### Defisiensi Molybdenum (Mo)

Sangat khas Brassicaceae di tanah masam pH <5.5. Daun muda gagal mengembangkan lamina sehingga tampak hanya midrib panjang seperti tali (whiptail) atau lamina cekung dan keriput; klorosis interveinal di tepi daun, daun bisa memutih total. Pada sawi pahit dengan tanah masam dataran tinggi sering muncul. Pembeda dari mosaik virus: distorsi morfologis tanpa mottling tidak teratur. Pengendalian: pengapuran, Sodium molibdat 200-500 g/ha, perlakuan benih dengan Mo.

### Defisiensi Boron (B)

Pada sawi putih, B rendah memberikan retak pada midrib daun outer, batang berongga, krop bagian dalam berubah coklat krem (brown heart of cabbage). Daun muda menggulung ke atas dan getas. Pada caisim dan pakcoy gejala kurang dramatis tapi dapat berupa daun rapuh. Aplikasi Boraks atau Solubor. Lokasi gejala: daun muda dan krop dalam.

### Defisiensi Kalsium (Ca) — tipburn

Pada sawi putih sangat lazim dan sering keliru dianggap penyakit bakteri. Daun muda di dalam krop memperlihatkan tepi nekrotik coklat-papery dengan batas tegas terhadap jaringan sehat, tampak gosong dari tepi. Ca tidak mobile, gejala HANYA pada daun muda. Pembeda dari black rot: tanpa pola V dan tanpa vena hitam. Pembeda dari black speck: lokasi tepi daun bukan midrib. Pemicu: fluktuasi air ekstrem, K dan N-amonium tinggi menekan Ca, suhu tinggi pembentukan krop. Solusi: pengairan stabil, kalsium-nitrat foliar, varietas toleran.

### Defisiensi Kalium (K)

Daun tua menunjukkan tepi terbakar coklat dengan klorosis kuning di sepanjang tepi (marginal scorch), bercak coklat tersebar pada lamina, daun keriting menua. Pembeda dari Alternaria: tanpa pola konsentris bulat dan distribusi simetris di tepi.

## 6. Kondisi abiotik

### Tipburn (sawi putih dan kubis)

Lihat di bagian defisiensi Ca. Sangat sering tertukar dengan penyakit bakteri tepi daun. Smallholder kerap menyemprot bakterisida tembaga sia-sia sebelum mendiagnosis tipburn. UI Agri-Scan harus secara eksplisit menanyakan stadia pertanaman dan apakah daun terdampak adalah bagian luar (kemungkinan black rot) atau dalam krop (kemungkinan tipburn).

### Bolting / pembungaan prematur

Sangat relevan terutama untuk caisim, pakcoy, dan sawi putih. Pemicu: paparan suhu rendah berkepanjangan setelah ukuran kritis (vernalisasi) atau bibit terlalu tua, panjang hari tertentu. Tanaman membentuk tangkai bunga panjang dengan bunga kuning kecil khas Brassicaceae sebelum waktu panen optimal; daun mengeras dan rasa lebih pahit. Bukan penyakit, tetapi penting untuk dilaporkan ke petani sebagai panen terlambat atau rekomendasi penjadwalan tanam berikutnya. Pada varietas slow-bolting seperti Tosakan, risiko lebih rendah.

### Sunscald / pinking pada sawi putih

Paparan langsung sinar matahari pada krop yang terbuka menyebabkan diskolorasi kekuningan-kemerahan pada daun outer yang terpapar. Bukan penyakit. Solusi: blanching atau varietas yang menutup krop dengan baik.

### Oedema (edema)

Terjadi pada hidroponik atau kondisi terlalu basah dengan transpirasi rendah; muncul sebagai bintil-bintil kecil seperti melepuh di permukaan bawah daun pakcoy dan caisim. Bisa keliru dianggap karat putih, tetapi tidak ada sporulasi, dan distribusi merata di seluruh bawah daun.

### Burn / kerusakan herbisida

Smallholder yang sebelumnya menanam padi sering mendapat residu herbisida di lahan; sawi sangat sensitif. Gejala: daun terdistorsi, klorosis tidak teratur, kerdil. Sering keliru dengan virus atau Mo defisiensi.

## 7. Phenology / stadia tanaman

- **Persemaian (0-14 HSS)**: damping-off Pythium/Rhizoctonia, kutu daun awal, Phyllotreta pada kotiledon, virus terbawa kutu mulai ditularkan.
- **Vegetatif daun caisim/pakcoy (15-25 HST)**: Plutella, Crocidolomia, Spodoptera memuncak, Alternaria mulai, downy mildew di musim hujan, kutu daun.
- **Pembentukan krop sawi putih (35-60 HST)**: Crocidolomia ke titik tumbuh, soft rot pasca-luka, tipburn fisiologis, black rot sistemik, akar gada manifest.
- **Vegetatif lanjut sawi pahit (35-60 HST)**: karat putih, Alternaria, kutu daun.
- **Pasca-panen**: soft rot dominan untuk semua tipe, black speck pada sawi putih simpan dingin, sunscald di pengangkutan terbuka.

## 8. Tantangan khusus untuk computer vision

- **Klasifikasi varietas/spesies sawi pada stadia awal**: caisim, pakcoy, sawi putih, dan sawi pahit semua memiliki kotiledon dan daun sejati awal yang sangat mirip; pembeda baru jelas pada 10-15 HST. Model varietas perlu mempertimbangkan stadia atau ditandem dengan input usia tanam.
- **Pembedaan caisim vs pakcoy**: rasio panjang tangkai daun terhadap lamina adalah fitur paling discriminatif (caisim tangkai panjang ramping, pakcoy tangkai pendek tebal). Model harus melihat keseluruhan morfologi tanaman, bukan hanya potongan daun.
- **Tipburn vs nekrosis bakteri**: sangat sering tertukar di sawi putih. Pembeda kunci: tipburn HANYA di daun muda dalam krop dengan tepi gosong tegas; black rot DIMULAI dari tepi daun outer dengan pola V dan vena hitam. UI Agri-Scan harus memandu pengguna mendokumentasikan baik daun outer maupun daun inner sebelum klasifikasi.
- **Lubang serangga**: Plutella shothole 2-5 mm tidak beraturan window-feeding awal; Crocidolomia awalnya bercak putih kelompok kemudian melubangi titik tumbuh; Phyllotreta pinhole 1-3 mm bulat bersih; Spodoptera lubang besar tidak beraturan. Klasifikasi multi-class harus dilatih dengan ukuran, distribusi, dan konteks lokasi (tepi vs tengah, daun muda vs tua).
- **Daun pakcoy waxy bawah daun**: refleksi cahaya dapat menyamarkan pustul karat putih kecil dan lapisan downy mildew; foto diffuse light direkomendasikan.
- **Hidroponik vs lapangan**: visual gejala defisiensi mikronutrien di hidroponik sering lebih cepat dan dramatis (akibat respon EC), sementara di lapangan lebih bertahap. Model perlu dataset yang merepresentasikan kedua sistem.
- **Sawi pahit dengan daun keriting alami**: bisa keliru dilabel sebagai distorsi virus atau whiptail. Klasifikasi varietas wajib datang sebelum diagnosis kondisi.
- **Mosaik virus vs defisiensi Mo vs herbisida burn**: ketiganya menampilkan distorsi/mottling. Tanpa konfirmasi laboratorium hampir tidak mungkin diagnosis presisi via foto saja. Output Agri-Scan sebaiknya jujur menampilkan probabilitas multipel dan menyarankan rotasi/uji tanah.
- **Bolting**: tangkai bunga sangat khas; mudah dideteksi tetapi banyak petani tidak menganggap ini "kondisi" yang perlu di-scan. Edukasi UI penting.
- **Sawi merah (Giant Red Mustard)**: warna ungu alami daun bisa membingungkan model untuk gejala defisiensi P (yang juga keunguan); butuh label varietas eksplisit.

## 9. Dataset terbuka relevan

- **PlantVillage**: tidak meng-cover sawi keluarga *B. rapa* secara serius. Coverage Brassicaceae di PlantVillage hampir tidak ada untuk pakcoy, caisim, sawi putih, dan sawi pahit. Gap besar.
- **VegNet (Mendeley, NITER Bangladesh)**: dataset kembang kol, bukan sawi. Bisa dipakai untuk transfer learning kelas seperti downy mildew dan black rot yang juga relevan di sawi.
- **Plant Leaf Freshness and Disease Detection Dataset From Bangladesh (Mendeley)**: cek apakah cover sawi spesifik. Ada beberapa kategori sayuran daun.
- **Vegetable Image Dataset (Kaggle, Misrak Ahmed)**: dataset 15 kelas sayuran termasuk cabbage; cocok untuk klasifikasi spesies tetapi bukan disease.
- **Mendeley Cauliflower Dataset (Noamaan Abdulazeem)** dan dataset terkait: cek lisensi dan kategori.
- **Kaggle "cabbage disease"** searches: beberapa dataset kecil komunitas (kualitas variabel).
- **AI Challenger 2018**: dataset penyakit tanaman China dengan kategori brassica.
- **Hidroponik dataset**: belum ada dataset terbuka publik yang teridentifikasi spesifik untuk pakcoy/caisim hidroponik (perlu validasi). Ini gap besar mengingat hidroponik sawi adalah pasar yang berkembang pesat di Indonesia.
- **Dataset IPB / BRIN / Balitsa**: belum teridentifikasi dataset publik untuk sawi Indonesia (perlu validasi). Disarankan kolaborasi dengan kebun komersial pakcoy hidroponik di Bandung-Bogor-Jakarta untuk pengumpulan in situ, dan dengan sentra sawi putih dataran tinggi untuk koleksi tipburn dan black rot.

Honest assessment: untuk sawi keluarga (caisim, pakcoy, sawi putih, sawi pahit) di Indonesia, coverage dataset terbuka sangat tipis, jauh lebih tipis dari kembang kol. Klasifikasi varietas sendiri akan jadi tantangan tersendiri karena tidak ada dataset besar yang membedakan keempat varian utama dengan label yang bersih. Strategi pragmatik: mulai dengan deteksi gejala umum (lubang ulat, bercak Alternaria, tipburn), kumpulkan data sendiri per kerjasama sentra, baru kemudian fine-tune kelas varietas. Anotasi sebaiknya menyertakan stadia (HST), spesies/varietas, sistem budidaya (lapangan/hidroponik), dan zona ketinggian.

## 10. Sumber referensi

- [Macam-Macam Sawi dan Perbedaannya Serta Cara Memilih Pakcoy](https://ncsaindonesia.com/web/macam-macam-sawi-dan-perbedaannya-serta-cara-memilih-pakcoy/) — National Culinary Service Academy. Pembedaan visual caisim, pakcoy, sawi putih.
- [Cyber Extension — Varietas dan Persemaian Benih Sawi Caisim dan Pakcoy](https://cybext.id/detail/materi/varietas-dan-persemaian-benih-sawi-caisim-(brassica-rapa-cv.-caisim)-dan-pakcoy-(brassica-parachinensis)-dengan-teknologi-em) — Kementerian Pertanian. Varietas dan benih konteks Indonesia.
- [Pakcoy NAULI F1 Cap Panah Merah](https://store.goldenfarm99.com/product/pakcoy-nauli-f1/) — East West Seed Indonesia. Spesifikasi varietas hibrida unggulan sawi.
- [Potensi Bakteri Filosfer pada Daun Kubis untuk Mengendalikan Penyakit Busuk Lunak oleh Pectobacterium carotovorum pada Sawi Putih](https://journal.ipb.ac.id/index.php/jfiti/article/view/40032) — Jurnal Fitopatologi Indonesia, IPB. Kasus soft rot pada sawi putih.
- [HAMA DAN PENYAKIT PENTING TANAMAN SAWI](https://www.dgwfertilizer.co.id/hama-dan-penyakit-penting-tanaman-sawi/) — DGW Fertilizer Indonesia. Compendium hama-penyakit konteks petani Indonesia.
- [PENGENDALIAN HAMA PADA TANAMAN SAWI PAKCOY](http://digilib.uinsa.ac.id/62254/2/Nurizza%20Salsabila_H01219009.pdf) — UIN Sunan Ampel Surabaya. Pengendalian hama hidroponik dengan pestisida nabati.
- [Mengenal Hama Ulat Daun Kubis (Plutella xylostella)](http://cybex.pertanian.go.id/mobile/artikel/97052/) — Kementerian Pertanian Cybex. Bioekologi dan pengendalian Plutella di Indonesia.
- [Plutella xylostella (diamondback moth) — CABI Compendium](https://www.cabi.org/ISC/datasheet/42318) — CABI. Bioekologi global dan resistensi.
- [MORFOLOGI DAN PERILAKU HAMA Crocidolomia pavonana PADA TANAMAN KUBIS](https://ejournal.unsrat.ac.id/index.php/cocos/article/view/31819) — UNSRAT COCOS. Bioekologi Crocidolomia.
- [Pepper Spot ("Gomasho") on Napa Cabbage HS1101](https://ask.ifas.ufl.edu/publication/HS352) — UF/IFAS Extension. Diagnostik black speck pada sawi putih.
- [Black speck/pepper spot in vegetable brassica](https://www.yara.co.uk/crop-nutrition/vegetable-brassicas/black-speckpepper-spot-in-vegetable-brassica/) — Yara Crop Nutrition. Penyebab nutrisi dan manajemen.
- [Tipburn of Chinese cabbage in relation to calcium nutrition and distribution](https://www.sciencedirect.com/science/article/abs/pii/0304423881900042) — Scientia Horticulturae. Klasik calcium-tipburn relationship.
- [Effects of Endogenous Salicylic Acid During Calcium Deficiency-Induced Tipburn in Chinese Cabbage](https://pmc.ncbi.nlm.nih.gov/articles/PMC4848338/) — PMC, 2016. Mekanisme tipburn dan kalsium.
- [INSIDENSI PENYAKIT AKAR GADA (Plasmodiophora brassicae) DI TOMOHON](https://ejournal.unsrat.ac.id/index.php/cocos/article/view/4855) — UNSRAT COCOS. Insidensi clubroot di sentra dataran tinggi Sulawesi Utara.
- [Albugo candida (white rust)](https://en.wikipedia.org/wiki/Albugo_candida) — Wikipedia/CABI cross-referenced. Patologi karat putih, sangat relevan untuk sawi pahit *B. juncea*.
- [Brevicoryne brassicae (cabbage aphid) — CABI/EDIS UF/IFAS](https://edis.ifas.ufl.edu/publication/IN1014) — UF/IFAS, 2013. Bioekologi kutu daun kubis.
- [Penyakit Bercak Daun Alternaria — Politani Kupang](https://mplk.politanikoe.ac.id/index.php/program-studi/28-manajemen-pertanian-lahan-kering/informasi-materi-kuliah-praktek1/117-penyakit-bercak-daun-alternaria) — Politani Kupang. Gejala Alternaria pada sawi konteks Indonesia.
