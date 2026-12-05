import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Briefcase,
  Lightbulb,
  Building2,
  Award,
  BookOpen,
  Globe,
  Cpu,
  Monitor,
  Users,
  GraduationCap,
  MessageSquare,
  BookMarked,
  BarChart3,
  Image as ImageIcon,
  Newspaper,
  TrendingUp,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import {
  prodiInfo,
  keunggulanProdi,
  profilLulusan,
  fasilitasProdi,
  kompetensiBidangKeahlian,
  kurikulum2026,
  budayaAksi,
  infoPersainganVokasi,
} from '../data/prodiData';

export default function ProfilKurikulumSection({ onNavigate }) {
  const [profilTab, setProfilTab] = useState('administratif');
  const [kurikulumTab, setKurikulumTab] = useState('cpl');

  const bentoModules = [
    {
      id: 'dosen',
      title: 'Daftar Dosen (30)',
      desc: '30 dosen Jurusan Administrasi Niaga dengan bidang keahlian dan kompetensi.',
      icon: Users,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
    {
      id: 'alumni',
      title: 'Direktori Alumni',
      desc: 'Profil & testimoni lulusan A.Md.A.B. di sektor jasa, BUMN, dan wirausaha.',
      icon: GraduationCap,
      iconBg: 'bg-amber-50 text-[#D97706]',
    },
    {
      id: 'prestasi',
      title: 'Prestasi Mahasiswa',
      desc: 'IBAC 2026, Business Administration Competition Banjarmasin & kejuaraan bidang.',
      icon: Award,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
    {
      id: 'forum',
      title: 'Forum Interaksi',
      desc: 'Diskusi topik tugas akhir, info magang/loker, dan jejaring alumni aktif.',
      icon: MessageSquare,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
    {
      id: 'buku-tamu',
      title: 'Buku Tamu Digital',
      desc: 'Catatan kunjungan, masukan, dan apresiasi mahasiswa, mitra & tamu.',
      icon: BookMarked,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
    {
      id: 'polling',
      title: 'Polling Akademik',
      desc: 'Jajak pendapat prioritas praktikum, PBL, sertifikasi, dan pelatihan.',
      icon: BarChart3,
      iconBg: 'bg-amber-50 text-[#D97706]',
    },
    {
      id: 'galeri',
      title: 'Galeri Dokumentasi',
      desc: 'Arsip visual PBL Business Exhibition, Table Manner, Lab & kompetisi.',
      icon: ImageIcon,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
    {
      id: 'berita',
      title: 'Berita Utama',
      desc: 'Rilis resmi akreditasi Baik Sekali LAMEMBA 2025–2030 & OBE 2026.',
      icon: Newspaper,
      iconBg: 'bg-purple-50 text-[#7543A0]',
    },
  ];

  return (
    <div id="profil-kurikulum" className="space-y-16 pb-16">
      {/* 1. PROFIL, VISI & MISI + KEUNGGULAN + BUDAYA ADIBS BerAKSI */}
      <section id="profil-visi-misi" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#E6DDF0] shadow-sm space-y-10">
          <SectionHeader
            eyebrow="Profil & Arah Strategis"
            title="Gambaran Umum, Visi & Misi Program Studi"
            subtitle={prodiInfo.gambaranUmum}
            lightBadge
          />

          {/* Visi Lembaga, Visi Keilmuan & 4 Misi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-gradient-to-br from-[#F7F3FC] to-purple-50/70 p-6 rounded-2xl border border-[#E6DDF0]">
                <div className="flex items-center gap-2 text-[#7543A0] font-bold text-xs uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  Visi Lembaga
                </div>
                <p className="text-sm sm:text-base text-[#211832] leading-relaxed font-bold">
                  &ldquo;{prodiInfo.visiLembaga}&rdquo;
                </p>
              </div>

              <div className="bg-[#F7F3FC] p-6 rounded-2xl border border-[#E6DDF0]">
                <div className="flex items-center gap-2 text-[#43295F] font-bold text-xs uppercase tracking-wider mb-2.5">
                  <BookOpen className="w-4 h-4 text-[#7543A0]" />
                  Visi Keilmuan
                </div>
                <p className="text-xs sm:text-sm text-[#302044] leading-relaxed font-medium">
                  &ldquo;{prodiInfo.visiKeilmuan}&rdquo;
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#6D5B82]">
                4 Misi Program Studi D-III Administrasi Bisnis
              </div>
              {prodiInfo.misi.map((misiItem, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F7F3FC]/60 hover:bg-[#F7F3FC] border border-[#E6DDF0]/80 transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#7543A0] text-white flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-[#302044] leading-relaxed">{misiItem}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Keunggulan Utama */}
          <div className="pt-6 border-t border-[#E6DDF0] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#211832]">
                Keunggulan Pendidikan Vokasi D-III Administrasi Bisnis
              </h3>
              <span className="text-xs font-semibold text-[#7543A0] bg-[#F7F3FC] px-3 py-1 rounded-full border border-[#E6DDF0] w-fit">
                Standar Mutu Nasional &amp; Global
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {keunggulanProdi.map((item) => (
                <div
                  key={item.judul}
                  className="bg-[#F7F3FC] rounded-2xl p-5 border border-[#E6DDF0] hover:border-[#7543A0] transition-colors space-y-2"
                >
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#7543A0] bg-white px-2.5 py-1 rounded-md border border-[#E6DDF0]">
                    {item.subjudul}
                  </span>
                  <h4 className="font-extrabold text-sm text-[#211832] leading-snug">{item.judul}</h4>
                  <p className="text-xs text-[#6D5B82] leading-relaxed">{item.deskripsi}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Budaya & Karakter ADIBS BerAKSI */}
          <div className="pt-6 border-t border-[#E6DDF0] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
                  Karakter &amp; Budaya Positif Program Studi
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#211832] mt-0.5">
                  Budaya Mahasiswa: ADIBS BerAKSI
                </h3>
              </div>
              <p className="text-xs text-[#6D5B82] max-w-md">
                Lima nilai karakter utama agar mahasiswa tampil profesional, aktif, dan siap menghadapi tantangan kerja.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {budayaAksi.map((item) => (
                <div
                  key={item.nilai}
                  className="bg-gradient-to-b from-white to-[#F7F3FC] rounded-2xl p-4 border border-[#E6DDF0] hover:border-[#FFC94A] transition-all space-y-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#211832] text-[#FFC94A] font-black text-base flex items-center justify-center shadow-xs">
                    {item.huruf}
                  </div>
                  <h4 className="font-extrabold text-sm text-[#211832]">{item.nilai}</h4>
                  <p className="text-xs text-[#6D5B82] leading-relaxed">{item.deskripsi}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROFIL LULUSAN (KKNI LEVEL 5), PROSPEK KARIER & MITRA / PERSAINGAN VOKASI */}
      <section id="profil-lulusan" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="KKNI Level 5 & Prospek Karier"
          title="Profil Lulusan, Peluang Karier & Kemitraan Industri"
          subtitle={`Lulusan Program Studi D-III Administrasi Bisnis mengacu pada ${profilLulusan.acuan}, dipersiapkan sebagai tenaga administratif profesional dan wirausahawan tangguh.`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Panel Kiri: Profil Lulusan Interactive Switch */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6DDF0] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6DDF0] pb-4">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-[#211832]">
                  Kompetensi Profil Lulusan
                </h3>
                <p className="text-xs text-[#6D5B82]">Pilih fokus profil lulusan sesuai KKNI Level 5</p>
              </div>
              <div className="inline-flex bg-[#F7F3FC] p-1 rounded-xl border border-[#E6DDF0]" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={profilTab === 'administratif'}
                  onClick={() => setProfilTab('administratif')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    profilTab === 'administratif'
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'text-[#302044] hover:text-[#7543A0]'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" /> Administratif Profesional
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={profilTab === 'entrepreneur'}
                  onClick={() => setProfilTab('entrepreneur')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    profilTab === 'entrepreneur'
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'text-[#302044] hover:text-[#7543A0]'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" /> Entrepreneur
                </button>
              </div>
            </div>

            {profilTab === 'administratif' ? (
              <div className="space-y-3.5">
                {profilLulusan.administratifProfesional.map((item, idx) => (
                  <div
                    key={item.judul}
                    className="p-4 rounded-2xl bg-[#F7F3FC] border border-[#E6DDF0] flex items-start gap-3.5"
                  >
                    <span className="w-7 h-7 rounded-xl bg-[#43295F] text-[#FFC94A] font-extrabold text-xs flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-[#211832]">{item.judul}</h4>
                      <p className="text-xs text-[#302044] leading-relaxed">{item.deskripsi}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {profilLulusan.entrepreneur.map((item) => (
                  <div
                    key={item.judul}
                    className="p-4 rounded-2xl bg-[#F7F3FC] border border-[#E6DDF0] space-y-1.5"
                  >
                    <h4 className="font-extrabold text-sm text-[#7543A0]">{item.judul}</h4>
                    <p className="text-xs text-[#302044] leading-relaxed">{item.deskripsi}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Panel Kanan: Prospek Karier & Mitra Industri + Persaingan Vokasi */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E6DDF0] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-[#211832] flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#7543A0]" /> Jenis Pekerjaan &amp; Prospek Karier
                </h3>
                <span className="text-[11px] font-bold text-[#D97706] bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  4 Sektor Utama
                </span>
              </div>

              <div className="space-y-3">
                {profilLulusan.peluangKarier.map((karier) => (
                  <div key={karier.sektor} className="p-3.5 rounded-2xl bg-[#F7F3FC] border border-[#E6DDF0] space-y-1">
                    <div className="font-bold text-xs text-[#211832]">{karier.sektor}</div>
                    <div className="text-xs text-[#6D5B82]">{karier.contoh}</div>
                    <div className="text-[11px] text-[#7543A0] font-semibold pt-0.5">
                      Posisi: {karier.peran}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#43295F] to-[#211832] text-white rounded-3xl p-6 border border-purple-800/40 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-[#FFC94A] text-xs font-extrabold uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" /> Persaingan Masuk Vokasi &amp; Mitra DUDI
              </div>
              <p className="text-xs text-purple-100/90 leading-relaxed">
                {infoPersainganVokasi.ringkasan}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {infoPersainganVokasi.atributData.map((attr) => (
                  <span
                    key={attr}
                    className="text-[10px] font-semibold bg-white/10 text-purple-100 px-2.5 py-1 rounded-full border border-white/15"
                  >
                    {attr}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KURIKULUM OBE & OBA 2026, KOMPETENSI, PBL & FASILITAS */}
      <section id="kurikulum-obe" className="bg-white border-y border-[#E6DDF0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <SectionHeader
            eyebrow="Kurikulum 2026 & Fasilitas"
            title="Kurikulum OBE & OBA Tahun 2026, PBL & Fasilitas Laboratorium"
            subtitle="Kurikulum dirancang berbasis Outcome-Based Education (OBE) dan Outcome-Based Assessment (OBA) untuk memastikan ketercapaian kompetensi umum, khusus, TI, kewirausahaan, serta bahasa bisnis."
            lightBadge
            rightSlot={
              <div className="inline-flex flex-wrap bg-[#F7F3FC] p-1 rounded-2xl border border-[#E6DDF0] gap-1" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={kurikulumTab === 'cpl'}
                  onClick={() => setKurikulumTab('cpl')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    kurikulumTab === 'cpl' ? 'bg-[#7543A0] text-white shadow-sm' : 'text-[#302044] hover:text-[#7543A0]'
                  }`}
                >
                  7 CPL Lulusan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={kurikulumTab === 'pemetaan'}
                  onClick={() => setKurikulumTab('pemetaan')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    kurikulumTab === 'pemetaan' ? 'bg-[#7543A0] text-white shadow-sm' : 'text-[#302044] hover:text-[#7543A0]'
                  }`}
                >
                  Pemetaan CPL &amp; CPMK
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={kurikulumTab === 'keahlian'}
                  onClick={() => setKurikulumTab('keahlian')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    kurikulumTab === 'keahlian' ? 'bg-[#7543A0] text-white shadow-sm' : 'text-[#302044] hover:text-[#7543A0]'
                  }`}
                >
                  4 Bidang Keahlian &amp; PBL
                </button>
              </div>
            }
          />

          {/* Tab Content Kurikulum */}
          {kurikulumTab === 'cpl' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {kurikulum2026.cpl.map((item) => (
                <div
                  key={item.kode}
                  className="bg-[#F7F3FC] rounded-2xl p-5 border border-[#E6DDF0] hover:border-[#7543A0] transition-colors space-y-2"
                >
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-[#211832] text-[#FFC94A] px-2.5 py-0.5 rounded-md">
                    {item.kode}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#211832]">{item.judul}</h3>
                  <p className="text-xs text-[#302044] leading-relaxed">{item.deskripsi}</p>
                </div>
              ))}
              <div className="bg-gradient-to-br from-[#7543A0] to-[#43295F] text-white rounded-2xl p-5 space-y-2.5 flex flex-col justify-between md:col-span-2 lg:col-span-2">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#FFC94A] text-xs font-extrabold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> Sertifikasi Kompetensi (SKPI)
                  </div>
                  <h3 className="font-extrabold text-base text-white">
                    Pengakuan Kompetensi Nasional &amp; Internasional
                  </h3>
                  <p className="text-xs text-purple-100 leading-relaxed">{kurikulum2026.sertifikasi}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full">SKPI Resmi Lulusan</span>
                  <span className="text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full">Sertifikasi BNSP</span>
                  <span className="text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full">Sertifikasi Internasional</span>
                </div>
              </div>
            </div>
          )}

          {kurikulumTab === 'pemetaan' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-[#F7F3FC] rounded-2xl p-6 border border-[#E6DDF0] space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7543A0]">
                    Kelompok Kompetensi Umum Administrasi Bisnis
                  </span>
                  <h3 className="font-extrabold text-base text-[#211832] mt-1">
                    Mata Kuliah Inti &amp; Proyek Terapan
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {kurikulum2026.pemetaanUmum.map((mk) => (
                    <span
                      key={mk}
                      className="text-xs font-medium bg-white text-[#302044] px-3 py-1.5 rounded-xl border border-[#E6DDF0]"
                    >
                      {mk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F7F3FC] rounded-2xl p-6 border border-[#E6DDF0] space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
                    Kelompok Kompetensi Khusus &amp; Bahasa
                  </span>
                  <h3 className="font-extrabold text-base text-[#211832] mt-1">
                    Fungsi Administrasi Perusahaan &amp; Komunikasi
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {kurikulum2026.pemetaanKhusus.map((item) => (
                    <div key={item.bidang} className="bg-white p-3 rounded-xl border border-[#E6DDF0]">
                      <div className="text-xs font-extrabold text-[#211832]">{item.bidang}</div>
                      <div className="text-[11px] text-[#6D5B82] mt-0.5">{item.pendukung}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {kurikulumTab === 'keahlian' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kompetensiBidangKeahlian.map((bidang, idx) => {
                  const icons = [Layers, Briefcase, Cpu, Globe];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={bidang.nama}
                      className="bg-[#F7F3FC] rounded-2xl p-5 border border-[#E6DDF0] space-y-2.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white text-[#7543A0] border border-[#E6DDF0] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-extrabold text-sm text-[#211832]">{bidang.nama}</h3>
                      <p className="text-xs text-[#6D5B82] leading-relaxed">{bidang.deskripsi}</p>
                    </div>
                  );
                })}
              </div>

              {/* Project Based Learning */}
              <div className="bg-[#F7F3FC] rounded-3xl p-6 sm:p-8 border border-[#E6DDF0] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7543A0]">
                      Pengalaman Praktik Langsung
                    </span>
                    <h3 className="font-extrabold text-lg text-[#211832]">
                      Project Based Learning (PBL) Program Studi
                    </h3>
                  </div>
                  <span className="text-xs text-[#6D5B82]">Kerja sama, komunikasi, kreativitas &amp; manajemen event</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {kurikulum2026.pbl.map((item) => (
                    <div key={item.judul} className="bg-white rounded-2xl p-4 border border-[#E6DDF0] space-y-1.5">
                      <div className="flex items-center gap-2 font-extrabold text-xs text-[#7543A0]">
                        <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                        <span>{item.judul}</span>
                      </div>
                      <p className="text-xs text-[#6D5B82] leading-relaxed">{item.deskripsi}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 7 Fasilitas Program Studi */}
          <div id="fasilitas-lab" className="pt-8 border-t border-[#E6DDF0] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7543A0]">
                  Sarana Prasarana Pembelajaran
                </span>
                <h3 className="text-xl font-extrabold text-[#211832] mt-0.5">
                  7 Fasilitas Laboratorium &amp; Perpustakaan
                </h3>
              </div>
              <p className="text-xs text-[#6D5B82]">
                Menunjang pembelajaran teori dan praktik sesuai kebutuhan dunia kerja administrasi bisnis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {fasilitasProdi.map((fasilitas) => (
                <div
                  key={fasilitas.nama}
                  className="bg-[#F7F3FC] rounded-2xl p-4 border border-[#E6DDF0] hover:border-[#7543A0] transition-colors flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-white text-[#7543A0] border border-[#E6DDF0] flex items-center justify-center shrink-0">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-[#211832]">{fasilitas.nama}</h4>
                    <p className="text-[11px] text-[#6D5B82] leading-relaxed">{fasilitas.fungsi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENTO GRID 8 MODUL NAVIGASI CEPAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Pusat Informasi & Ekosistem Digital"
          title="Navigasi Modul Terpadu D-III Administrasi Bisnis"
          subtitle="Akses cepat ke seluruh direktori akademik, layanan aspirasi interaktif, arsip dokumentasi, dan publikasi resmi program studi."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bentoModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="text-left bg-white p-5 rounded-2xl border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md transition-all group focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${mod.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#211832] group-hover:text-[#7543A0] transition-colors">
                  {mod.title}
                </h4>
                <p className="text-xs text-[#6D5B82] mt-1 leading-relaxed">{mod.desc}</p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
