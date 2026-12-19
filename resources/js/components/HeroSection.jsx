import React from 'react';
import {
  Award,
  ArrowRight,
  Building2,
  Users,
  BookOpen,
  Newspaper,
  ChevronRight,
} from 'lucide-react';
import { prodiInfo } from '../data/prodiData';

export default function HeroSection({ onNavigate }) {
  const quickAccessItems = [
    {
      id: 'tentang-kami',
      title: 'Profil Program Studi',
      desc: 'Visi keilmuan, akreditasi Baik Sekali LAMEMBA & profil lulusan KKNI Level 5.',
      icon: Building2,
      accent: 'text-[#4B2E83] bg-[#F3EEFA] group-hover:bg-[#4B2E83] group-hover:text-white',
    },
    {
      id: 'dosen-page',
      title: 'Direktori Dosen',
      desc: 'Daftar resmi 30 dosen Program Studi D-III Administrasi Bisnis Polinema.',
      icon: Users,
      accent: 'text-[#B58100] bg-[#FFF8E5] group-hover:bg-[#E5A900] group-hover:text-[#211832]',
    },
    {
      id: 'kurikulum-obe',
      title: 'Akademik',
      desc: 'Kurikulum OBE & OBA 2026, porsi vokasi 60% praktik, dan sertifikasi SKPI.',
      icon: BookOpen,
      accent: 'text-[#4B2E83] bg-[#F3EEFA] group-hover:bg-[#4B2E83] group-hover:text-white',
    },
    {
      id: 'informasi-akademik',
      title: 'Berita & Informasi',
      desc: 'Pengumuman resmi akreditasi, kegiatan PBL, dan agenda kompetisi kampus.',
      icon: Newspaper,
      accent: 'text-[#B58100] bg-[#FFF8E5] group-hover:bg-[#E5A900] group-hover:text-[#211832]',
    },
  ];

  return (
    <section id="beranda" className="relative pb-10 sm:pb-14">
      {/* Full-bleed Campus Hero Banner (Kingston University inspired) */}
      <div
        className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#211832]"
        style={{
          backgroundImage: "url('/images/campus.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Left-focused dark gradient scrim for strong text contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(96deg, rgba(24, 15, 42, 0.92) 0%, rgba(41, 24, 72, 0.80) 42%, rgba(33, 24, 50, 0.42) 72%, rgba(33, 24, 50, 0.16) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#19102B]/70 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-16 sm:pb-28">
          <div className="max-w-2xl space-y-6">
            {/* Academic Identity Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-white/12 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs text-white">
              <Award className="w-3.5 h-3.5 text-[#E5A900] shrink-0" aria-hidden="true" />
              <span className="font-medium tracking-wide">
                {prodiInfo.nama} • {prodiInfo.kampus}
              </span>
              <span className="text-white/40 hidden sm:inline">•</span>
              <span className="text-[#E5A900] font-semibold hidden sm:inline">
                Akreditasi {prodiInfo.akreditasi}
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
              Membangun Profesional Administrasi Bisnis Masa Depan
            </h1>

            {/* Hero Description */}
            <p className="text-sm sm:text-base lg:text-[17px] text-purple-100/95 leading-relaxed max-w-xl font-normal">
              Program Studi D-III Administrasi Bisnis Politeknik Negeri Malang berkomitmen menghasilkan lulusan profesional, kompeten, dan adaptif terhadap perkembangan dunia bisnis.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('profil-kurikulum')}
                className="cursor-pointer inline-flex items-center gap-2.5 bg-[#4B2E83] hover:bg-[#3A2268] text-white font-semibold text-sm px-6 py-3.5 rounded-[12px] shadow-[0_12px_28px_-8px_rgba(24,15,42,0.55)] border border-white/15 transition-all duration-[250ms] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900]"
              >
                <span>Jelajahi Program Studi</span>
                <ArrowRight className="w-4 h-4 text-[#E5A900]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tentang-kami')}
                className="cursor-pointer inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#211832] font-semibold text-sm px-6 py-3.5 rounded-[12px] shadow-md transition-all duration-[250ms] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900]"
              >
                <span>Tentang Kami</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Quick Access 4 Cards */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {quickAccessItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="group text-left bg-white rounded-[14px] p-5 sm:p-6 border border-[#E6DDF0] shadow-[0_14px_34px_-12px_rgba(33,24,50,0.16)] hover:shadow-[0_20px_42px_-12px_rgba(75,46,131,0.22)] hover:-translate-y-1 hover:border-[#4B2E83]/45 transition-all duration-[250ms] flex flex-col justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-[12px] flex items-center justify-center transition-colors duration-[250ms] ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-[#6D5B82] group-hover:text-[#4B2E83] group-hover:translate-x-0.5 transition-all duration-[250ms]"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h2 className="font-bold text-[15px] text-[#211832] group-hover:text-[#4B2E83] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#6D5B82] leading-relaxed mt-1.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
