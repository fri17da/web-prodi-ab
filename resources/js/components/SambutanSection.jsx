import React from 'react';
import { ArrowRight, Award, Clock, Briefcase, Building2 } from 'lucide-react';
import { prodiInfo } from '../data/prodiData';

export default function SambutanSection({ onNavigate }) {
  const keyHighlights = [
    {
      icon: Award,
      value: prodiInfo.akreditasi,
      label: `Akreditasi ${prodiInfo.lembagaAkreditasi}`,
    },
    {
      icon: Clock,
      value: prodiInfo.masaStudi,
      label: `${prodiInfo.kkni} • ${prodiInfo.proporsiVokasi}`,
    },
    {
      icon: Briefcase,
      value: prodiInfo.keterserapanKerja,
      label: 'Keterserapan Lulusan',
    },
    {
      icon: Building2,
      value: prodiInfo.mitraDUDI,
      label: 'Mitra Industri',
    },
  ];

  return (
    <section id="tentang-kami" className="py-14 sm:py-18 bg-white border-y border-[#E6DDF0]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Two-Column Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B2E83] bg-[#F3EEFA] px-3.5 py-1.5 rounded-full border border-[#E6DDF0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A900]" aria-hidden="true" />
              Tentang Program Studi
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-[2.3rem] font-extrabold text-[#211832] tracking-tight leading-[1.18]">
              Mengenal Administrasi Bisnis
            </h2>

            <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#4B2E83] to-[#E5A900]" aria-hidden="true" />

            <p className="text-xs sm:text-sm text-[#6D5B82] leading-relaxed">
              {prodiInfo.jurusan} • {prodiInfo.kampus}
              <br />
              Gelar Lulusan: <span className="font-semibold text-[#211832]">{prodiInfo.gelar}</span>
            </p>
          </div>

          {/* Right Column: Concise Description & Selengkapnya CTA */}
          <div className="lg:col-span-7 space-y-6 bg-[#FAF8FD] rounded-[16px] p-6 sm:p-8 border border-[#E6DDF0]">
            <p className="text-sm sm:text-base text-[#302044] leading-relaxed">
              {prodiInfo.gambaranUmum}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E6DDF0]/80">
              <div className="text-xs text-[#6D5B82]">
                Pendekatan <span className="font-semibold text-[#4B2E83]">{prodiInfo.proporsiVokasi}</span> •{' '}
                <span>{prodiInfo.kurikulum}</span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('profil-visi-misi')}
                className="cursor-pointer inline-flex items-center gap-2 bg-[#4B2E83] hover:bg-[#3A2268] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[12px] shadow-xs transition-all duration-[250ms] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900]"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-4 h-4 text-[#E5A900]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Key Academic Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {keyHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-[#FAF8FD] rounded-[14px] px-5 py-4 border border-[#E6DDF0] flex items-center gap-4 hover:border-[#4B2E83]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-[12px] bg-white border border-[#E6DDF0] text-[#4B2E83] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-extrabold text-[#211832] tracking-tight leading-snug">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-[#6D5B82] truncate">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
