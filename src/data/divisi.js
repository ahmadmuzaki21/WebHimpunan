// Helper tunggal penamaan foto
export const FOTO_DIVISI_EXT = "png"; // Foto divisi aktif menggunakan file .png
export const FOTO_ANGGOTA_EXT = "png"; // Foto anggota & pimpinan aktif menggunakan file .png
export const fotoAnggota = (slug) =>
  `/images/anggota/${slug}.${FOTO_ANGGOTA_EXT}`;
export const fotoDivisi = (id) => `/images/divisi/${id}.${FOTO_DIVISI_EXT}`;

// Pemetaan foto program kerja sesuai file gambar aktual di public/images/program/ (.jpg, .jpeg, .JPG, .png)
const programFotoMap = {
  pelantikan: "/images/program/pelantikan.JPG",
  mushim: "/images/program/mushim.jpg",
  "informatic-go-to-school": "/images/program/sosialisasi-prodi-igts.jpeg",
  "safari-himpunan": "/images/program/safari-himpunan.jpeg",
  bukber: "/images/program/bukber.jpeg",
  "keran-air": "/images/program/keran-air.jpeg",
  ldko: "/images/program/ldko.jpg",
  oprec: "/images/program/oprec.jpg",
  "edu-connect": "/images/program/edu-connect.JPG",
  "tech-share": "/images/program/tech-share.png",
  "pengelolaan-sosial-media": "/images/program/pengelolaan-sosial-media.png",
  "pembuatan-berita-acara": "/images/program/pembuatan-berita-acara.jpeg",
  wirausaha: "/images/program/wirausaha.jpeg",
  "pembuatan-pdh": "/images/program/pembuatan-pdh.jpeg",
};

export const fotoProgram = (id) =>
  programFotoMap[id] || `/images/program/${id}.jpeg`;

export const divisiList = [
  {
    id: "bph",
    nama: "BPH",
    label: "BPH",
    deskripsiSingkat: "Badan Pengurus Harian himpunan",
    jumlahAnggota: 4,
    foto: fotoDivisi("bph"),
    deskripsi:
      "BPH berperan penting untuk menjaga efektivitas, kelancaran kegiatan, serta memastikan setiap keputusan yang bersifat mendesak dapat ditangani dengan cepat dan tepat.",

    anggota: [
      {
        nama: "Sobri Iqbal S.",
        jabatan: "Ketua Himpunan",
        foto: fotoAnggota("sobri-iqbal"),
      },
      {
        nama: "Uyut Fikri N.",
        jabatan: "Wakil Ketua Himpunan",
        foto: fotoAnggota("uyut-fikri"),
      },
      {
        nama: "Zulfa Angelita H.",
        jabatan: "Sekretaris Himpunan",
        foto: fotoAnggota("zulfa-angelita"),
      },
      {
        nama: "Faiqotun Nisa",
        jabatan: "Bendahara Himpunan",
        foto: fotoAnggota("faiqotun-nisa"),
      },
    ],
    program: [
      {
        id: "pelantikan",
        departemen: "BPH",
        judul: "Pelantikan",
        penanggungJawab: "BPH",
        deskripsi:
          "Pelantikan adalah agenda resmi yang diselenggarakan untuk mengesahkan, mengambil sumpah jabatan, dan menyerahkan tongkat estafet kepengurusan dari pengurus lama kepada pengurus baru yang telah terpilih",
        foto: fotoProgram("pelantikan"),
        link: "#",
      },
      {
        id: "mushim",
        departemen: "BPH",
        judul: "MUSHIM (Musyawarah Himpunan)",
        penanggungJawab: "BPH",
        deskripsi:
          "MUSHIM (Musyawarah Himpunan) adalah forum sidang resmi tertinggi dalam organisasi mahasiswa yang berfungsi sebagai ajang evaluasi total, akuntabilitas, dan penetapan nasib kepengurusan di akhir masa bakti.",
        foto: fotoProgram("mushim"),
        link: "#",
      },
    ],
  },
  {
    id: "eksos",
    nama: "Divisi Eksos",
    label: "Divisi",
    deskripsiSingkat: "Divisi Eksternal dan Sosial",
    jumlahAnggota: 5,
    foto: fotoDivisi("eksos"),
    deskripsi: "Divisi yang mengatur segala urusan diluar lingkup HIMAFORTIC.",
    ketua: {
      nama: "M. Farid Donovant",
      jabatan: "Ketua Divisi",
      foto: fotoAnggota("farid-donovant"),
    },
    anggota: [
      {
        nama: "M. Farid Donovant",
        jabatan: "Ketua Divisi",
        foto: fotoAnggota("farid-donovant"),
      },
      {
        nama: "Tiara Faradila",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("tiara-faradila"),
      },
      {
        nama: "Rachmat H.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("rachmat-h"),
      },
      {
        nama: "Yunan Eska R.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("yunan-eska"),
      },
      {
        nama: "Hibah Laila M.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("hibah-laila"),
      },
    ],
    program: [
      {
        id: "Informatic go to school",
        departemen: "Divisi Eksos",
        judul: "Informatic Go To School",
        penanggungJawab: "Divisi Eksos",
        deskripsi:
          "Kegiatan ini bertujuan untuk memberikan edukasi mengenai pemanfaatan teknologi informasi, mengenalkan prospek bidang studi IT, serta melakukan promosi program studi Sistem Informasi dan Informatika UNUGHA Cilacap.",
        foto: fotoProgram("informatic-go-to-school"),
        link: "#",
      },
      {
        id: "safari-himpunan",
        departemen: "Divisi Eksos",
        judul: "Safari Himpunan",
        penanggungJawab: "Divisi Eksos",
        deskripsi:
          "Kegiatan Safari Himpunan merupakan program kunjungan silaturahmi dan pertukaran informasi antar-himpunan mahasiswa, antar-kampus yang berbeda.",
        foto: fotoProgram("safari-himpunan"),
        link: "#",
      },
    ],
  },
  {
    id: "psdm",
    nama: "Divisi PSDM",
    label: "Divisi",
    deskripsiSingkat: "Pemberdayaan Sumber Daya Mahasiswa",
    jumlahAnggota: 6,
    foto: fotoDivisi("psdm"),
    deskripsi:
      "PSDM merupakan bidang yang mengurus dan mencetak  kader HIMAFORTIC.",
    ketua: {
      nama: "Brilian Helfanindo S.",
      jabatan: "Ketua Divisi",
      foto: fotoAnggota("brilian-helfanindo"),
    },
    anggota: [
      {
        nama: "Brilian Helfanindo S.",
        jabatan: "Ketua Divisi",
        foto: fotoAnggota("brilian-helfanindo"),
      },
      {
        nama: "Zivana Rodian S.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("zivana-rodian"),
      },
      {
        nama: "Zakaria Ilham",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("zakaria-ilham"),
      },
      {
        nama: "Shofi Al Munawwar",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("shofi-al-munawwar"),
      },
      {
        nama: "Neza Ismawardani",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("neza-ismawardani"),
      },
      {
        nama: "Nadiya Arifa",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("nadiya-arifa"),
      },
    ],
    program: [
      {
        id: "bukber",
        departemen: "Divisi PSDM",
        judul: "Bukber",
        penanggungJawab: "Divisi PSDM",
        deskripsi:
          "Program kerja buka bersama dan bagi-bagi takjil berfungsi sebagai sarana untuk mempererat tali silaturahmi, meningkatkan rasa kekeluargaan dan solidaritas antaranggota himpunan, serta menjadi wadah untuk menumbuhkan kepedulian sosial melalui kegiatan berbagi kepada sesama. ",
        foto: fotoProgram("bukber"),
        link: "#",
      },
      {
        id: "keran-air",
        departemen: "Divisi PSDM",
        judul: "Keran Air (kritik dan saran anak informatika)",
        penanggungJawab: "Divisi PSDM",
        deskripsi:
          "Keran Air berperan sebagai media transparansi, komunikasi dua arah, dan jembatan aspirasi bagi seluruh mahasiswa aktif maupun internal pengurus Informatika.",
        foto: fotoProgram("keran-air"),
        link: "#",
      },
      {
        id: "ldko",
        departemen: "Divisi PSDM",
        judul: "LDKO",
        penanggungJawab: "Divisi PSDM",
        deskripsi:
          "LDKO berfungsi sebagai sistem kaderisasi krusial untuk menciptakan regenerasi kepengurusan yang jelas dan berkelanjutan di lingkup program studi.",
        foto: fotoProgram("ldko"),
        link: "#",
      },
      {
        id: "oprec",
        departemen: "Divisi PSDM",
        judul: "OPREC",
        penanggungJawab: "Divisi PSDM",
        deskripsi:
          "Oprek berperan sebagai sistem pendukung dan pengenalan bagi mahasiswa baru di dunia akademis terutama dalam konteks program studi.",
        foto: fotoProgram("oprec"),
        link: "#",
      },
    ],
  },
  {
    id: "tekwan",
    nama: "Divisi Tekwan",
    label: "Divisi",
    deskripsiSingkat: "Teknologi dan Keilmuan",
    jumlahAnggota: 7,
    foto: fotoDivisi("tekwan"),
    deskripsi:
      " Bidang ini berperan sebagai wadah untuk mengembangkan serta mengelola aspek keilmuan di HIMAFORTIC.",
    ketua: {
      nama: "Ahmad Muzaki",
      jabatan: "Ketua Divisi",
      foto: fotoAnggota("ahmad-muzaki"),
    },
    anggota: [
      {
        nama: "Ahmad Muzaki",
        jabatan: "Ketua Divisi",
        foto: fotoAnggota("ahmad-muzaki"),
      },
      {
        nama: "Jafar Khotob",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("jafar-khotob"),
      },
      {
        nama: "Nuril Faiz",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("nuril-faiz"),
      },
      {
        nama: "Abi Wibawanto",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("abi-wibawanto"),
      },
      {
        nama: "M. Gufron Assafii",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("gufron-assafii"),
      },
      {
        nama: "Yusuf Juli Nur C.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("yusuf-juli"),
      },
      {
        nama: "Tomi Utama",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("tomi-utama"),
      },
    ],
    program: [
      {
        id: "edu-connect",
        departemen: "Divisi Tekwan",
        judul: "Edu Connect x Rakerwil Permikomnas",
        penanggungJawab: "Divisi Tekwan",
        deskripsi:
          "Talk Show AI : Fundamental dan Etika Penggunaan AI sebagai Langkah Awal Mahasiswa dan Pelajar di Era Teknologi Cerdas.",
        foto: fotoProgram("edu-connect"),
        link: "#",
      },
      {
        id: "tech-share",
        departemen: "Divisi Tekwan",
        judul: "Tech Share",
        penanggungJawab: "Divisi Tekwan",
        deskripsi:
          "Tech Share merupakan program kerja yang bertujuan untuk membagikan pengetahuan dan pengalaman terkait teknologi, serta memberikan wawasan baru kepada mahasiswa dalam menghadapi perkembangan teknologi yang pesat.",
        foto: fotoProgram("tech-share"),
        link: "#",
      },
    ],
  },
  {
    id: "kominfo",
    nama: "Divisi Kominfo",
    label: "Divisi",
    deskripsiSingkat: "komunikasi dan informasi",
    jumlahAnggota: 6,
    foto: fotoDivisi("kominfo"),
    deskripsi:
      "Divisi Kominfo adalah bidang yang mengatur dan mengelola seluruh aset dan kekayaan digital di HIMAFORTIC.",
    ketua: {
      nama: "Gita Wahyuni",
      jabatan: "Ketua Divisi",
      foto: fotoAnggota("gita-wahyuni"),
    },
    anggota: [
      {
        nama: "Gita Wahyuni",
        jabatan: "Ketua Divisi",
        foto: fotoAnggota("gita-wahyuni"),
      },
      {
        nama: "Anggun Agistina",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("anggun-agistina"),
      },
      {
        nama: "Habibi Abibullah H. N.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("habibi-abibullah"),
      },
      {
        nama: "Millaty Umma H.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("millaty-umma"),
      },
      {
        nama: "Septiadi Nugroho",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("septiadi-nugroho"),
      },
      {
        nama: "M Syafiq M.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("syafiq-m"),
      },
    ],
    program: [
      {
        id: "pengelolaan-sosial-media",
        departemen: "Divisi Kominfo",
        judul: "Pengelolaan Sosial Media",
        penanggungJawab: "Divisi Kominfo",
        deskripsi:
          "Mengelola dan menyebarkan informasi melalui media sosial Instagram dan TikTok..",
        foto: fotoProgram("pengelolaan-sosial-media"),
        link: "#",
      },
      {
        id: "pembuatan-berita-acara",
        departemen: "Divisi Kominfo",
        judul: "Pembuatan Berita Acara",
        penanggungJawab: "Divisi Kominfo",
        deskripsi:
          "Sebagai media untuk menyampaikan informasi dan mempublikasikan berbagai kegiatan serta peringatan hari besar.",
        foto: fotoProgram("pembuatan-berita-acara"),
        link: "#",
      },
    ],
  },
  {
    id: "ekraf",
    nama: "Divisi Ekraf",
    label: "Divisi",
    deskripsiSingkat: "Ekonomi kreatif",
    jumlahAnggota: 5,
    foto: fotoDivisi("ekraf"),
    deskripsi:
      "Divisi yang bertanggung jawab dalam pencarian dana untuk dapat membantu keuangan dalam kinerja HIMAFORTIC.",
    ketua: {
      nama: "Dhiane Isya N.",
      jabatan: "Ketua Divisi",
      foto: fotoAnggota("dhiane-isya"),
    },
    anggota: [
      {
        nama: "Dhiane Isya N.",
        jabatan: "Ketua Divisi",
        foto: fotoAnggota("dhiane-isya"),
      },
      {
        nama: "Suci Nur K.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("suci-nur"),
      },
      {
        nama: "Nabila Safira A. Z.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("nabila-safira"),
      },
      {
        nama: "Najwa Zahira",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("najwa-zahira"),
      },
      {
        nama: "Dian Ayu W. R.",
        jabatan: "Anggota Divisi",
        foto: fotoAnggota("dian-ayu"),
      },
    ],
    program: [
      {
        id: "wirausaha",
        departemen: "Divisi Ekraf",
        judul: "Wirausaha",
        penanggungJawab: "Divisi Ekraf",
        deskripsi:
          "Kegiatan Wirausaha merupakan salah satu program kerja Divisi Ekonomi Kreatif (EKRAF) yang berfokus pada pengembangan kegiatan usaha di lingkungan mahasiswa",
        foto: fotoProgram("wirausaha"),
        link: "#",
      },
      {
        id: "pembuatan-pdh",
        departemen: "Divisi Ekraf",
        judul: "Pembuatan PDH",
        penanggungJawab: "Divisi Ekraf",
        deskripsi:
          "Kegiatan ini bertujuan untuk menyediakan PDH sebagai identitas dan atribut resmi anggota HIMAFORTIC serta mahasiswa Informatika lainnya.",
        foto: fotoProgram("pembuatan-pdh"),
        link: "#",
      },
    ],
  },
];
