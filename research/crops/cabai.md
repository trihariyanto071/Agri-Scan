---
crop: Cabai
latin: Capsicum annuum L., Capsicum frutescens L.
family: Solanaceae
indonesia_relevance: tinggi, komoditas hortikultura strategis dengan dampak inflasi nasional, ditanam ratusan ribu petani smallholder lintas dataran rendah hingga dataran tinggi
key_growing_regions: [Jawa Timur, Jawa Tengah, Jawa Barat, NTB, Sumatra Utara, Aceh, Jambi, Bali, Sulawesi Selatan]
phenology_stages_for_scan: [pembibitan, vegetatif, berbunga, buah hijau, buah masak, pasca-panen]
sources_count: 14
last_researched: 2026-05-01
---

# Cabai (Capsicum annuum, Capsicum frutescens)

## 1. Profil dan relevansi Indonesia

Cabai adalah komoditas hortikultura paling sensitif politis di Indonesia. Total produksi cabai rawit nasional 2024 tercatat 1.564.975,16 ton menurut data BPS dan Direktorat Jenderal Hortikultura, dengan Jawa Timur menyumbang 568.975 ton (sekitar 36 persen), disusul Jawa Tengah 248.079 ton, Jawa Barat 163.755 ton, NTB 94.155 ton, dan Sumatra Utara 83.582 ton sebagai sentra terbesar di luar Jawa. Cabai besar dan cabai keriting punya pola produksi mirip, dengan sentra utama di Magelang, Garut, Brebes, Kediri, Malang, Karo, dan Tabanan. Fluktuasi harga cabai rawit merah dapat memicu inflasi headline sehingga BPS dan Bank Indonesia rutin memantau pasokan komoditas ini.

Petani cabai di Indonesia didominasi smallholder dengan lahan rata-rata di bawah 0,5 hektar. Dua kelompok agroekologi penting: dataran rendah lembap (Jawa pantai utara, Sumatra) yang rentan terhadap antraknosa dan virus kuning, dan dataran tinggi (Bali, Wonosobo, Tanah Karo) yang lebih sering menghadapi Phytophthora capsici dan layu fusarium. Musim hujan memperberat antraknosa dan busuk Phytophthora, sementara musim kemarau memicu ledakan thrips, tungau, dan kutu kebul.

Masalah produksi terbesar yang relevan untuk scanning: kompleks penyakit antraknosa (patek), virus kuning keriting, layu (fusarium dan bakteri), serta sejak 2017 ledakan Thrips parvispinus yang menjadi pemecah rekor kerugian di Bali, Lampung, dan Jawa. Petani sering tidak bisa membedakan virus kuning (Begomovirus), kerusakan tungau, dan defisiensi unsur hara karena gejalanya semua bermuara di "daun keriting menguning". Inilah area di mana computer vision punya nilai tambah paling jelas.

## 2. Varietas yang umum ditanam petani Indonesia

Petani Indonesia membedakan cabai berdasarkan tipe pasar, bukan klasifikasi botanis. Tiga kategori utama: cabai keriting (slim, panjang, dominan untuk industri sambal dan saus), cabai besar (gemuk, untuk pasar segar tradisional), dan cabai rawit (kecil, sangat pedas, dari spesies C. frutescens dan C. annuum kelompok rawit). Berikut varietas yang benar-benar beredar di lapangan:

- **Lado F1** (Cap Panah Merah, East West Seed): cabai keriting, buah 12 sampai 14 cm, ramping, hijau tua menjadi merah cerah saat masak, vigor kuat, primadona dataran rendah hingga menengah.
- **TM-999 F1** (Tani Murni): cabai keriting, panjang 15 sampai 17 cm, diameter 0,6 sampai 0,8 cm, klaim toleran antraknosa dan layu bakteri, daun lanceolate hijau gelap.
- **Hot Beauty F1**: cabai besar, panjang sekitar 13 cm, diameter 1 sampai 1,4 cm, berat 7,5 g, sering dipakai musim hujan karena toleran kelembapan tinggi.
- **Lentana, Tymoti, Tantyna** (Cap Panah Merah): seri keriting dengan klaim toleransi virus Gemini, berbeda generasi pemuliaan.
- **IPB CH3, IPB Perkasa**: hasil pemuliaan IPB, banyak diujicobakan di Bogor dan Jawa Barat, ciri buah agak gemuk dan berkulit tebal.
- **Dewata F1** (cabai rawit): buah 3 sampai 4 cm, hijau ke merah, ukuran seragam, populer di Jawa Timur dan Bali.
- **Bara, Sret, Cakra Putih, Laris, TM Rawit**: varietas rawit yang sering masuk daftar uji ketahanan lalat buah dan thrips. Bara tercatat punya buah relatif lebih panjang (sekitar 1,48 cm) dan toleransi terhadap Bactrocera dorsalis pada beberapa studi.
- **Rabani Agrihorti, Prima Agrihorti**: rawit hasil pemuliaan Balitsa Lembang, sering jadi referensi deskripsi varietas resmi.
- **Cabai rawit lokal Jawa, rawit Madura, rawit Batak**: landrace tanpa nama dagang resmi, masih ditanam di pekarangan dan kebun kecil; secara morfologi daunnya lebih sempit dan buahnya tegak.

Implikasi untuk computer vision: model harus tahu bahwa daun cabai keriting (lebih luas, hijau gelap mengkilap) berbeda morfologi dari rawit (daun lebih kecil, agak lonjong). Buah belum tentu jadi penanda saat scan daun. Variasi warna buah saat masak (merah, oranye, ungu pada beberapa landrace) bisa membingungkan klasifikasi kematangan.

## 3. Penyakit utama image-detectable

### Antraknosa atau patek (Colletotrichum acutatum, C. gloeosporioides, C. capsici, C. truncatum)
- **Patogen**: jamur ascomycete, di Indonesia dominasi spesies C. acutatum dan C. capsici dengan distribusi regional bervariasi. Penelitian UGM dan UIN Jakarta mengidentifikasi tiga sampai empat spesies bersamaan di Ciapus Bogor.
- **Gejala visual khas**: pada buah, bercak melingkar cekung (sunken) berdiameter 5 sampai 20 mm, pusat coklat tua dengan tepi coklat muda, sering muncul cincin konsentris. Yang paling khas adalah bintik-bintik kecil oranye sampai hitam di dalam lesi yang merupakan acervuli berisi konidia, tampak sebagai "titik-titik" pada permukaan lesi. Pada daun, bercak coklat tidak teratur 2 sampai 8 mm dengan halo kuning. Pada batang, lesi memanjang coklat dengan acervuli serupa.
- **Stadia rentan**: paling dramatis pada buah masak (warna merah), tetapi C. acutatum bisa menginfeksi buah hijau secara laten dan baru muncul gejala saat buah matang.
- **Confusable diseases**: bercak Cercospora (lesinya bulat dengan pusat putih, frog eye, bukan cekung), busuk Phytophthora pada buah (lesi water-soaked tidak konsentris, sering ada miselium putih), kerusakan lalat buah (tusukan ovipositor lebih kecil, bagian dalam buah berbelatung).
- **Pemicu di Indonesia**: kelembapan udara di atas 80 persen, suhu hangat 28 sampai 32 derajat C, hujan rintik berkepanjangan. Kerugian dapat mencapai 90 persen pada musim hujan. Varietas rentan: cabai besar berkulit tipis dan beberapa varietas rawit.
- **Pengendalian**: rotasi tanaman, penyiraman drip, sanitasi buah jatuh. Kimiawi: mankozeb, klorotalonil, azoksistrobin, piraclostrobin, tembaga hidroksida. Petani sering kombinasi protektan kontak dan sistemik.
- **Severity grading**: ringan (kurang dari 10 persen buah terinfeksi, lesi belum konsentris), sedang (10 sampai 30 persen, lesi konsentris jelas dengan acervuli), berat (lebih dari 30 persen, mumifikasi buah dan kerusakan epidermis luas).

### Bercak daun Cercospora atau frog eye spot (Cercospora capsici)
- **Patogen**: jamur ascomycete Cercospora capsici.
- **Gejala visual khas**: bercak bulat 2 sampai 10 mm, pusat putih sampai abu-abu pucat dengan pinggir coklat tua tegas, sering dilingkari halo kuning, bentuk khas "mata kodok" (frog eye). Pada lesi tua terlihat titik gelap yang merupakan stromata. Daun yang berat terinfeksi menguning dan rontok, mengekspos buah ke sunscald.
- **Stadia rentan**: vegetatif lanjut hingga pembentukan buah.
- **Confusable diseases**: antraknosa daun (lesinya tidak punya pusat putih), bercak bakteri Xanthomonas (lesi awal water-soaked, lebih kecil, halo kuning lebih lebar), kerusakan tetes pestisida (random tanpa pola konsentris).
- **Pemicu di Indonesia**: suhu sekitar 23 derajat C, kelembapan 77 sampai 85 persen, sering pada awal hingga tengah musim hujan dan di kebun ternaungi.
- **Pengendalian**: tembaga hidroksida, klorotalonil, mankozeb dengan interval 10 sampai 14 hari.
- **Severity grading**: dari jumlah lesi per daun dan persentase daun gugur.

### Layu Fusarium (Fusarium oxysporum f.sp. capsici)
- **Patogen**: jamur tular tanah, soilborne, hidup di tanah bertahun-tahun melalui klamidospora.
- **Gejala visual khas**: layu sepihak pada awalnya (satu sisi tanaman lebih layu), daun bawah menguning lebih dahulu lalu menjalar ke atas, tulang daun memucat, tangkai daun rapuh. Ciri diagnostik: bila batang dibelah memanjang dekat permukaan tanah, terlihat diskolorasi coklat pada jaringan vaskular (browning of vascular tissue). Akar membusuk coklat.
- **Stadia rentan**: vegetatif akhir hingga generatif, ketika kebutuhan air tinggi.
- **Confusable diseases**: layu bakteri Ralstonia (uji sederhana: potong batang dan celup ke air, jika keluar streaming putih susu maka layu bakteri; layu fusarium tidak), busuk Phytophthora (layunya cepat dan menyeluruh, ada lesi gelap pada pangkal batang), kekeringan biasa (tidak ada diskolorasi vaskular).
- **Pemicu di Indonesia**: tanah asam pH 4,5 sampai 6, drainase buruk, monokultur cabai berturut-turut.
- **Pengendalian**: rotasi dengan non-Solanaceae, aplikasi Trichoderma harzianum, mikoriza arbuskular, perbaikan pH dengan dolomit.
- **Severity grading**: persentase tanaman layu per petak.

### Layu bakteri (Ralstonia solanacearum, ras 1 biovar 3 dominan di Indonesia)
- **Patogen**: bakteri Gram negatif tular tanah dan air.
- **Gejala visual khas**: layu sangat cepat tanpa perubahan warna daun di awal (daun masih hijau saat layu), terjadi di siang hari dan kadang pulih sebentar di sore hari, lalu mati total dalam 3 sampai 7 hari. Diagnostik lapangan: potong batang dekat permukaan tanah dan celupkan ke air bening dalam gelas. Jika ada streaming putih susu yang keluar dari potongan, itu eksudat bakteri (bacterial ooze test). Jaringan vaskular coklat kehitaman.
- **Stadia rentan**: semua stadia, paling dramatis di vegetatif menjelang berbunga.
- **Confusable diseases**: layu fusarium (lebih lambat, daun bawah kuning dulu, tidak ada streaming putih), busuk Phytophthora (ada lesi pangkal batang).
- **Pemicu di Indonesia**: kelembapan tanah tinggi, suhu 28 sampai 35 derajat C, nematoda Meloidogyne yang melukai akar memperparah infeksi. Bisa menyebabkan kerugian 100 persen.
- **Pengendalian**: sangat sulit, varietas tahan terbatas, sambung pucuk dengan rootstock terong tahan, rotasi panjang, sanitasi alat.
- **Severity grading**: dari persentase tanaman layu kumulatif per minggu.

### Virus kuning keriting cabai (Pepper Yellow Leaf Curl Virus, PYLCIV; juga TYLCV strain pepper, CMV pada infeksi ganda)
- **Patogen**: Begomovirus, genom DNA untai tunggal, family Geminiviridae. Banyak strain regional di Indonesia (Sumatra Barat, Jawa, Bali, Lombok, Sulawesi, Kalimantan).
- **Gejala visual khas**: vein clearing (tulang daun memucat menjadi kekuningan), cupping (tepi daun menggulung ke atas seperti mangkuk), daun pucuk mengecil dan menguning cerah, ruas batang memendek (stunting), kadang mosaik kuning-hijau tidak teratur. Pada infeksi dini, tanaman gagal berbunga atau buah kecil dan keriput.
- **Stadia rentan**: pembibitan hingga vegetatif paling dramatis. Infeksi setelah berbunga lebih ringan.
- **Confusable diseases**: kerusakan tungau Polyphagotarsonemus latus (daun pucuk juga keriting tetapi ke bawah dan ada warna tembaga di permukaan bawah), defisiensi Mg atau Fe (tidak ada cupping dan stunting ekstrem), keriting akibat kutu daun (ada koloni kutu yang terlihat).
- **Pemicu di Indonesia**: populasi Bemisia tabaci (kutu kebul) tinggi pada musim kemarau, monokultur cabai sepanjang tahun, gulma Ageratum dan Babadotan sebagai reservoir, varietas rentan dominan.
- **Pengendalian**: sanitasi tanaman terinfeksi, kelambu insectproof saat pembibitan, pengendalian vektor dengan imidakloprid atau insektisida sistemik (resistensi sudah dilaporkan), varietas toleran seri Tymoti dan Tantyna meski tetap bisa terinfeksi.
- **Severity grading**: indeks gejala 0 (sehat) sampai 4 (stunting berat dan tidak berbuah).

### Busuk Phytophthora (Phytophthora capsici)
- **Patogen**: oomycete tular tanah, menghasilkan zoospora yang berenang di air.
- **Gejala visual khas**: pada batang, lesi coklat melingkar (girdling) berukuran 1 sampai 3 cm, kulit lembek dan mudah terkelupas, kemudian menghitam. Pada daun, bercak water-soaked yang cepat membesar lalu coklat dan rontok. Pada buah yang menyentuh tanah, lesi coklat lembek dengan miselium putih halus saat lembap. Pada akar, busuk lunak coklat sampai hitam. Sering disertai layu mendadak setelah hujan.
- **Stadia rentan**: semua stadia, paling parah saat genangan air pasca-hujan.
- **Confusable diseases**: layu fusarium (lebih lambat dan tidak ada lesi pangkal batang), busuk Sclerotium rolfsii (ada miselium putih kasar dan sklerotium coklat seperti biji sawi).
- **Pemicu di Indonesia**: hujan deras berkepanjangan, drainase buruk, lahan dataran tinggi yang basah seperti Magelang dan Wonosobo. Strain agresif sudah teridentifikasi di Jawa.
- **Pengendalian**: bedengan tinggi, mulsa plastik, drainase, fungisida metalaksil atau dimetomorf, fosetil-Al.
- **Severity grading**: dari panjang lesi batang dan persentase tanaman mati.

### Embun tepung atau powdery mildew (Leveillula taurica)
- **Patogen**: jamur ascomycete obligate biotroph. Khas: tumbuh endofitik di dalam jaringan daun, bukan hanya di permukaan seperti powdery mildew umumnya. Karena itu sporulasi di sisi bawah daun.
- **Gejala visual khas**: bercak putih seperti tepung pada permukaan bawah daun (bukan atas seperti pada powdery mildew lain), bintik kuning di sisi atas daun yang berkorelasi dengan koloni di bawahnya, daun tua menguning dan rontok dimulai dari bawah ke atas. Tanaman kehilangan daun sehingga buah ekspos sunscald.
- **Stadia rentan**: vegetatif lanjut hingga panen.
- **Confusable diseases**: bercak Cercospora awal (Cercospora bercaknya bulat tegas, powdery mildew lebih difus), defisiensi Mg (klorosis interveinal tanpa tepung putih).
- **Pemicu di Indonesia**: suhu 15 sampai 32 derajat C, kelembapan sedang, tanaman ternaungi atau jarak tanam terlalu rapat.
- **Pengendalian**: belerang, miclobutanil, trifloksistrobin. Pengaturan jarak tanam.
- **Severity grading**: persentase area daun terkoloni dan defoliasi.

### Damping-off atau rebah semai (Pythium spp., Rhizoctonia solani, kadang Phytophthora capsici)
- **Patogen**: campuran oomycete dan jamur tular tanah dan media semai.
- **Gejala visual khas**: bibit di persemaian rebah dengan pangkal batang dekat permukaan tanah membusuk coklat sampai hitam, lembek, menyusut seperti dijepit. Daun masih hijau saat tanaman roboh. Pre-emergence damping-off: bibit gagal muncul karena benih membusuk. Tingkat survival bibit terinfeksi sangat rendah, di kisaran 10 persen.
- **Stadia rentan**: hanya pembibitan, dari benih hingga 3 minggu setelah semai.
- **Confusable diseases**: layu Phytophthora di stadia muda (gejalanya tumpang tindih), kerusakan ulat tanah (gigitan mekanis).
- **Pemicu di Indonesia**: media semai terlalu basah, drainase tray buruk, benih tidak diperlakukan, suhu naungan terlalu hangat.
- **Pengendalian**: perlakuan benih dengan fungisida (metalaksil, fludioksonil), sterilisasi media (uap panas atau matahari), Trichoderma sebagai antagonis.
- **Severity grading**: persentase rebah per tray semai.

### Bercak bakteri (Xanthomonas euvesicatoria atau X. campestris pv. vesicatoria)
- **Patogen**: bakteri Gram negatif, juga menyerang tomat.
- **Gejala visual khas**: bercak kecil water-soaked di awal, lalu coklat tua bersudut karena dibatasi tulang daun kecil, halo kuning lebar, ukuran 2 sampai 5 mm. Pada buah, lesi kasar bersisik. Daun menguning umum dan rontok bila parah.
- **Stadia rentan**: vegetatif hingga generatif.
- **Confusable diseases**: bercak Cercospora (bulat dengan pusat putih), antraknosa daun (lesinya tidak bersudut).
- **Pemicu di Indonesia**: hujan disertai angin yang menyebarkan bakteri, suhu hangat dan basah.
- **Pengendalian**: tembaga hidroksida, kasugamisin, varietas toleran.
- **Severity grading**: persentase area daun bercak.

## 4. Hama image-detectable

### Thrips parvispinus dan Scirtothrips dorsalis
- **Latin lengkap**: Thrips parvispinus Karny, Scirtothrips dorsalis Hood (Thysanoptera, Thripidae).
- **Gejala kerusakan visual**: daun pucuk mengeriting ke atas (cupping ke atas), bercak keperakan (silvery) di permukaan daun karena rusaknya parenkima, kemudian berubah kecoklatan. Bunga gugur prematur, buah muda berkulit kasar dan berkutil. Kotoran thrips berupa titik hitam kecil sering terlihat di permukaan daun. T. parvispinus jadi vektor utama untuk Capsicum chlorosis virus.
- **Stadia hama yang terlihat**: imago dan nimfa kuning pucat, ukuran 1 sampai 2 mm, mudah lolos dari pengamatan kasual. Sering tersembunyi di kuncup bunga dan ketiak daun pucuk.
- **Catatan Indonesia**: T. parvispinus mengalami ledakan populasi 2017 sampai 2024 di Bali, Lampung, Jawa, dan Sumatra Utara dengan penurunan produktivitas 12 sampai 74 persen. Sudah berstatus invasif global lintas lima benua. Resistensi insektisida meluas.

### Tungau kuning (Polyphagotarsonemus latus)
- **Latin lengkap**: Polyphagotarsonemus latus Banks (Acari, Tarsonemidae), broad mite.
- **Gejala kerusakan visual**: daun pucuk mengeriting ke bawah (cupping ke bawah, kontras dengan thrips), permukaan bawah daun berwarna tembaga atau perunggu mengkilap dengan tekstur seperti kulit, sering terlihat benang halus putih, daun menjadi kaku dan rapuh, pertumbuhan pucuk berhenti. Pada infeksi berat ujung tunas mati.
- **Stadia hama yang terlihat**: nyaris tidak terlihat dengan mata telanjang (200 mikron), perlu loupe 20x. Imago kuning pucat, telur transparan dengan bintik putih.
- **Catatan Indonesia**: sering dianggap virus kuning oleh petani. Pembedaan visual: tungau menyebabkan gloss tembaga di bawah daun, virus menyebabkan vein clearing dan stunting.

### Kutu kebul (Bemisia tabaci)
- **Latin lengkap**: Bemisia tabaci Gennadius (Hemiptera, Aleyrodidae). Populasi Indonesia kompleks Asia I dan MEAM1.
- **Gejala kerusakan visual**: imago putih kecil 1 mm beterbangan saat tanaman digoyang. Permukaan daun dan buah berlapis embun madu (honeydew) lengket yang ditumbuhi cendawan jelaga (sooty mold) hitam. Daun menguning dan rontok pada infestasi berat.
- **Peran vektor**: vektor utama Begomovirus penyebab virus kuning keriting cabai. Kerugian via virus jauh lebih besar daripada kerusakan langsung.
- **Catatan Indonesia**: populasi tinggi di musim kemarau, tahan banyak insektisida.

### Kutu daun (Aphis gossypii dan Myzus persicae)
- **Latin lengkap**: Aphis gossypii Glover, Myzus persicae Sulzer (Hemiptera, Aphididae).
- **Gejala kerusakan visual**: koloni kutu kuning kehijauan sampai hijau pucat di pucuk daun dan tunas, daun mengkerut dan keriting, embun madu dan jelaga seperti pada kutu kebul. Ada ekuviae putih (kulit nimfa) yang tertinggal.
- **Peran vektor**: vektor non-persisten untuk CMV (Cucumber Mosaic Virus), PVY, dan TEV pada cabai.
- **Catatan Indonesia**: populasi tinggi pada musim kemarau dan awal musim hujan.

### Lalat buah (Bactrocera dorsalis dan B. carambolae)
- **Latin lengkap**: Bactrocera dorsalis Hendel, B. carambolae Drew and Hancock (Diptera, Tephritidae).
- **Gejala kerusakan visual**: tusukan ovipositor pada permukaan buah berupa titik atau garis kecil, sering ada noda coklat di sekitarnya. Buah membusuk dari dalam dengan larva putih kekuningan, bagian luar bisa tampak relatif mulus tetapi dalamnya sudah hancur. Buah jatuh prematur.
- **Stadia hama yang terlihat**: imago lalat kuning kecoklatan dengan pita hitam pada toraks, panjang 7 sampai 8 mm. Larva di dalam buah saat buah dibelah.
- **Catatan Indonesia**: B. dorsalis dominan pada cabai keriting di Sulawesi dan Sumatra; intensitas serangan dapat mencapai 41 persen atau lebih kategori sedang.

### Ulat buah (Helicoverpa armigera) dan ulat grayak (Spodoptera litura, S. exigua)
- **Latin lengkap**: Helicoverpa armigera Hubner, Spodoptera litura Fabricius (Lepidoptera, Noctuidae).
- **Gejala kerusakan visual**: lubang gerigit melingkar pada buah cabai, ulat sering separuh masuk dan separuh keluar. Daun terserang Spodoptera tampak rusak sobek tidak teratur dengan kotoran hijau gelap di sekitarnya. Ulat S. exigua muda mengikis epidermis daun, meninggalkan jendela transparan.
- **Catatan Indonesia**: H. armigera lebih sering di buah, S. litura dan S. exigua di daun. Resistensi terhadap deltametrin dan profenofos sudah luas.

## 5. Defisiensi nutrisi yang sering misclassified sebagai penyakit

### Defisiensi kalsium (Ca) dan blossom-end rot
- **Gejala visual khas**: lesi cekung berwarna coklat sampai hitam pada ujung buah (sisi blossom, berlawanan dari tangkai), awalnya tampak seperti memar water-soaked, kemudian mengeras dan berkulit kasar. Dapat menyerang 10 sampai 50 persen buah pada kondisi parah.
- **Lokasi**: ujung buah saja, bukan di daun.
- **Pembeda dari penyakit**: berbeda dari antraknosa yang berlesi konsentris dengan acervuli oranye di seluruh permukaan buah, dan berbeda dari busuk Phytophthora yang lembek dan berlendir. BER tidak menular.
- **Pemicu di Indonesia**: irigasi tidak konsisten (basah lalu kering), pH tanah rendah, pupuk K dan N berlebih yang kompetisi dengan Ca, varietas keriting berbuah panjang lebih rentan.
- **Catatan**: Ca cukup di tanah belum tentu cukup di buah karena masalah translokasi.

### Defisiensi magnesium (Mg)
- **Gejala visual khas**: klorosis interveinal pada daun tua, area antar tulang daun menguning sementara tulang daun tetap hijau (pola "Christmas tree"), kemudian seluruh daun menguning dan rontok dari bawah ke atas.
- **Lokasi**: daun tua dulu (Mg mobile dalam floem).
- **Pembeda dari penyakit**: tidak ada vein clearing seperti virus kuning, tidak ada lesi atau bintik patogen, distribusi simetris kanan-kiri daun.
- **Pemicu di Indonesia**: tanah masam, pemupukan K berlebih (antagonisme), kurang dolomit.

### Defisiensi kalium (K)
- **Gejala visual khas**: tepi daun tua menguning lalu mengering dan mati (marginal scorch), sering disertai bercak merah kecoklatan di antara tulang daun, daun mengeriting sedikit.
- **Lokasi**: daun tua dulu.
- **Pembeda dari penyakit**: distribusi merata di tepi daun, tidak ada lesi diskret, buah kecil dan kualitas buruk.

### Defisiensi nitrogen (N)
- **Gejala visual khas**: seluruh daun bawah menguning pucat (bukan klorosis interveinal), daun lebih kecil, batang tipis, pertumbuhan kerdil.
- **Pembeda dari penyakit**: warna kuning seragam, tidak ada bercak, tidak ada vein clearing.

### Defisiensi besi (Fe)
- **Gejala visual khas**: klorosis interveinal pada daun muda (pucuk), tulang daun tetap hijau gelap, tampak seperti jaringan hijau di atas latar kuning pucat. Pada infeksi berat daun muda hampir putih.
- **Lokasi**: daun muda di pucuk (Fe immobile).
- **Pembeda dari Mg**: Mg di daun tua, Fe di daun muda. Tidak ada cupping seperti virus.
- **Pemicu di Indonesia**: pH tanah terlalu tinggi (alkalin), tergenang air, kompetisi dengan Mn.

### Defisiensi boron (B)
- **Gejala visual khas**: pucuk mati, daun muda tebal dan rapuh, deformasi bunga, buah retak memanjang, bagian dalam buah berlubang gabus.
- **Pembeda dari penyakit**: kerusakan struktural (retak, deformasi) bukan lesi nekrotik patogen.

## 6. Kondisi abiotik dan gangguan fisik

- **Sunscald pada buah**: bercak putih kekuningan di sisi buah yang terkena matahari langsung setelah daun rontok atau pemangkasan berlebih, kulit buah menjadi tipis dan transparan, mudah salah dibaca sebagai antraknosa awal padahal tidak ada acervuli.
- **Heat cracking**: retakan radial atau konsentris pada buah merah saat hujan setelah kemarau panjang, akibat ekspansi cepat buah. Sering memicu infeksi sekunder antraknosa.
- **Genangan dan asfiksia akar**: layu seperti penyakit tetapi tidak ada lesi vaskular, daun bawah menguning dan rontok cepat. Sering misclassified sebagai layu fusarium.
- **Fitotoksisitas pestisida**: bercak terbakar tidak teratur dengan distribusi seragam pada daun yang terpapar drift, sering simetris pada satu sisi tanaman menghadap sumber semprot. Salah klasifikasi sebagai bakteri atau jamur.
- **Kerusakan angin atau hujan deras**: daun robek di tepi, lesi coklat di tulang daun bekas patah, berbeda dari penyakit karena ada robekan mekanis kasar.
- **Kerusakan dingin (chilling injury)**: di dataran tinggi pada pagi berkabut, bercak coklat tidak teratur pada daun muda. Jarang terjadi tetapi mungkin di Dieng atau Tana Toraja.

## 7. Phenology dan stadia tanaman untuk konteks scan

| Stadia | Umur HST | Penyakit dan hama dominan | Catatan UI |
|---|---|---|---|
| Pembibitan | 0 sampai 30 | Damping-off, kutu kebul awal | Daun masih sangat kecil, model perlu dataset bibit terpisah |
| Vegetatif | 30 sampai 60 | Virus kuning, thrips, tungau, layu fusarium awal | Stadia paling kritis untuk virus, deteksi dini bernilai tinggi |
| Berbunga | 60 sampai 80 | Thrips, layu bakteri, blossom drop | Bunga rontok bisa dikira penyakit, padahal bisa karena thrips atau heat |
| Buah hijau | 80 sampai 100 | Antraknosa laten, lalat buah, BER awal | Antraknosa belum tampak, deteksi sulit |
| Buah masak | 100 sampai 130 | Antraknosa nyata, sunscald, heat cracking | Stadia paling banyak gejala buah |
| Pasca-panen | setelah panen | Antraknosa berkembang, busuk Phytophthora | Penting untuk grading kualitas |

UI Agri-Scan idealnya menanyakan stadia tanaman sebelum prediksi, atau model multi-task yang sekaligus memprediksi stadia.

## 8. Tantangan khusus untuk computer vision

- **Variasi morfologi varietas**: cabai keriting, besar, dan rawit punya bentuk daun, ukuran daun, dan habit tanaman berbeda. Daun rawit lebih kecil dan lonjong, daun cabai besar lebar dan mengkilap. Model yang dilatih hanya pada satu tipe akan gagal saat melihat tipe lain.
- **Konfusi early-stage gejala**: antraknosa daun, Cercospora awal, dan bercak bakteri Xanthomonas semuanya berupa bercak kecil coklat 2 sampai 5 mm. Pembedaan butuh detail seperti ada tidaknya pusat putih, halo kuning, dan acervuli.
- **Konfusi virus dengan tungau dan kutu**: ketiganya menyebabkan keriting daun. Arah cupping (atas vs bawah), ada tidaknya gloss tembaga, dan koloni serangga jadi pembeda kunci.
- **Pencahayaan kebun**: golden hour memberi warna kekuningan palsu yang bisa memicu false positive klorosis. Naungan partial menyebabkan kontras lesi rendah. Petani sering scan saat siang terik dengan bayangan tajam yang mengaburkan lesi konsentris.
- **Dataset bias**: PlantVillage seluruhnya kondisi lab, satu daun, latar netral. Kebun cabai Indonesia adalah hutan kecil dengan banyak daun tumpang tindih.
- **Co-infection**: antraknosa plus busuk Phytophthora pada buah yang sama, atau virus kuning plus tungau pada daun yang sama, sering terjadi tetapi tidak tertangkap dataset single-label.
- **Tanaman sehat varietas tidak biasa**: cabai dengan daun ungu (varietas hias) bisa dikira virus, padahal pigmentasi alami.
- **Kotoran lapangan**: percikan tanah, debu, jejak siput, residu pupuk daun bisa menyerupai lesi.

## 9. Dataset terbuka relevan untuk training

- **PlantVillage**: 54.303 gambar, 38 kelas, termasuk Pepper bell Bacterial spot dan Pepper bell healthy. Lisensi CC0 atau MIT tergantung mirror. Kekuatan: ukuran besar dan label bersih. Kelemahan: hanya bell pepper (bukan cabai keriting atau rawit khas Indonesia), kondisi lab, satu daun per gambar, tidak cover antraknosa, virus kuning, atau thrips.
- **PlantDoc**: 2.482 gambar, 29 kelas, termasuk bell pepper dan tomato dalam kondisi lapangan. Kekuatan: in-the-wild, lebih realistis. Kelemahan: ukuran kecil per kelas, tidak cover spesifik penyakit cabai Indonesia.
- **Plantix open knowledge images**: koleksi gambar referensi dengan label penyakit termasuk antraknosa Capsicum, tetapi tidak dataset training resmi.
- **Mendeley Data dan Kaggle datasets**: beberapa dataset cabai dari peneliti India dan Bangladesh, sering kelas bercak daun dan virus, bukan calibrated untuk strain Indonesia.
- **Dataset Indonesia spesifik**: hampir tidak ada dataset publik dari Balitsa, BRIN, atau IPB untuk cabai dengan label penyakit berskala. Beberapa skripsi UGM, Unpad, IPB punya dataset internal kecil (di bawah 1.000 gambar) yang tidak dirilis publik. Inilah gap utama. Agri-Scan kemungkinan perlu membangun dataset sendiri dengan kerjasama Balitsa atau perguruan tinggi.
- **AICrowd Plant Pathology dan Kaggle Pepper Diseases**: ukuran sedang, fokus kelas terbatas (2 sampai 6), tidak cover virus kuning atau tungau.
- **Catatan jujur**: coverage Indonesia untuk cabai sangat tipis. Hampir semua dataset publik adalah bell pepper Eropa atau cabai India. Untuk Agri-Scan diperlukan upaya pengumpulan dataset lokal terstruktur dengan partisipasi penyuluh dan petani, idealnya dengan field labeler yang terlatih plant pathology.

## 10. Sumber referensi

- [10 Provinsi Penghasil Cabai Rawit Terbesar di Indonesia 2024](https://data.goodstats.id/statistic/10-provinsi-penghasil-cabai-rawit-terbesar-di-indonesia-2024-Yba4N) GoodStats Data berdasarkan BPS, 2024. Data sentra produksi nasional.
- [Outlook Cabai 2024](https://satudata.pertanian.go.id/assets/docs/publikasi/OUTLOOK_CABAI_2024_.pdf) Pusat Data dan Sistem Informasi Pertanian, Kementan, 2024. Analisis kinerja perdagangan dan produksi cabai.
- [Buku Angka Tetap Hortikultura 2024](https://hortikultura.pertanian.go.id/wp-content/uploads/2025/08/buku_ATAP_2024.pdf) Direktorat Jenderal Hortikultura, 2025. Data produksi resmi cabai dan tomat per provinsi.
- [Penyakit Antraknosa pada Tanaman Cabai](https://distan.bulelengkab.go.id/informasi/detail/artikel/48_penyakit-antraknosa-pada-tanaman-cabai) Dinas Pertanian Buleleng, 2024. Panduan diagnosis lapangan antraknosa.
- [Colletotrichum spp. Penyebab Penyakit Antraknosa pada Cabai Merah di Ciapus, Bogor](https://journal.uinjkt.ac.id/index.php/kauniyah/article/view/27460) Al-Kauniyah Jurnal Biologi UIN Jakarta, 2023. Identifikasi spesies Colletotrichum di Indonesia.
- [Penyakit Daun Keriting Kuning Cabai di Indonesia](https://jurnal.ugm.ac.id/jpti/article/view/11941) Jurnal Perlindungan Tanaman Indonesia UGM, 2016. Tinjauan komprehensif Begomovirus pada cabai Indonesia.
- [Identifikasi Molekuler Begomovirus di Sumatera Barat](https://www.researchgate.net/publication/337677899_Identifikasi_Molekuler_Begomovirus_Penyebab_Penyakit_Kuning_Keriting_pada_Tanaman_Cabai_Capsicum_annum_L_di_Sumatera_Barat) Universitas Andalas, 2019. Karakterisasi strain regional.
- [Populasi Thrips parvispinus pada Cabai Besar di Bali](https://journal.trunojoyo.ac.id/agrovigor/article/view/9237) Agrovigor Jurnal Agroekoteknologi, 2021. Studi populasi T. parvispinus Bali.
- [Biologi dan Statistik Demografi Thrips parvispinus pada Cabai](https://jurnal.pei-pusat.org/index.php/jei/article/view/179) Jurnal Entomologi Indonesia, 2018. Data biologis hama T. parvispinus.
- [Penyakit Bercak Daun Serkospora pada Cabai](https://distankan.bulelengkab.go.id/informasi/detail/artikel/98_penyakit-bercak-daun-serkospora-cercospora-capsici-pada-tanaman-cabai) Dinas Pertanian Buleleng, 2024. Panduan visual Cercospora.
- [Karakterisasi Morfologi Daun Cabai Rawit Terinfeksi Cercospora capsici di Lombok Timur](https://jurnalhpt.ub.ac.id/index.php/jhpt/article/view/416) Jurnal HPT Universitas Brawijaya, 2023. Studi morfologi infeksi Cercospora.
- [Seri Hama dan Penyakit Cabai: Phytophthora](https://digitani.ipb.ac.id/seri-hama-dan-penyakit-cabai-rebah-semai-busuk-batang-akar-buah-phytophthora/) IPB Digitani, 2023. Seri panduan plant pathology IPB.
- [Seri Hama dan Penyakit Cabai: Virus Kuning](https://digitani.ipb.ac.id/seri-hama-dan-penyakit-cabai-virus-kuning/) IPB Digitani, 2023. Diagnosis Begomovirus untuk petani.
- [Penyakit Antraknosa Patek pada Tanaman Cabai](https://nufarm.com/id/penyakit-antraknosa/) Nufarm Indonesia, 2023. Panduan industri untuk pengendalian antraknosa (perlu validasi independen karena sumber industri).
