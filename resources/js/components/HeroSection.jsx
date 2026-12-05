import React, { useState } from 'react';
import {
  Award,
  ArrowRight,
  Newspaper,
  CheckCircle2,
  Clock,
  Briefcase,
  Building2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { prodiInfo } from '../data/prodiData';

export default function HeroSection({ onNavigate, onOpenBeritaModal }) {
  const [imgError, setImgError] = useState(false);

  const metrics = [
    {
      icon: Award,
      value: prodiInfo.akreditasi,
      label: 'Akreditasi LAMEMBA',
      detail: `${prodiInfo.skAkreditasi} (${prodiInfo.masaBerlakuAkreditasi})`,
      iconStyle: 'bg-[#F7F3FC] text-[#7543A0] group-hover:bg-[#7543A0] group-hover:text-white',
    },
    {
      icon: Clock,
      value: prodiInfo.masaStudi,
      label: 'Masa Studi Vokasi',
      detail: `${prodiInfo.kkni} • Gelar A.Md.A.B.`,
      iconStyle: 'bg-amber-50 text-[#D97706] group-hover:bg-[#FFC94A] group-hover:text-[#211832]',
    },
    {
      icon: Briefcase,
      value: prodiInfo.keterserapanKerja,
      label: 'Keterserapan Lulusan',
      detail: 'Siap kerja di sektor Jasa, BUMN & Industri',
      iconStyle: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
    },
    {
      icon: Building2,
      value: prodiInfo.mitraDUDI,
      label: 'Mitra Industri & DUDI',
      detail: 'Jejaring magang industri & rekrutmen nasional',
      iconStyle: 'bg-purple-50 text-[#43295F] group-hover:bg-[#43295F] group-hover:text-white',
    },
  ];

  return (
    <section id="beranda" className="pt-8 pb-14 sm:pt-10 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        {/* Hero Container Two-Column */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] text-white p-7 sm:p-11 lg:p-14 shadow-2xl border border-purple-700/30">
          {/* Subtle Ambient Glows */}
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-purple-400/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -left-24 -top-24 w-80 h-80 bg-[#FFC94A]/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Kolom Kiri: Headline, 60/40 Praktik-Teori, Deskripsi, CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 bg-[#FFC94A] text-[#211832] text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                  <Award className="w-4 h-4" />
                  Terakreditasi {prodiInfo.akreditasi} • {prodiInfo.lembagaAkreditasi}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-purple-100 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FFC94A]" />
                  {prodiInfo.kkni} • {prodiInfo.budayaProdi}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#FFC94A]">
                  {prodiInfo.jurusan} • {prodiInfo.kampus}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.15] text-white">
                  Program Studi <br className="hidden sm:inline" />
                  <span className="text-[#FFC94A]">{prodiInfo.nama}</span>
                </h1>
              </div>

              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
                Pendidikan vokasi terapan dengan komposisi pembelajaran{' '}
                <strong className="text-white">60% Praktik &amp; 40% Teori</strong> yang dirancang sesuai kebutuhan dunia usaha, industri, pemerintahan, dan bisnis global. Menggunakan{' '}
                <strong className="text-white">{prodiInfo.kurikulum}</strong> untuk mencetak lulusan bergelar{' '}
                <strong className="text-[#FFC94A]">{prodiInfo.gelar}</strong> yang profesional, adaptif, dan berjiwa wirausaha.
              </p>

              {/* Highlight Pill Strip: 60% Praktik / 40% Teori + Sertifikasi */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3">
                  <div className="text-[11px] text-purple-200 uppercase tracking-wider font-semibold">Komposisi Vokasi</div>
                  <div className="text-sm font-extrabold text-[#FFC94A] mt-0.5">60% Praktik • 40% Teori</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3">
                  <div className="text-[11px] text-purple-200 uppercase tracking-wider font-semibold">Pengalaman Industri</div>
                  <div className="text-sm font-extrabold text-white mt-0.5">Magang &amp; PBL Terpadu</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3">
                  <div className="text-[11px] text-purple-200 uppercase tracking-wider font-semibold">Sertifikasi Lulusan</div>
                  <div className="text-sm font-extrabold text-white mt-0.5">{prodiInfo.sertifikasiResmi}</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('profil-kurikulum')}
                  className="bg-gradient-to-r from-[#FFC94A] to-[#D97706] hover:from-[#FFD875] hover:to-[#FFC94A] text-[#211832] font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-lg transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FFD875]"
                >
                  Jelajahi Profil &amp; Kurikulum
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenBeritaModal}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-2xl backdrop-blur-sm border border-white/25 transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white/40"
                >
                  <Newspaper className="w-4 h-4 text-[#FFC94A]" />
                  Baca Rilis Akreditasi
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dosen-page')}
                  className="text-purple-100 hover:text-[#FFC94A] font-semibold text-sm px-3 py-2 transition-colors underline underline-offset-4 cursor-pointer"
                >
                  Lihat 30 Dosen
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Foto Aktivitas Mahasiswa / Kampus + Overlay Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-[#302044]">
                {!imgError ? (
                  <img
                    src="/images/hero-campus.jpg"
                    alt="Aktivitas praktikum dan kolaborasi mahasiswa Program Studi D-III Administrasi Bisnis Polinema"
                    className="w-full h-72 sm:h-80 lg:h-[22rem] object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-72 sm:h-80 lg:h-[22rem] bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] p-8 flex flex-col justify-center items-center text-center space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-[#FFC94A]/20 border border-[#FFC94A]/40 flex items-center justify-center">
                      <GraduationCap className="w-9 h-9 text-[#FFC94A]" />
                    </div>
                    <p className="font-bold text-base text-white">Pendidikan Vokasi D-III Administrasi Bisnis</p>
                    <p className="text-xs text-purple-200 max-w-xs">
                      7 Fasilitas Laboratorium Terpadu &amp; Project Based Learning di Politeknik Negeri Malang
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#211832] via-[#211832]/30 to-transparent pointer-events-none" />

                {/* Floating Credential Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#211832]/90 backdrop-blur-md rounded-2xl p-4 border border-white/15 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFC94A]">
                      Identitas Resmi Prodi
                    </span>
                    <span className="text-[10px] font-bold bg-[#FFC94A]/20 text-[#FFC94A] px-2.5 py-0.5 rounded-full border border-[#FFC94A]/30">
                      6 Mei 2025 – 6 Mei 2030
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-purple-300 text-[11px] block">Gelar Lulusan</span>
                      <span className="font-bold text-white">{prodiInfo.gelar}</span>
                    </div>
                    <div>
                      <span className="text-purple-300 text-[11px] block">SK Akreditasi</span>
                      <span className="font-bold text-white">{prodiInfo.skAkreditasi}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-purple-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC94A] shrink-0" />
                    <span>Kurikulum OBE &amp; OBA 2026 • SKPI BNSP &amp; Internasional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Kartu Metrik Utama (Akreditasi, Masa Studi, Keterserapan, Mitra Industri) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="bg-white p-6 rounded-2xl border border-[#E6DDF0] shadow-sm hover:shadow-md hover:border-[#7543A0]/50 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${metric.iconStyle}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-[1.7rem] font-extrabold text-[#211832] tracking-tight leading-snug">
                  {metric.value}
                </div>
                <p className="text-xs font-bold text-[#302044] mt-1">{metric.label}</p>
                <p className="text-[11px] text-[#6D5B82] mt-1.5 leading-relaxed">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
