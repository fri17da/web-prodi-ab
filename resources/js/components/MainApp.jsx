import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { 
  prodiInfo, dataDosen, dataAlumni, dataPrestasi, dataGaleri, beritaUtama, pollOptions 
} from '../data/prodiData';
import { 
  Award, GraduationCap, Briefcase, Building2, Users, Search, Filter, 
  MessageSquare, ThumbsUp, CornerDownRight, BookMarked, BarChart3, 
  Image as ImageIcon, Newspaper, ArrowRight, CheckCircle2, ChevronRight, 
  Sparkles, Clock, MapPin, Send, RotateCcw, X, ExternalLink, Calendar,
  UserCheck, ShieldCheck, HelpCircle
} from 'lucide-react';

export default function MainApp() {
  const [activeSection, setActiveSection] = useState('beranda');

  // --- STATE MODUL 2: DOSEN ---
  const [searchDosen, setSearchDosen] = useState('');
  const [filterKeahlianDosen, setFilterKeahlianDosen] = useState('Semua');

  // --- STATE MODUL 3: ALUMNI ---
  const [searchAlumni, setSearchAlumni] = useState('');
  const [filterSektorAlumni, setFilterSektorAlumni] = useState('Semua');

  // --- STATE MODUL 4: PRESTASI ---
  const [searchPrestasi, setSearchPrestasi] = useState('');
  const [filterTingkatPrestasi, setFilterTingkatPrestasi] = useState('Semua');

  // --- STATE MODUL 5: FORUM INTERAKSI (localStorage) ---
  const [forumPosts, setForumPosts] = useState(() => {
    const saved = localStorage.getItem('prodi_forum_posts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* use default */ }
    }
    return [
      {
        id: 'post-1',
        nama: 'Dimas Prasetya, A.Md.A.B.',
        status: 'Alumni 2021',
        kategori: 'Info PKL & Loker',
        judul: 'Lowongan PKL & Magang Administrasi di BUMN Perbankan Cabang Malang',
        isi: 'Halo rekan-rekan mahasiswa D-III AB Polinema! Unit kami di BRI Cabang Malang sedang membuka kuota magang PKL untuk 3 orang mahasiswa semester 5. Bagi yang berminat mengasah keahlian customer service dan kliring administrasi perbankan, bisa hubungi saya ya.',
        tanggal: '20 November 2024',
        likes: 14,
        userLiked: false,
        replies: [
          {
            id: 'rep-1',
            nama: 'Siti Rahmawati',
            status: 'Mahasiswa Angkatan 2022',
            isi: 'Terima kasih informasinya Mas Dimas! Apakah ada syarat IPK minimum dan sertifikat BNSP khusus yang perlu dilampirkan?',
            tanggal: '21 November 2024'
          }
        ]
      },
      {
        id: 'post-2',
        nama: 'Anisa Maharani',
        status: 'Mahasiswa Angkatan 2021',
        kategori: 'Diskusi Tugas Akhir',
        judul: 'Rekomendasi Topik TA seputar Transformasi Arsip Digital di Instansi Pemerintah',
        isi: 'Selamat sore rekan-rekan dan bapak/ibu dosen. Apakah ada referensi studi kasus instansi di Malang yang sudah menerapkan aplikasi Srikandi untuk topik TA tata kelola arsip digital? Mohon masukannya.',
        tanggal: '17 November 2024',
        likes: 9,
        userLiked: false,
        replies: []
      }
    ];
  });

  const [newPostForm, setNewPostForm] = useState({
    nama: '',
    status: 'Mahasiswa Angkatan 2022',
    kategori: 'Sharing Karir',
    judul: '',
    isi: ''
  });

  const [replyInput, setReplyInput] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  useEffect(() => {
    localStorage.setItem('prodi_forum_posts', JSON.stringify(forumPosts));
  }, [forumPosts]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostForm.nama.trim() || !newPostForm.judul.trim() || !newPostForm.isi.trim()) return;

    const newPost = {
      id: 'post-' + Date.now(),
      nama: newPostForm.nama,
      status: newPostForm.status,
      kategori: newPostForm.kategori,
      judul: newPostForm.judul,
      isi: newPostForm.isi,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      likes: 0,
      userLiked: false,
      replies: []
    };

    setForumPosts([newPost, ...forumPosts]);
    setNewPostForm({
      nama: '',
      status: 'Mahasiswa Angkatan 2022',
      kategori: 'Sharing Karir',
      judul: '',
      isi: ''
    });
  };

  const handleLikePost = (postId) => {
    setForumPosts(forumPosts.map(post => {
      if (post.id === postId) {
        const isLiked = post.userLiked;
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          userLiked: !isLiked
        };
      }
      return post;
    }));
  };

  const handleAddReply = (postId, e) => {
    e.preventDefault();
    const currentInput = replyInput[postId] || {};
    if (!currentInput.nama?.trim() || !currentInput.isi?.trim()) return;

    const replyObj = {
      id: 'rep-' + Date.now(),
      nama: currentInput.nama,
      status: currentInput.status || 'Mahasiswa',
      isi: currentInput.isi,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    setForumPosts(forumPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [...post.replies, replyObj]
        };
      }
      return post;
    }));

    setReplyInput({
      ...replyInput,
      [postId]: { nama: '', status: 'Mahasiswa', isi: '' }
    });
    setActiveReplyBox(null);
  };

  // --- STATE MODUL 6: BUKU TAMU (localStorage) ---
  const [guestbook, setGuestbook] = useState(() => {
    const saved = localStorage.getItem('prodi_guestbook_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* use default */ }
    }
    return [
      {
        id: 'gb-1',
        nama: 'Dr. Hendra Gunawan, S.E., M.Si.',
        status: 'Dosen Administrasi Niaga',
        instansi: 'Politeknik Negeri Malang',
        pesan: 'Selamat atas capaian Akreditasi Baik Sekali. Semoga terus melahirkan lulusan vokasi yang adaptif dan siap kerja.',
        tanggal: '22 November 2024'
      },
      {
        id: 'gb-2',
        nama: 'Rian Firmansyah, A.Md.A.B.',
        status: 'Alumni D-III AB',
        instansi: 'Angkatan 2019 – PT Astra International',
        pesan: 'Bangga menjadi alumni D-III Administrasi Bisnis Polinema! Pengalaman praktikum di kampus sangat berdampak positif bagi karir saya.',
        tanggal: '20 November 2024'
      },
      {
        id: 'gb-3',
        nama: 'Maya Indah Sari',
        status: 'Mitra Industri',
        instansi: 'HR Division PT Indolakto Malang',
        pesan: 'Mahasiswa magang dari D-III AB Polinema selalu memiliki etos kerja disiplin, rapi dalam administrasi perkantoran, dan cepat belajar.',
        tanggal: '18 November 2024'
      }
    ];
  });

  const [guestForm, setGuestForm] = useState({
    nama: '',
    status: 'Mahasiswa Polinema',
    instansi: '',
    pesan: ''
  });

  useEffect(() => {
    localStorage.setItem('prodi_guestbook_logs', JSON.stringify(guestbook));
  }, [guestbook]);

  const handleGuestbookSubmit = (e) => {
    e.preventDefault();
    if (!guestForm.nama.trim() || !guestForm.pesan.trim()) return;

    const newEntry = {
      id: 'gb-' + Date.now(),
      nama: guestForm.nama,
      status: guestForm.status,
      instansi: guestForm.instansi || '-',
      pesan: guestForm.pesan,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    setGuestbook([newEntry, ...guestbook]);
    setGuestForm({
      nama: '',
      status: 'Mahasiswa Polinema',
      instansi: '',
      pesan: ''
    });
  };

  // --- STATE MODUL 7: POLLING AKADEMIK (localStorage) ---
  const [pollingData, setPollingData] = useState(() => {
    const saved = localStorage.getItem('prodi_polling_data');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return pollOptions;
  });

  const [userVotedOption, setUserVotedOption] = useState(() => {
    return localStorage.getItem('prodi_user_voted_option') || null;
  });

  useEffect(() => {
    localStorage.setItem('prodi_polling_data', JSON.stringify(pollingData));
  }, [pollingData]);

  useEffect(() => {
    if (userVotedOption) {
      localStorage.setItem('prodi_user_voted_option', userVotedOption);
    } else {
      localStorage.removeItem('prodi_user_voted_option');
    }
  }, [userVotedOption]);

  const totalVotes = pollingData.reduce((sum, opt) => sum + opt.votes, 0);

  const handleVote = (optionId) => {
    if (userVotedOption) return;

    setPollingData(pollingData.map(opt => {
      if (opt.id === optionId) {
        return { ...opt, votes: opt.votes + 1 };
      }
      return opt;
    }));
    setUserVotedOption(optionId);
  };

  const handleResetVote = () => {
    if (!userVotedOption) return;
    setPollingData(pollingData.map(opt => {
      if (opt.id === userVotedOption) {
        return { ...opt, votes: Math.max(0, opt.votes - 1) };
      }
      return opt;
    }));
    setUserVotedOption(null);
  };

  // --- STATE MODUL 8: GALERI (Lightbox) ---
  const [filterKategoriGaleri, setFilterKategoriGaleri] = useState('Semua');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  // --- STATE MODUL 9: BERITA MODAL ---
  const [showBeritaModal, setShowBeritaModal] = useState(false);

  // Filtered queries
  const dosenFiltered = dataDosen.filter(d => {
    const matchesSearch = d.nama.toLowerCase().includes(searchDosen.toLowerCase()) ||
                          d.bidangKeahlian.toLowerCase().includes(searchDosen.toLowerCase()) ||
                          d.fokusRiset.toLowerCase().includes(searchDosen.toLowerCase());
    const matchesKeahlian = filterKeahlianDosen === 'Semua' || d.bidangKeahlian === filterKeahlianDosen;
    return matchesSearch && matchesKeahlian;
  });

  const keahlianDosenList = ['Semua', ...new Set(dataDosen.map(d => d.bidangKeahlian))];

  const alumniFiltered = dataAlumni.filter(a => {
    const matchesSearch = a.nama.toLowerCase().includes(searchAlumni.toLowerCase()) ||
                          a.perusahaan.toLowerCase().includes(searchAlumni.toLowerCase()) ||
                          a.jabatan.toLowerCase().includes(searchAlumni.toLowerCase());
    const matchesSektor = filterSektorAlumni === 'Semua' || a.sektor === filterSektorAlumni;
    return matchesSearch && matchesSektor;
  });

  const sektorAlumniList = ['Semua', ...new Set(dataAlumni.map(a => a.sektor))];

  const prestasiFiltered = dataPrestasi.filter(p => {
    const matchesSearch = p.judul.toLowerCase().includes(searchPrestasi.toLowerCase()) ||
                          p.kategori.toLowerCase().includes(searchPrestasi.toLowerCase()) ||
                          p.delegasi.some(d => d.toLowerCase().includes(searchPrestasi.toLowerCase()));
    const matchesTingkat = filterTingkatPrestasi === 'Semua' || p.tingkat === filterTingkatPrestasi;
    return matchesSearch && matchesTingkat;
  });

  const kategoriGaleriList = ['Semua', ...new Set(dataGaleri.map(g => g.kategori))];
  const galeriFiltered = dataGaleri.filter(g => 
    filterKategoriGaleri === 'Semua' || g.kategori === filterKategoriGaleri
  );

  return (
    <div className="min-h-screen bg-[#F7F3FC] text-[#211832] flex flex-col font-sans selection:bg-[#FFC94A] selection:text-[#211832]">
      
      {/* 1. Formal Navbar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="flex-1">

        {/* ============================================================== */}
        {/* FITUR 1: BERANDA & PROFIL SINGKAT PRODI */}
        {/* ============================================================== */}
        <section id="beranda" className="pt-8 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            
            {/* Hero Section Gradien Ungu-Plum */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-purple-800/40">
              
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -left-20 -top-20 w-80 h-80 bg-[#FFC94A]/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Kolom Kiri: Headline, Akreditasi, Info Vokasi */}
                <div className="lg:col-span-7 space-y-6">
                  
                  <div className="inline-flex items-center gap-2 bg-[#FFC94A] text-[#211832] text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg">
                    <Award className="w-4 h-4" />
                    <span>Terakreditasi Baik Sekali • LAMEMBA</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                    Program Studi <br />
                    <span className="text-[#FFC94A]">D-III Administrasi Bisnis</span>
                  </h1>

                  <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed font-normal">
                    Pendidikan vokasi terapan di bawah naungan <strong className="text-white">Jurusan Administrasi Niaga, Politeknik Negeri Malang</strong>. Mengusung proporsi pembelajaran <strong className="text-[#FFC94A]">60% Praktik Industri & 40% Teori</strong>, program Praktik Kerja Lapangan (PKL) komprehensif selama <strong className="text-white">6 Bulan</strong> di mitra DUDI, serta sertifikasi kompetensi resmi <strong className="text-white">LSP Polinema berlisensi BNSP</strong> untuk mencetak lulusan bergelar <strong className="text-[#FFC94A]">A.Md.A.B.</strong> yang berintegritas dan siap kerja.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        const el = document.getElementById('prestasi');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-gradient-to-r from-[#FFC94A] to-[#D97706] hover:from-[#FFD875] hover:to-[#FFC94A] text-[#211832] font-bold text-sm px-6 py-3.5 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                    >
                      Jelajahi Capaian & Profil <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowBeritaModal(true)}
                      className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-2xl backdrop-blur-sm border border-white/20 transition-all flex items-center gap-2"
                    >
                      <Newspaper className="w-4 h-4 text-[#FFC94A]" /> Baca Liputan Akreditasi
                    </button>
                  </div>

                </div>

                {/* Kolom Kanan: Kartu Spesifikasi Formal Prodi */}
                <div className="lg:col-span-5">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl space-y-4 text-xs">
                    <div className="border-b border-white/15 pb-3 flex justify-between items-center">
                      <span className="text-purple-200 uppercase tracking-wider font-semibold text-[11px]">Identitas Program Studi</span>
                      <span className="bg-[#FFC94A]/20 text-[#FFC94A] font-bold px-2 py-0.5 rounded text-[10px]">VOKASI D-III</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-purple-300 block text-[11px]">Nama Resmi:</span>
                        <span className="font-bold text-sm text-white">{prodiInfo.nama}</span>
                      </div>
                      <div>
                        <span className="text-purple-300 block text-[11px]">Jurusan & Kampus:</span>
                        <span className="font-medium text-white">{prodiInfo.jurusan} • {prodiInfo.kampus}</span>
                      </div>
                      <div>
                        <span className="text-purple-300 block text-[11px]">Gelar Kelulusan:</span>
                        <span className="font-bold text-[#FFC94A] text-sm">{prodiInfo.gelar}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                        <div>
                          <span className="text-purple-300 block text-[11px]">Masa Studi:</span>
                          <span className="font-semibold text-white">{prodiInfo.masaStudi}</span>
                        </div>
                        <div>
                          <span className="text-purple-300 block text-[11px]">Metode:</span>
                          <span className="font-semibold text-white">60% Praktik / 40% Teori</span>
                        </div>
                      </div>
                      <div className="bg-[#211832]/60 p-3 rounded-xl border border-white/10">
                        <span className="text-[11px] text-purple-200 flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC94A]" />
                          Uji Kompetensi LSP Polinema Lisensi BNSP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 4 Kartu Metrik Utama */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              <div className="bg-white p-6 rounded-2xl border border-[#E6DDF0] shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:bg-[#7543A0] group-hover:text-white transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#211832] tracking-tight">Baik Sekali</div>
                <p className="text-xs text-[#6D5B82] font-semibold mt-1">Status Akreditasi LAMEMBA</p>
                <span className="text-[11px] text-[#7543A0] font-medium block mt-2">Standar Mutu Vokasi Nasional</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E6DDF0] shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center mb-3 group-hover:bg-[#FFC94A] group-hover:text-[#211832] transition-colors">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#211832] tracking-tight">{prodiInfo.masaStudi}</div>
                <p className="text-xs text-[#6D5B82] font-semibold mt-1">Lama Studi Efektif</p>
                <span className="text-[11px] text-[#7543A0] font-medium block mt-2">Termasuk PKL Industri 6 Bulan</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E6DDF0] shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#211832] tracking-tight">{prodiInfo.keterserapanKerja}</div>
                <p className="text-xs text-[#6D5B82] font-semibold mt-1">Keterserapan Lulusan</p>
                <span className="text-[11px] text-emerald-600 font-medium block mt-2">Tracer Study &lt; 6 Bulan Kerja</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E6DDF0] shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#211832] tracking-tight">{prodiInfo.mitraDUDI}</div>
                <p className="text-xs text-[#6D5B82] font-semibold mt-1">Mitra DUDI & Industri</p>
                <span className="text-[11px] text-[#7543A0] font-medium block mt-2">BUMN, Swasta & Pemerintahan</span>
              </div>

            </div>

            {/* Visi & Misi Vokasi Polinema */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E6DDF0] shadow-sm">
              <div className="max-w-3xl mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0]">
                  Landasan Pembelajaran Vokasi
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#211832] mt-3">
                  Visi & Misi Program Studi
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-gradient-to-br from-[#F7F3FC] to-purple-50/50 p-6 rounded-2xl border border-[#E6DDF0]">
                  <div className="flex items-center gap-2 text-[#7543A0] font-bold text-sm uppercase tracking-wider mb-3">
                    <Sparkles className="w-4 h-4 text-[#FFC94A]" /> Visi Unggulan 2030
                  </div>
                  <p className="text-sm text-[#302044] leading-relaxed font-medium">
                    "{prodiInfo.visi}"
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6D5B82] mb-1">
                    5 Pilar Misi Vokasi Terapan
                  </div>
                  {prodiInfo.misi.map((m, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F7F3FC] transition-colors border border-transparent hover:border-[#E6DDF0]">
                      <span className="w-6 h-6 rounded-full bg-[#7543A0] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#302044] leading-normal font-normal">
                        {m}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento Grid 8 Kartu Navigasi Cepat ke Seluruh Modul */}
            <div>
              <div className="text-center max-w-2xl mx-auto mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0]">
                  Pusat Informasi & Ekosistem Digital
                </span>
                <h3 className="text-2xl font-black text-[#211832] mt-1">
                  Navigasi Modul Terpadu D-III AB
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div 
                  onClick={() => { const el = document.getElementById('dosen'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Direktori Dosen</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">6 Dosen Pengampu lengkap dengan NIDN & bidang riset keahlian.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('alumni'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Direktori Alumni</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Profil lulusan A.Md.A.B. di BUMN, Perbankan, hingga Wirausaha.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('prestasi'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5 text-[#FFC94A]" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Prestasi Mahasiswa</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Kejuaraan KMBIA, NPEO, OLIVIA, dan pendanaan PKM Dikti.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('forum'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Forum Interaksi</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Diskusikan topik tugas akhir, lowongan PKL, dan jejaring alumni.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('buku-tamu'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Buku Tamu Digital</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Tinggalkan pesan, kritik, dan kesan Anda untuk Program Studi.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('polling'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Polling Akademik</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Suarakan prioritas praktikum dan tema kuliah tamu semester ini.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('galeri'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Galeri Dokumentasi</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Foto kegiatan laboratorium digital, kuliah tamu, dan wisuda.</p>
                </div>

                <div 
                  onClick={() => { const el = document.getElementById('berita'); el?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7543A0] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Newspaper className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0]">Liputan & Berita</h4>
                  <p className="text-xs text-[#6D5B82] mt-1">Artikel lengkap capaian akreditasi LAMEMBA dan lab baru.</p>
                </div>

              </div>
            </div>

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 2: DAFTAR DOSEN */}
        {/* ============================================================== */}
        <section id="dosen" className="py-16 bg-white border-y border-[#E6DDF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0]">
                  Tenaga Pengajar & Peneliti
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                  Daftar Dosen Pengampu
                </h2>
                <p className="text-xs sm:text-sm text-[#6D5B82]">
                  Dosen Jurusan Administrasi Niaga berkualifikasi S2/S3 dengan rekam jejak riset dan sertifikasi profesi.
                </p>
              </div>

              {/* Input Pencarian */}
              <div className="w-full md:w-72 relative">
                <Search className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama, keahlian, riset..."
                  value={searchDosen}
                  onChange={(e) => setSearchDosen(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-[#F7F3FC] text-xs focus:outline-none focus:border-[#7543A0] focus:ring-1 focus:ring-[#7543A0]"
                />
              </div>
            </div>

            {/* Filter Tombol Keahlian */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Bidang:
              </span>
              {keahlianDosenList.map((bidang) => (
                <button
                  key={bidang}
                  onClick={() => setFilterKeahlianDosen(bidang)}
                  className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                    filterKeahlianDosen === bidang
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'bg-[#F7F3FC] text-[#302044] hover:bg-[#E6DDF0]'
                  }`}
                >
                  {bidang}
                </button>
              ))}
            </div>

            {/* Grid Kartu Dosen */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dosenFiltered.map((dosen) => (
                <div
                  key={dosen.id}
                  className="bg-[#F7F3FC] rounded-2xl p-6 border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7543A0] to-[#43295F] text-white flex items-center justify-center font-black text-sm shadow-sm">
                        {dosen.nama.split(' ')[1] ? dosen.nama.split(' ')[1][0] : 'D'}
                      </div>
                      <div className="text-right">
                        <span className="inline-block text-[10px] font-bold bg-[#E6DDF0] text-[#7543A0] px-2 py-0.5 rounded-md">
                          {dosen.kodeDosen}
                        </span>
                        <span className="block text-[11px] text-[#6D5B82] mt-0.5">
                          NIDN: {dosen.nidn}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-base text-[#211832] leading-snug">
                        {dosen.nama}
                      </h3>
                      <p className="text-xs font-semibold text-[#7543A0] mt-0.5">
                        {dosen.jabatan}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs border-t border-[#E6DDF0] pt-3">
                      <div>
                        <span className="text-[#6D5B82] block text-[11px]">Pendidikan Terakhir:</span>
                        <span className="text-[#302044] font-medium">{dosen.pendidikan}</span>
                      </div>

                      <div>
                        <span className="text-[#6D5B82] block text-[11px]">Bidang Keahlian:</span>
                        <span className="inline-block mt-0.5 bg-purple-100/70 text-[#43295F] font-bold px-2 py-0.5 rounded text-[11px]">
                          {dosen.bidangKeahlian}
                        </span>
                      </div>

                      <div>
                        <span className="text-[#6D5B82] block text-[11px]">Fokus Riset:</span>
                        <span className="text-[#302044] text-[11px] italic">"{dosen.fokusRiset}"</span>
                      </div>
                    </div>

                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E6DDF0]/60 flex items-center justify-between text-[11px] text-[#6D5B82]">
                    <span>Jurusan Administrasi Niaga</span>
                    <span className="font-semibold text-[#7543A0]">Polinema</span>
                  </div>
                </div>
              ))}
            </div>

            {dosenFiltered.length === 0 && (
              <div className="text-center py-12 bg-[#F7F3FC] rounded-2xl border border-dashed border-[#E6DDF0]">
                <p className="text-sm text-[#6D5B82]">Tidak ada dosen yang cocok dengan kriteria pencarian.</p>
              </div>
            )}

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 3: DIREKTORI ALUMNI */}
        {/* ============================================================== */}
        <section id="alumni" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-white px-3 py-1 rounded-full border border-[#E6DDF0]">
                  Jejaring Lulusan Vokasi
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                  Direktori Alumni (A.Md.A.B.)
                </h2>
                <p className="text-xs sm:text-sm text-[#6D5B82]">
                  Lulusan D-III Administrasi Bisnis Polinema yang telah berkiprah di berbagai sektor industri strategis.
                </p>
              </div>

              {/* Input Pencarian */}
              <div className="w-full md:w-72 relative">
                <Search className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari alumni, perusahaan, posisi..."
                  value={searchAlumni}
                  onChange={(e) => setSearchAlumni(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-white text-xs focus:outline-none focus:border-[#7543A0] focus:ring-1 focus:ring-[#7543A0]"
                />
              </div>
            </div>

            {/* Filter Sektor Karir */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Sektor:
              </span>
              {sektorAlumniList.map((sektor) => (
                <button
                  key={sektor}
                  onClick={() => setFilterSektorAlumni(sektor)}
                  className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                    filterSektorAlumni === sektor
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
                  }`}
                >
                  {sektor}
                </button>
              ))}
            </div>

            {/* Grid Alumni */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {alumniFiltered.map((alumni) => (
                <div
                  key={alumni.id}
                  className="bg-white rounded-2xl p-6 border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-[#FFC94A] text-[#211832] px-2 py-0.5 rounded">
                          {alumni.sektor}
                        </span>
                        <h3 className="font-extrabold text-base text-[#211832] mt-2 leading-snug">
                          {alumni.nama}
                        </h3>
                        <p className="text-xs text-[#6D5B82]">
                          Lulusan {alumni.tahunLulus} • Angkatan {alumni.angkatan}
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-purple-50 text-[#7543A0] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="bg-[#F7F3FC] p-3.5 rounded-xl border border-[#E6DDF0] space-y-1">
                      <div className="text-xs font-bold text-[#302044]">
                        {alumni.jabatan}
                      </div>
                      <div className="text-xs text-[#7543A0] font-semibold flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 shrink-0" /> {alumni.perusahaan}
                      </div>
                      <div className="text-[11px] text-[#6D5B82] flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> Penempatan: {alumni.kota}
                      </div>
                    </div>

                    <div className="text-xs text-[#302044]/90 italic bg-amber-50/40 p-3 rounded-xl border-l-2 border-[#FFC94A]">
                      "{alumni.testimoni}"
                    </div>

                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E6DDF0] flex items-center justify-between text-[11px]">
                    <span className="text-[#6D5B82]">Gelar: <strong>A.Md.A.B.</strong></span>
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <UserCheck className="w-3 h-3" /> Terverifikasi
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {alumniFiltered.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E6DDF0]">
                <p className="text-sm text-[#6D5B82]">Tidak ada profil alumni yang cocok dengan pencarian.</p>
              </div>
            )}

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 4: PRESTASI MAHASISWA */}
        {/* ============================================================== */}
        <section id="prestasi" className="py-16 bg-white border-y border-[#E6DDF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0]">
                  Tradisi Juara Vokasi
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                  Prestasi & Kejuaraan Mahasiswa
                </h2>
                <p className="text-xs sm:text-sm text-[#6D5B82]">
                  Bukti nyata kompetensi mahasiswa D-III Administrasi Bisnis di panggung kompetisi nasional & internasional.
                </p>
              </div>

              {/* Input Pencarian */}
              <div className="w-full md:w-72 relative">
                <Search className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari kejuaraan, delegasi..."
                  value={searchPrestasi}
                  onChange={(e) => setSearchPrestasi(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-[#F7F3FC] text-xs focus:outline-none focus:border-[#7543A0] focus:ring-1 focus:ring-[#7543A0]"
                />
              </div>
            </div>

            {/* Filter Tingkat */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Tingkat:
              </span>
              {['Semua', 'Nasional', 'Internasional', 'Regional'].map((tingkat) => (
                <button
                  key={tingkat}
                  onClick={() => setFilterTingkatPrestasi(tingkat)}
                  className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                    filterTingkatPrestasi === tingkat
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'bg-[#F7F3FC] text-[#302044] hover:bg-[#E6DDF0]'
                  }`}
                >
                  {tingkat}
                </button>
              ))}
            </div>

            {/* Grid Prestasi */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prestasiFiltered.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#F7F3FC] rounded-2xl p-6 border border-[#E6DDF0] hover:border-[#FFC94A] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-3xl">{p.icon}</span>
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        p.tingkat === 'Internasional'
                          ? 'bg-gradient-to-r from-[#FFC94A] to-[#D97706] text-[#211832]'
                          : 'bg-[#7543A0] text-white'
                      }`}>
                        {p.tingkat} • {p.tahun}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-[#7543A0] block uppercase tracking-wider">
                        {p.kategori}
                      </span>
                      <h3 className="font-extrabold text-base text-[#211832] mt-1 leading-snug">
                        {p.judul}
                      </h3>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-[#E6DDF0] space-y-2 text-xs">
                      <div>
                        <span className="text-[#6D5B82] block text-[11px]">Penyelenggara:</span>
                        <span className="font-semibold text-[#302044]">{p.penyelenggara}</span>
                      </div>
                      <div>
                        <span className="text-[#6D5B82] block text-[11px]">Mahasiswa Delegasi:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {p.delegasi.map((nama, idx) => (
                            <span key={idx} className="bg-[#F7F3FC] text-[#7543A0] font-medium px-2 py-0.5 rounded text-[11px] border border-[#E6DDF0]">
                              {nama}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E6DDF0] flex items-center justify-between text-[11px] text-[#6D5B82]">
                    <span>Status: Divalidasi Jurusan</span>
                    <span className="font-bold text-[#FFC94A] bg-[#211832] px-2 py-0.5 rounded">
                      Capaian {p.peringkat}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 5: FORUM INTERAKSI ALUMNI & MAHASISWA (localStorage) */}
        {/* ============================================================== */}
        <section id="forum" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-white px-3 py-1 rounded-full border border-[#E6DDF0]">
                Ruang Diskusi & Sinergi
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                Forum Interaksi Alumni & Mahasiswa
              </h2>
              <p className="text-xs sm:text-sm text-[#6D5B82] mt-1">
                Tersimpan di browser via <code>localStorage</code>. Bagikan info PKL, lowongan kerja, bimbingan tugas akhir, maupun pengumuman resmi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form Buat Topik Baru */}
              <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-[#E6DDF0] shadow-sm sticky top-28">
                <h3 className="font-extrabold text-base text-[#211832] mb-1 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#7543A0]" /> Buat Topik Baru
                </h3>
                <p className="text-xs text-[#6D5B82] mb-4">
                  Mulai percakapan dengan civitas akademika dan alumni.
                </p>

                <form onSubmit={handleCreatePost} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Rian Pratama"
                      value={newPostForm.nama}
                      onChange={(e) => setNewPostForm({ ...newPostForm, nama: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Status / Angkatan</label>
                    <select
                      value={newPostForm.status}
                      onChange={(e) => setNewPostForm({ ...newPostForm, status: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] bg-white"
                    >
                      <option value="Mahasiswa Angkatan 2024">Mahasiswa Angkatan 2024</option>
                      <option value="Mahasiswa Angkatan 2023">Mahasiswa Angkatan 2023</option>
                      <option value="Mahasiswa Angkatan 2022">Mahasiswa Angkatan 2022</option>
                      <option value="Mahasiswa Angkatan 2021">Mahasiswa Angkatan 2021</option>
                      <option value="Alumni D-III AB">Alumni D-III AB</option>
                      <option value="Dosen / Pengajar">Dosen / Pengajar</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Kategori Topik</label>
                    <select
                      value={newPostForm.kategori}
                      onChange={(e) => setNewPostForm({ ...newPostForm, kategori: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] bg-white"
                    >
                      <option value="Sharing Karir">Sharing Karir</option>
                      <option value="Info PKL & Loker">Info PKL & Loker</option>
                      <option value="Diskusi Tugas Akhir">Diskusi Tugas Akhir</option>
                      <option value="Pengumuman Prodi">Pengumuman Prodi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Judul Topik *</label>
                    <input
                      type="text"
                      required
                      placeholder="Judul ringkas dan jelas"
                      value={newPostForm.judul}
                      onChange={(e) => setNewPostForm({ ...newPostForm, judul: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Isi Topik Diskusi *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                      value={newPostForm.isi}
                      onChange={(e) => setNewPostForm({ ...newPostForm, isi: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#7543A0] hover:bg-[#43295F] text-white font-bold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" /> Terbitkan Topik
                  </button>
                </form>
              </div>

              {/* Daftar Utas Diskusi */}
              <div className="lg:col-span-8 space-y-4">
                {forumPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-3xl p-6 border border-[#E6DDF0] shadow-sm hover:border-[#7543A0]/60 transition-all space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DDF0] pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#7543A0] text-white flex items-center justify-center font-bold text-xs">
                          {post.nama[0]}
                        </div>
                        <div>
                          <div className="font-extrabold text-sm text-[#211832]">{post.nama}</div>
                          <div className="text-[11px] text-[#6D5B82]">{post.status} • {post.tanggal}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-purple-50 text-[#7543A0] border border-[#E6DDF0]">
                        {post.kategori}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-base text-[#211832] mb-1.5">{post.judul}</h4>
                      <p className="text-xs sm:text-sm text-[#302044] leading-relaxed whitespace-pre-line font-normal">
                        {post.isi}
                      </p>
                    </div>

                    {/* Tombol Interaksi: Like & Balas */}
                    <div className="flex items-center gap-3 pt-2 text-xs">
                      <button
                        onClick={() => handleLikePost(post.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
                          post.userLiked 
                            ? 'bg-[#FFC94A] text-[#211832] shadow-sm' 
                            : 'bg-[#F7F3FC] text-[#6D5B82] hover:bg-[#E6DDF0]'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{post.likes} Apresiasi</span>
                      </button>

                      <button
                        onClick={() => setActiveReplyBox(activeReplyBox === post.id ? null : post.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-[#F7F3FC] text-[#7543A0] hover:bg-[#E6DDF0] transition-colors"
                      >
                        <CornerDownRight className="w-3.5 h-3.5" />
                        <span>Balas ({post.replies.length})</span>
                      </button>
                    </div>

                    {/* Form Balas Komentar Real-time */}
                    {activeReplyBox === post.id && (
                      <form
                        onSubmit={(e) => handleAddReply(post.id, e)}
                        className="bg-[#F7F3FC] p-4 rounded-2xl border border-[#E6DDF0] space-y-2.5 text-xs animate-in fade-in"
                      >
                        <div className="font-bold text-[#302044]">Kirim Balasan Komentar</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            placeholder="Nama Anda"
                            value={replyInput[post.id]?.nama || ''}
                            onChange={(e) => setReplyInput({
                              ...replyInput,
                              [post.id]: { ...(replyInput[post.id] || {}), nama: e.target.value }
                            })}
                            className="px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Status / Angkatan (misal: Mahasiswa 2023)"
                            value={replyInput[post.id]?.status || ''}
                            onChange={(e) => setReplyInput({
                              ...replyInput,
                              [post.id]: { ...(replyInput[post.id] || {}), status: e.target.value }
                            })}
                            className="px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                          />
                        </div>
                        <textarea
                          required
                          rows={2}
                          placeholder="Tulis tanggapan atau saran Anda..."
                          value={replyInput[post.id]?.isi || ''}
                          onChange={(e) => setReplyInput({
                            ...replyInput,
                            [post.id]: { ...(replyInput[post.id] || {}), isi: e.target.value }
                          })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                        ></textarea>
                        <div className="flex justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setActiveReplyBox(null)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#6D5B82] hover:bg-[#E6DDF0]"
                          >
                            Batal
                          </button>
                          <button
                            type="submit"
                            className="bg-[#7543A0] text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-[#43295F]"
                          >
                            Kirim Balasan
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Daftar Balasan Komentar */}
                    {post.replies.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-[#E6DDF0]/60">
                        <div className="text-[11px] font-bold text-[#6D5B82] uppercase tracking-wider">
                          Tanggapan ({post.replies.length}):
                        </div>
                        {post.replies.map((rep) => (
                          <div key={rep.id} className="bg-[#F7F3FC] p-3 rounded-xl border border-[#E6DDF0] text-xs">
                            <div className="flex justify-between items-center text-[11px] mb-1">
                              <span className="font-bold text-[#211832]">{rep.nama} <span className="font-normal text-[#6D5B82]">({rep.status})</span></span>
                              <span className="text-[#6D5B82]">{rep.tanggal}</span>
                            </div>
                            <p className="text-[#302044]">{rep.isi}</p>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 6: BUKU TAMU DIGITAL (localStorage) */}
        {/* ============================================================== */}
        <section id="buku-tamu" className="py-16 bg-white border-y border-[#E6DDF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0]">
                Aspirasi & Kunjungan
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                Buku Tamu Digital
              </h2>
              <p className="text-xs sm:text-sm text-[#6D5B82] mt-1">
                Rekam jejak kunjungan, apresiasi, dan masukan dari mahasiswa, alumni, dosen, maupun mitra industri.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form Input Pengunjung */}
              <div className="lg:col-span-5 bg-[#F7F3FC] p-6 rounded-3xl border border-[#E6DDF0] space-y-4">
                <h3 className="font-extrabold text-base text-[#211832] flex items-center gap-2">
                  <BookMarked className="w-5 h-5 text-[#7543A0]" /> Form Pengunjung Resmi
                </h3>

                <form onSubmit={handleGuestbookSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap dan gelar"
                      value={guestForm.nama}
                      onChange={(e) => setGuestForm({ ...guestForm, nama: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Status Pengunjung</label>
                    <select
                      value={guestForm.status}
                      onChange={(e) => setGuestForm({ ...guestForm, status: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0]"
                    >
                      <option value="Mahasiswa Polinema">Mahasiswa Polinema</option>
                      <option value="Alumni D-III AB">Alumni D-III AB</option>
                      <option value="Dosen Administrasi Niaga">Dosen Administrasi Niaga</option>
                      <option value="Mitra Industri">Mitra Industri</option>
                      <option value="Umum">Umum / Masyarakat</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Instansi / Angkatan / Perusahaan</label>
                    <input
                      type="text"
                      placeholder="Contoh: PT Bank Mandiri / Angkatan 2020"
                      value={guestForm.instansi}
                      onChange={(e) => setGuestForm({ ...guestForm, instansi: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#302044] mb-1">Pesan, Kesan & Harapan *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan pengalaman, kesan, atau doa untuk Program Studi..."
                      value={guestForm.pesan}
                      onChange={(e) => setGuestForm({ ...guestForm, pesan: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#7543A0] hover:bg-[#43295F] text-white font-bold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" /> Simpan ke Buku Tamu
                  </button>
                </form>
              </div>

              {/* Log Kunjungan Terbaru */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-extrabold text-sm text-[#211832]">Log Kunjungan Terbaru ({guestbook.length})</h4>
                  <span className="text-[11px] text-[#6D5B82]">Tersimpan di localStorage</span>
                </div>

                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {guestbook.map((entry) => (
                    <div
                      key={entry.id}
                      className="bg-[#F7F3FC] rounded-2xl p-4 border border-[#E6DDF0] hover:border-[#7543A0] transition-colors space-y-2"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="font-bold text-sm text-[#211832]">{entry.nama}</div>
                          <div className="text-[11px] text-[#6D5B82]">{entry.status} • {entry.instansi}</div>
                        </div>
                        <span className="text-[10px] text-[#6D5B82] bg-white px-2 py-0.5 rounded-md border border-[#E6DDF0]">
                          {entry.tanggal}
                        </span>
                      </div>
                      <p className="text-xs text-[#302044] leading-relaxed italic bg-white/70 p-2.5 rounded-xl border border-[#E6DDF0]/60">
                        "{entry.pesan}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 7: POLLING AKADEMIK INTERAKTIF (localStorage) */}
        {/* ============================================================== */}
        <section id="polling" className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-white px-3 py-1 rounded-full border border-[#E6DDF0]">
                Aspirasi Mahasiswa
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                Polling Akademik Interaktif
              </h2>
              <p className="text-xs sm:text-sm text-[#6D5B82] mt-1">
                Jajak pendapat penentuan prioritas workshop, praktikum laboratorium, dan kuliah tamu semester ini.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6DDF0] shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#E6DDF0] pb-4">
                <div>
                  <h3 className="font-bold text-base text-[#211832]">
                    Topik Praktikum & Kuliah Tamu Paling Anda Butuhkan?
                  </h3>
                  <p className="text-xs text-[#6D5B82]">
                    Total Suara Masuk: <strong className="text-[#7543A0]">{totalVotes} suara</strong>
                  </p>
                </div>

                {userVotedOption && (
                  <button
                    onClick={handleResetVote}
                    className="inline-flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 font-semibold bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 transition-colors w-fit"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Pilihan Saya
                  </button>
                )}
              </div>

              {/* Daftar Opsi Polling */}
              <div className="space-y-4">
                {pollingData.map((opt) => {
                  const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                  const isSelected = userVotedOption === opt.id;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => !userVotedOption && handleVote(opt.id)}
                      className={`p-4 rounded-2xl border transition-all ${
                        userVotedOption
                          ? isSelected
                            ? 'border-[#7543A0] bg-purple-50/50'
                            : 'border-[#E6DDF0] bg-white'
                          : 'border-[#E6DDF0] hover:border-[#7543A0] hover:bg-[#F7F3FC] cursor-pointer'
                      }`}
                    >
                      <div className="flex justify-between items-center gap-3 mb-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2.5 font-bold text-[#211832]">
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#7543A0] bg-[#7543A0]' : 'border-[#6D5B82]'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                          </span>
                          <span>{opt.label}</span>
                          {isSelected && (
                            <span className="text-[10px] bg-[#FFC94A] text-[#211832] font-black px-2 py-0.5 rounded uppercase">
                              Pilihan Anda
                            </span>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-extrabold text-sm text-[#7543A0]">{percentage}%</span>
                          <span className="text-[11px] text-[#6D5B82] ml-1.5 font-medium">({opt.votes} suara)</span>
                        </div>
                      </div>

                      {/* Visual Progress Bar */}
                      <div className="w-full bg-[#E6DDF0] h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#FFC94A] to-[#D97706]'
                              : 'bg-gradient-to-r from-[#7543A0] to-[#43295F]'
                          }`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {!userVotedOption ? (
                <div className="text-center p-3 bg-amber-50 rounded-xl border border-[#FFC94A]/40 text-xs text-[#302044]">
                  💡 <strong>Klik salah satu pilihan di atas</strong> untuk memberikan suara Anda secara langsung.
                </div>
              ) : (
                <div className="text-center p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 font-medium">
                  ✓ Terima kasih! Suara Anda telah dicatat di browser. Anda dapat mereset pilihan kapan saja.
                </div>
              )}

            </div>

          </div>
        </section>


        {/* ============================================================== */}
        {/* FITUR 8: GALERI DOKUMENTASI (Modal Lightbox) */}
        {/* ============================================================== */}
        <section id="galeri" className="py-16 bg-white border-y border-[#E6DDF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0]">
                  Dokumentasi Kegiatan
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                  Galeri Arsip Visual Vokasi
                </h2>
                <p className="text-xs sm:text-sm text-[#6D5B82]">
                  Potret aktivitas pembelajaran di laboratorium perkantoran modern, seminar industri, dan wisuda.
                </p>
              </div>

              {/* Filter Kategori Galeri */}
              <div className="flex flex-wrap items-center gap-2">
                {kategoriGaleriList.map((kat) => (
                  <button
                    key={kat}
                    onClick={() => setFilterKategoriGaleri(kat)}
                    className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                      filterKategoriGaleri === kat
                        ? 'bg-[#7543A0] text-white shadow-sm'
                        : 'bg-[#F7F3FC] text-[#302044] hover:bg-[#E6DDF0]'
                    }`}
                  >
                    {kat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Galeri */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galeriFiltered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveLightboxItem(item)}
                  className="group bg-[#F7F3FC] rounded-2xl overflow-hidden border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-lg cursor-pointer transition-all flex flex-col"
                >
                  <div className="h-48 bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] p-6 flex flex-col justify-between text-white relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <span className="bg-[#FFC94A] text-[#211832] text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {item.kategori}
                      </span>
                      <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                        {item.emoji}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-purple-200 block">{item.tanggal}</span>
                      <h4 className="font-extrabold text-base leading-snug group-hover:text-[#FFC94A] transition-colors">
                        {item.judul}
                      </h4>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-[#6D5B82] line-clamp-2 leading-relaxed">
                      {item.deskripsi}
                    </p>
                    <div className="pt-3 mt-3 border-t border-[#E6DDF0] flex items-center justify-between text-xs text-[#7543A0] font-bold">
                      <span>Buka Foto Penuh</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Modal Lightbox Galeri */}
        {activeLightboxItem && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/20 animate-in zoom-in-95">
              
              <div className="h-56 bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] p-8 text-white relative flex flex-col justify-between">
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-4xl">{activeLightboxItem.emoji}</span>
                  <div>
                    <span className="bg-[#FFC94A] text-[#211832] text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase">
                      {activeLightboxItem.kategori}
                    </span>
                    <h3 className="text-xl font-bold mt-1 text-white">{activeLightboxItem.judul}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-purple-200">
                  <Calendar className="w-3.5 h-3.5" /> {activeLightboxItem.tanggal} • Polinema Malang
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs sm:text-sm text-[#302044] leading-relaxed">
                  {activeLightboxItem.deskripsi}
                </p>

                <div className="bg-[#F7F3FC] p-3 rounded-xl border border-[#E6DDF0] flex items-center justify-between text-xs">
                  <span className="text-[#6D5B82]">Lokasi Dokumentasi:</span>
                  <span className="font-bold text-[#7543A0]">Gedung Administrasi Niaga Polinema</span>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setActiveLightboxItem(null)}
                    className="px-5 py-2.5 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs rounded-xl transition-colors"
                  >
                    Tutup Tampilan
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}


        {/* ============================================================== */}
        {/* FITUR 9: BERITA UTAMA & DOKUMENTASI CAPAIAN */}
        {/* ============================================================== */}
        <section id="berita" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7543A0] bg-white px-3 py-1 rounded-full border border-[#E6DDF0]">
                Publikasi Resmi Kampus
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#211832] mt-2">
                Berita Utama & Capaian Unggulan
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E6DDF0] shadow-sm space-y-8">
              
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[#FFC94A] text-[#211832] font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider">
                    LIPUTAN KHUSUS
                  </span>
                  <span className="text-xs text-[#6D5B82] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {beritaUtama.tanggal}
                  </span>
                  <span className="text-xs text-[#6D5B82]">• {beritaUtama.penulis}</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#211832] leading-snug">
                  {beritaUtama.judul}
                </h3>

                <p className="text-xs sm:text-sm text-[#302044] leading-relaxed bg-[#F7F3FC] p-4 sm:p-6 rounded-2xl border-l-4 border-[#7543A0]">
                  {beritaUtama.ringkasanEksekutif}
                </p>
              </div>

              {/* Poin-poin Capaian */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-[#211832] uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#7543A0]" /> 8 Capaian Strategis Program Studi:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {beritaUtama.poinCapaian.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F3FC] border border-[#E6DDF0]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#7543A0] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#302044] font-medium leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tombol Baca Artikel Lengkap */}
              <div className="pt-4 border-t border-[#E6DDF0] flex justify-between items-center">
                <span className="text-xs text-[#6D5B82]">Status: Divalidasi Humas Polinema</span>
                <button
                  onClick={() => setShowBeritaModal(true)}
                  className="bg-gradient-to-r from-[#7543A0] to-[#43295F] hover:from-[#43295F] hover:to-[#211832] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Newspaper className="w-4 h-4 text-[#FFC94A]" /> Baca Artikel Lengkap
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* Modal Baca Artikel Lengkap */}
        {showBeritaModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20 p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
              
              <div className="flex justify-between items-start gap-4 border-b border-[#E6DDF0] pb-4">
                <div>
                  <span className="bg-[#FFC94A] text-[#211832] font-black text-[10px] px-2.5 py-0.5 rounded uppercase">
                    RILIS PERS RESMI
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#211832] mt-2 leading-snug">
                    {beritaUtama.judul}
                  </h3>
                  <p className="text-xs text-[#6D5B82] mt-1">
                    {beritaUtama.tanggal} • Oleh {beritaUtama.penulis}
                  </p>
                </div>

                <button
                  onClick={() => setShowBeritaModal(false)}
                  className="p-2 rounded-xl text-[#6D5B82] hover:bg-[#F7F3FC]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-[#302044] leading-relaxed whitespace-pre-line space-y-4">
                {beritaUtama.artikelLengkap}
              </div>

              <div className="pt-4 border-t border-[#E6DDF0] flex justify-end">
                <button
                  onClick={() => setShowBeritaModal(false)}
                  className="px-6 py-2.5 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs rounded-xl transition-colors"
                >
                  Tutup Artikel
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer Komprehensif */}
      <Footer onNavigate={(id) => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }} />

    </div>
  );
}
