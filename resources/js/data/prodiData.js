// resources/js/data/prodiData.js
// Data statis Program Studi D-III Administrasi Bisnis Polinema

export const prodiInfo = {
  nama: 'D-III Administrasi Bisnis',
  jurusan: 'Jurusan Administrasi Niaga',
  kampus: 'Politeknik Negeri Malang',
  singkatan: 'Polinema',
  akreditasi: 'Baik Sekali',
  lembagaAkreditasi: 'LAMEMBA / BAN-PT',
  gelar: 'Ahli Madya Administrasi Bisnis (A.Md.A.B.)',
  masaStudi: '3 Tahun / 6 Semester',
  keterserapanKerja: '92%',
  mitraDUDI: '120+',
  visi: 'Menjadi program studi vokasi unggul di bidang administrasi bisnis yang menghasilkan lulusan kompeten, berkarakter, dan berdaya saing di tingkat nasional maupun internasional pada tahun 2030.',
  misi: [
    'Menyelenggarakan pendidikan vokasi berbasis praktik industri (60% praktik, 40% teori) yang adaptif terhadap kebutuhan dunia usaha dan dunia industri (DUDI).',
    'Melaksanakan Praktik Kerja Lapangan (PKL) minimal 6 bulan di perusahaan mitra untuk membentuk kompetensi profesional mahasiswa.',
    'Memfasilitasi mahasiswa dalam uji kompetensi sertifikasi melalui Lembaga Sertifikasi Profesi (LSP) Polinema yang telah diakui BNSP.',
    'Membangun jaringan kerjasama yang luas dengan mitra DUDI, alumni, dan lembaga pemerintahan untuk pengembangan kurikulum berbasis industri.',
    'Mendorong penelitian terapan dan pengabdian masyarakat yang relevan dengan kebutuhan sektor bisnis dan administrasi.',
  ],
};

export const dataDosen = [
  {
    id: 1,
    nama: 'Dr. Dra. Sri Wilujeng, M.M.',
    kodeDosen: 'ADM-001',
    nidn: '0012056801',
    jabatan: 'Lektor Kepala',
    pendidikan: 'S3 Ilmu Manajemen – Universitas Brawijaya',
    bidangKeahlian: 'Manajemen SDM',
    fokusRiset: 'Pengembangan Organisasi, Budaya Kerja, Kepemimpinan Vokasi',
    foto: null,
  },
  {
    id: 2,
    nama: 'Drs. Eko Winaryanto, M.M.',
    kodeDosen: 'ADM-002',
    nidn: '0005036204',
    jabatan: 'Lektor',
    pendidikan: 'S2 Manajemen – Universitas Gadjah Mada',
    bidangKeahlian: 'Manajemen Pemasaran',
    fokusRiset: 'Strategi Pemasaran Digital, Perilaku Konsumen, Branding UMKM',
    foto: null,
  },
  {
    id: 3,
    nama: 'Hesti Respatiningsih, S.E., M.M.',
    kodeDosen: 'ADM-003',
    nidn: '0014077204',
    jabatan: 'Lektor',
    pendidikan: 'S2 Manajemen Bisnis – Institut Pertanian Bogor',
    bidangKeahlian: 'Kewirausahaan',
    fokusRiset: 'Ekosistem Startup, Usaha Mikro Kecil Menengah, Kewirausahaan Sosial',
    foto: null,
  },
  {
    id: 4,
    nama: 'Dra. Ninik Lukiana, M.M.',
    kodeDosen: 'ADM-004',
    nidn: '0023096601',
    jabatan: 'Lektor Kepala',
    pendidikan: 'S2 Manajemen – Universitas Brawijaya',
    bidangKeahlian: 'Manajemen Keuangan',
    fokusRiset: 'Analisis Keuangan Perusahaan, Akuntansi Manajerial, Perpajakan Bisnis',
    foto: null,
  },
  {
    id: 5,
    nama: 'Mohammad Ridwan Basalamah, S.E., M.M.',
    kodeDosen: 'ADM-005',
    nidn: '0017088501',
    jabatan: 'Asisten Ahli',
    pendidikan: 'S2 Manajemen – Universitas Negeri Malang',
    bidangKeahlian: 'Administrasi Perkantoran',
    fokusRiset: 'Transformasi Digital Perkantoran, Manajemen Arsip, Korespondensi Bisnis',
    foto: null,
  },
  {
    id: 6,
    nama: 'Rini Kartikasari, S.AB., M.AB.',
    kodeDosen: 'ADM-006',
    nidn: '0008099201',
    jabatan: 'Tenaga Pengajar',
    pendidikan: 'S2 Administrasi Bisnis – Universitas Brawijaya',
    bidangKeahlian: 'E-Commerce & Bisnis Digital',
    fokusRiset: 'Platform Digital, Logistics E-Commerce, Transformasi Bisnis Berbasis Teknologi',
    foto: null,
  },
];

export const dataAlumni = [
  {
    id: 1,
    nama: 'Aninda Putri Rahayu, A.Md.A.B.',
    tahunLulus: 2021,
    angkatan: 2018,
    perusahaan: 'PT Bank Rakyat Indonesia (Persero) Tbk.',
    jabatan: 'Customer Service Officer',
    sektor: 'Perbankan',
    sektorLabel: 'Perbankan',
    testimoni: 'Kuliah di D-III Administrasi Bisnis Polinema membentuk saya menjadi profesional yang siap kerja. Praktik langsung di bank saat PKL sangat membantu proses adaptasi kerja.',
    kota: 'Malang',
  },
  {
    id: 2,
    nama: 'Bagas Dwi Santoso, A.Md.A.B.',
    tahunLulus: 2020,
    angkatan: 2017,
    perusahaan: 'PT Telkom Indonesia (Persero) Tbk.',
    jabatan: 'Business Account Manager',
    sektor: 'BUMN',
    sektorLabel: 'BUMN',
    testimoni: 'Kurikulum berbasis industri dan sertifikasi BNSP dari Polinema menjadi nilai lebih saya saat rekrutmen. Prodi ini benar-benar mempersiapkan lulusan untuk bersaing di dunia kerja nyata.',
    kota: 'Surabaya',
  },
  {
    id: 3,
    nama: 'Citra Maharani, A.Md.A.B.',
    tahunLulus: 2022,
    angkatan: 2019,
    perusahaan: 'Dinas Perindustrian dan Perdagangan Kota Malang',
    jabatan: 'Staf Administrasi Pemerintahan',
    sektor: 'Pemerintahan',
    sektorLabel: 'Pemerintahan',
    testimoni: 'Saya bangga menjadi alumni Prodi AB Polinema. Ilmu administrasi yang diajarkan sangat relevan dengan pekerjaan saya di lingkungan pemerintahan.',
    kota: 'Malang',
  },
  {
    id: 4,
    nama: 'Dian Fitria Ningrum, A.Md.A.B.',
    tahunLulus: 2021,
    angkatan: 2018,
    perusahaan: 'CV Mitra Usaha Sejahtera (Usaha Mandiri)',
    jabatan: 'Founder & CEO',
    sektor: 'Wirausaha',
    sektorLabel: 'Wirausaha',
    testimoni: 'Mata kuliah Kewirausahaan dan bimbingan dosen memberikan saya keberanian dan bekal untuk membuka usaha sendiri. Sekarang saya mengelola bisnis ekspor kerajinan dengan 15 karyawan.',
    kota: 'Batu',
  },
  {
    id: 5,
    nama: 'Erik Prasetyo Wibowo, A.Md.A.B.',
    tahunLulus: 2019,
    angkatan: 2016,
    perusahaan: 'PT Gudang Garam Tbk.',
    jabatan: 'Admin Sales & Distribution',
    sektor: 'Manufaktur',
    sektorLabel: 'Manufaktur',
    testimoni: 'Pengalaman PKL 6 bulan adalah yang paling berharga. Saya langsung diterima kerja di perusahaan tempat PKL karena sudah familiar dengan sistem operasional mereka.',
    kota: 'Kediri',
  },
  {
    id: 6,
    nama: 'Fatimah Azzahra, A.Md.A.B.',
    tahunLulus: 2023,
    angkatan: 2020,
    perusahaan: 'PT Shopee International Indonesia',
    jabatan: 'Merchant Operations Staff',
    sektor: 'E-Commerce',
    sektorLabel: 'E-Commerce',
    testimoni: 'Prodi AB Polinema memberi saya fondasi kuat di administrasi bisnis digital. Pembelajaran berbasis studi kasus nyata sangat membantu saya beradaptasi dengan cepat di startup teknologi.',
    kota: 'Jakarta',
  },
];

export const dataPrestasi = [
  {
    id: 1,
    judul: 'Juara I Kompetisi Manajemen Bisnis Indonesia Antar Politeknik (KMBIA)',
    tingkat: 'Nasional',
    tahun: 2024,
    kategori: 'Business Plan & Presentasi',
    delegasi: ['Revina Aulia Sari', 'Muhammad Fauzan Ramadhan'],
    penyelenggara: 'Politeknik Negeri Jakarta',
    peringkat: '1',
    icon: '🥇',
  },
  {
    id: 2,
    judul: 'Juara II National Polytechnic English Olympics (NPEO) – Business English',
    tingkat: 'Nasional',
    tahun: 2023,
    kategori: 'Debat & Presentasi Bahasa Inggris',
    delegasi: ['Annisa Kartika Dewi'],
    penyelenggara: 'Politeknik Negeri Bandung',
    peringkat: '2',
    icon: '🥈',
  },
  {
    id: 3,
    judul: 'Juara III Olimpiade Vokasi Indonesia (OLIVIA) Bidang Administrasi',
    tingkat: 'Nasional',
    tahun: 2024,
    kategori: 'Olimpiade Administrasi Vokasi',
    delegasi: ['Galih Nugroho Santoso', 'Lestari Purnama Dewi'],
    penyelenggara: 'Direktorat Jenderal Pendidikan Vokasi – Kemendikbud',
    peringkat: '3',
    icon: '🥉',
  },
  {
    id: 4,
    judul: 'Best Presentation – ASEAN Polytechnic Challenge on Business Innovation',
    tingkat: 'Internasional',
    tahun: 2023,
    kategori: 'Business Innovation & Entrepreneurship',
    delegasi: ['Zahra Maulida Hasanah', 'Rafi Ahmad Firdaus'],
    penyelenggara: 'SEAMEO VOCTECH Brunei Darussalam',
    peringkat: 'Best',
    icon: '🌟',
  },
  {
    id: 5,
    judul: 'Lolos Pendanaan PKM Kewirausahaan (PKM-K) DIKTI',
    tingkat: 'Nasional',
    tahun: 2024,
    kategori: 'Program Kreativitas Mahasiswa',
    delegasi: ['Naufal Rizki Pratama', 'Indah Permatasari', 'Bagas Ramadhan'],
    penyelenggara: 'Belmawa – Direktorat Jenderal Pendidikan Tinggi',
    peringkat: 'Lolos Pendanaan',
    icon: '💡',
  },
  {
    id: 6,
    judul: 'Juara I Lomba Desain Brosur Bisnis – Expo Vokasi Jawa Timur',
    tingkat: 'Regional',
    tahun: 2024,
    kategori: 'Desain & Komunikasi Bisnis',
    delegasi: ['Sinta Oktavia Ramadhani'],
    penyelenggara: 'Dinas Pendidikan Provinsi Jawa Timur',
    peringkat: '1',
    icon: '🏆',
  },
];

export const dataGaleri = [
  {
    id: 1,
    judul: 'Praktikum Laboratorium Perkantoran Digital',
    kategori: 'Praktikum Lab',
    tanggal: '15 Maret 2024',
    deskripsi: 'Mahasiswa mengikuti praktikum simulasi pengelolaan administrasi perkantoran berbasis teknologi di Laboratorium Perkantoran Digital Polinema, dilengkapi perangkat komputer terkini dan sistem manajemen dokumen terintegrasi.',
    emoji: '💻',
    color: '#7543A0',
  },
  {
    id: 2,
    judul: 'Kuliah Tamu: Direktur HR PT Bank Mandiri',
    kategori: 'Kuliah Tamu',
    tanggal: '8 April 2024',
    deskripsi: 'Direktur Human Resources PT Bank Mandiri (Persero) Tbk. hadir sebagai pembicara tamu membahas tren rekrutmen SDM perbankan dan kompetensi yang dibutuhkan di era digital banking.',
    emoji: '🎤',
    color: '#43295F',
  },
  {
    id: 3,
    judul: 'Wisuda Angkatan 2024 – D-III Administrasi Bisnis',
    kategori: 'Wisuda',
    tanggal: '22 Agustus 2024',
    deskripsi: 'Upacara wisuda Angkatan 2024 Prodi D-III Administrasi Bisnis dihadiri oleh 128 wisudawan bergelar A.Md.A.B. Acara berlangsung meriah dengan kehadiran orang tua, dosen, dan tamu undangan.',
    emoji: '🎓',
    color: '#FFC94A',
  },
  {
    id: 4,
    judul: 'UKM Entrepreneur Club – Expo UMKM Mahasiswa',
    kategori: 'Kemahasiswaan',
    tanggal: '5 Mei 2024',
    deskripsi: 'Unit Kegiatan Mahasiswa Entrepreneur Club menyelenggarakan Expo UMKM Mahasiswa tahunan. Lebih dari 30 booth usaha mahasiswa dipamerkan kepada civitas akademika dan masyarakat umum.',
    emoji: '🛍️',
    color: '#302044',
  },
  {
    id: 5,
    judul: 'Seminar Nasional: Transformasi Digital UMKM',
    kategori: 'Kuliah Tamu',
    tanggal: '12 Juni 2024',
    deskripsi: 'Seminar nasional bertajuk "Akselerasi Transformasi Digital UMKM Pasca Pandemi" menghadirkan narasumber dari Kementerian Koperasi, Google Indonesia, dan pelaku UMKM berprestasi.',
    emoji: '📊',
    color: '#7543A0',
  },
  {
    id: 6,
    judul: 'Praktikum Ekspor-Impor dan Simulasi Kepabeanan',
    kategori: 'Praktikum Lab',
    tanggal: '20 September 2024',
    deskripsi: 'Praktikum simulasi prosedur ekspor-impor menggunakan software customs clearance dan dokumen kepabeanan resmi Bea Cukai. Mahasiswa belajar langkah-langkah pengurusan izin ekspor secara nyata.',
    emoji: '🚢',
    color: '#43295F',
  },
];

export const beritaUtama = {
  id: 1,
  judul: 'Program Studi D-III Administrasi Bisnis Polinema Pertahankan Akreditasi Baik Sekali dan Perkuat Laboratorium Perkantoran Digital',
  tanggal: '18 November 2024',
  penulis: 'Tim Humas Prodi D-III AB',
  ringkasanEksekutif: 'Program Studi D-III Administrasi Bisnis, Jurusan Administrasi Niaga, Politeknik Negeri Malang (Polinema) kembali mempertahankan akreditasi bergengsi "Baik Sekali" dari Lembaga Akreditasi Mandiri Ekonomi, Manajemen, Bisnis, dan Akuntansi (LAMEMBA) setelah melewati proses asesmen komprehensif selama 2024. Capaian ini menegaskan komitmen prodi dalam memberikan pendidikan vokasi berkualitas tinggi kepada mahasiswa.',
  poinCapaian: [
    'Mempertahankan status Akreditasi Baik Sekali dari LAMEMBA/BAN-PT untuk periode 2024–2029.',
    'Pembangunan Laboratorium Perkantoran Digital baru senilai Rp 1,2 Miliar dengan 40 unit workstation berteknologi terkini.',
    'Peningkatan keterserapan kerja lulusan mencapai 92% dalam 6 bulan pasca wisuda (Tracer Study 2024).',
    'Penambahan 15 mitra DUDI baru dari sektor perbankan, e-commerce, dan pemerintahan sehingga total mencapai 120+ perusahaan mitra.',
    'Pembukaan program sertifikasi BNSP melalui LSP Polinema dengan 3 skema kompetensi baru: Digital Office Management, E-Commerce Operations, dan Business Communication.',
    'Meraih 4 prestasi mahasiswa di tingkat nasional dan internasional sepanjang tahun akademik 2023/2024.',
    'Pembaruan kurikulum OBE (Outcome-Based Education) berbasis SKKNI yang disesuaikan dengan tren industri 4.0 dan 5.0.',
    'Program Insentif Dosen Peneliti menghasilkan 8 publikasi ilmiah terapan di jurnal nasional terakreditasi Sinta.',
  ],
  artikelLengkap: `
MALANG – Program Studi D-III Administrasi Bisnis, Jurusan Administrasi Niaga, Politeknik Negeri Malang (Polinema) mencatat tonggak sejarah penting pada akhir tahun 2024 dengan berhasil mempertahankan akreditasi "Baik Sekali" dari Lembaga Akreditasi Mandiri Ekonomi, Manajemen, Bisnis, dan Akuntansi (LAMEMBA) yang berada di bawah naungan Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT).

Proses asesmen yang berlangsung ketat selama periode Maret–Oktober 2024 melibatkan visitasi tim asesor yang mengevaluasi seluruh aspek tata kelola, kualitas pembelajaran, penelitian, pengabdian masyarakat, dan rekam jejak lulusan. Hasilnya, prodi berhasil mempertahankan status "Baik Sekali" yang akan berlaku hingga 2029.

LABORATORIUM PERKANTORAN DIGITAL

Salah satu capaian paling signifikan adalah peresmian Laboratorium Perkantoran Digital yang dilakukan oleh Direktur Polinema pada Oktober 2024. Laboratorium modern senilai Rp 1,2 Miliar ini dilengkapi dengan 40 unit workstation berteknologi terkini, sistem manajemen dokumen digital terintegrasi, perangkat komunikasi bisnis profesional, dan ruang simulasi layanan pelanggan (customer service training room).

"Laboratorium ini dirancang untuk memperkecil gap antara dunia akademik dan dunia kerja. Mahasiswa kami dapat berlatih dalam lingkungan yang sangat mirip dengan kondisi nyata di kantor perusahaan," ujar Ketua Program Studi D-III Administrasi Bisnis.

KETERSERAPAN KERJA 92%

Data Tracer Study 2024 yang dilakukan terhadap alumni angkatan 2021 menunjukkan angka keterserapan kerja sebesar 92% dalam 6 bulan pasca wisuda. Angka ini melampaui rata-rata nasional vokasi yang berada di angka 76%. Sebagian besar alumni bekerja di sektor perbankan (28%), BUMN (22%), pemerintahan (18%), e-commerce (15%), dan wirausaha (10%).

KEMITRAAN DUDI

Jejaring kemitraan dengan Dunia Usaha dan Dunia Industri (DUDI) terus berkembang. Tahun ini, 15 perusahaan baru bergabung sebagai mitra resmi untuk program PKL, magang, dan rekrutmen langsung, membawa total mitra aktif menjadi lebih dari 120 perusahaan dari berbagai sektor industri.

SERTIFIKASI BNSP

Melalui Lembaga Sertifikasi Profesi (LSP) Polinema yang telah mendapat lisensi dari Badan Nasional Sertifikasi Profesi (BNSP), tiga skema kompetensi baru dibuka: Digital Office Management, E-Commerce Operations, dan Business Communication. Sertifikat BNSP ini diakui secara nasional dan menjadi nilai tambah bagi lulusan dalam persaingan dunia kerja.

Dengan segala capaian ini, Program Studi D-III Administrasi Bisnis Polinema terus membuktikan diri sebagai salah satu program studi administrasi bisnis vokasi terbaik di Indonesia, konsisten menghasilkan ahli madya yang kompeten, berkarakter, dan siap berkontribusi pada pembangunan ekonomi bangsa.
  `,
};

export const pollOptions = [
  { id: 'praktikum-digital', label: 'Praktikum Perkantoran Digital & Otomasi', votes: 24 },
  { id: 'kuliah-tamu-industri', label: 'Kuliah Tamu dari Praktisi Industri', votes: 18 },
  { id: 'workshop-ekspor', label: 'Workshop Ekspor-Impor & Kepabeanan', votes: 15 },
  { id: 'pelatihan-ecommerce', label: 'Pelatihan E-Commerce & Digital Marketing', votes: 21 },
  { id: 'simulasi-pkl', label: 'Simulasi Pra-PKL & Career Coaching', votes: 12 },
];
