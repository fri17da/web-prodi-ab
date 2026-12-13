import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Megaphone,
  Sparkles,
  Trophy,
  Calendar,
  Award,
} from 'lucide-react';
import { prodiInfo, kurikulum2026, beritaUtama, dataPrestasi } from '../data/prodiData';

export default function InformasiAkademikSection({ onNavigate, onOpenBeritaModal }) {
  const agendaKompetisi = dataPrestasi.slice(0, 2);

  return (
    <section id="informasi-akademik" className="py-16 sm:py-20 bg-[#F7F3FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B2E83] bg-white px-3.5 py-1.5 rounded-full border border-[#E6DDF0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A900]" aria-hidden="true" />
              Informasi Akademik &amp; Agenda
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#211832] tracking-tight">
              Pembaruan Program Studi &amp; Agenda Vokasi
            </h2>
            <p className="text-sm text-[#6D5B82] leading-relaxed">
              Ringkasan informasi akademik Kurikulum 2026, pengumuman akreditasi resmi, kegiatan berbasis proyek, dan agenda kompetisi mahasiswa.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('berita')}
            className="cursor-pointer inline-flex items-center gap-2 text-xs font-semibold text-[#4B2E83] bg-white hover:bg-[#4B2E83] hover:text-white border border-[#E6DDF0] px-4 py-2.5 rounded-full transition-all duration-[250ms] shrink-0 w-fit"
          >
            <span>Lihat Berita Utama</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Varied Asymmetric Editorial Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1 (Featured Dark Plum Card - Pengumuman Terbaru) */}
          <article className="lg:col-span-5 bg-[#4B2E83] text-white rounded-[16px] p-6 sm:p-7 shadow-[0_14px_34px_-12px_rgba(75,46,131,0.38)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#E5A900] text-[#211832] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
                  Pengumuman Terbaru
                </span>
                <span className="text-[11px] text-purple-200 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {beritaUtama.tanggal}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold leading-snug text-white">
                {beritaUtama.judul}
              </h3>

              <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed line-clamp-4">
                {beritaUtama.ringkasanEksekutif}
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
              <span className="text-[11px] text-purple-200">
                SK {prodiInfo.skAkreditasi}
              </span>
              <button
                type="button"
                onClick={onOpenBeritaModal}
                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A900] hover:text-white transition-colors"
              >
                <span>Baca Rilis Resmi</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Right 7 Columns: Stacked & Split Varied Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 2 (Informasi Akademik - White with Gold Left Accent) */}
            <article className="bg-white rounded-[16px] p-6 border border-[#E6DDF0] border-l-4 border-l-[#E5A900] shadow-xs hover:shadow-md transition-all duration-[250ms] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B58100]">
                    Informasi Akademik
                  </span>
                  <BookOpen className="w-4 h-4 text-[#4B2E83]" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#211832] leading-snug">
                  {prodiInfo.kurikulum} &amp; {prodiInfo.kkni}
                </h3>
                <p className="text-xs text-[#6D5B82] leading-relaxed">
                  Kurikulum berbasis {kurikulum2026.pendekatan} dengan 7 Capaian Pembelajaran Lulusan (CPL) serta sertifikasi kompetensi {prodiInfo.sertifikasiResmi}.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('kurikulum-obe')}
                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B2E83] hover:underline w-fit"
              >
                <span>Lihat Pemetaan CPL</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>

            {/* Card 3 (Kegiatan Program Studi - Soft Lavender Tint) */}
            <article className="bg-[#F3EEFA] rounded-[16px] p-6 border border-[#E6DDF0] shadow-xs hover:shadow-md transition-all duration-[250ms] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4B2E83]">
                    Kegiatan Program Studi
                  </span>
                  <Sparkles className="w-4 h-4 text-[#E5A900]" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#211832] leading-snug">
                  Project Based Learning (PBL) Terpadu
                </h3>
                <ul className="space-y-1.5 text-xs text-[#302044]">
                  {kurikulum2026.pbl.map((item) => (
                    <li key={item.judul} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4B2E83] shrink-0" aria-hidden="true" />
                      <span className="font-medium">{item.judul}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B2E83] hover:underline w-fit"
              >
                <span>Lihat Dokumentasi Kegiatan</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>

            {/* Card 4 (Agenda Kampus & Kompetisi - Full Width White Split Card) */}
            <article className="md:col-span-2 bg-white rounded-[16px] p-6 border border-[#E6DDF0] shadow-xs hover:shadow-md transition-all duration-[250ms] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4B2E83]">
                  <Trophy className="w-3.5 h-3.5 text-[#E5A900]" aria-hidden="true" />
                  Agenda Kampus &amp; Kompetisi
                </div>
                <h3 className="font-bold text-base text-[#211832] leading-snug">
                  Partisipasi Kompetisi Administrasi Bisnis Nasional &amp; Internasional
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {agendaKompetisi.map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#302044] bg-[#F3EEFA] border border-[#E6DDF0] px-3 py-1 rounded-full"
                    >
                      <Award className="w-3 h-3 text-[#4B2E83]" aria-hidden="true" />
                      {item.judul}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('prestasi')}
                className="cursor-pointer inline-flex items-center gap-2 bg-[#F3EEFA] hover:bg-[#4B2E83] text-[#4B2E83] hover:text-white font-semibold text-xs px-4 py-2.5 rounded-[10px] border border-[#E6DDF0] transition-colors duration-[250ms] shrink-0 w-fit"
              >
                <span>Lihat Prestasi</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
