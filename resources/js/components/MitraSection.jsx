import React, { useMemo } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import MitraCard from './mitra/MitraCard';
import { dataMitraJurusan } from '../data/prodiData';

const HIGHLIGHT_LIMIT = 8;

export default function MitraSection({ onOpenMitraPage }) {
  const highlightedMitra = useMemo(() => dataMitraJurusan.slice(0, HIGHLIGHT_LIMIT), []);

  const handleViewAll = (e) => {
    e.preventDefault();
    onOpenMitraPage();
  };

  return (
    <section id="mitra" className="py-16 bg-[#F7F3FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <SectionHeader
          eyebrow={`Jejaring Industri & Instansi (${dataMitraJurusan.length} Mitra)`}
          title="Mitra Jurusan Administrasi Niaga"
          subtitle={`Daftar ${dataMitraJurusan.length} perusahaan mitra, BUMN, perbankan, perhotelan, manufaktur, serta instansi pemerintah yang bekerja sama dengan Jurusan Administrasi Niaga Politeknik Negeri Malang. Menampilkan 8 mitra pertama.`}
          lightBadge
          rightSlot={
            <a
              href="/mitra"
              onClick={handleViewAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#4B2E83] bg-white hover:bg-[#4B2E83] hover:text-white border border-[#E6DDF0] px-4 py-2.5 rounded-[12px] transition-all duration-[250ms] shadow-xs"
            >
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              Direktori Lengkap ({dataMitraJurusan.length})
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          }
        />

        {/* Highlight Grid: Desktop 4 kolom, Tablet 2 kolom, Mobile 1 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlightedMitra.map((mitra, idx) => (
            <MitraCard key={mitra.id} mitra={mitra} index={idx} />
          ))}
        </div>

        {/* Bottom CTA: Lihat Semua Mitra -> /mitra */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href="/mitra"
            onClick={handleViewAll}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#4B2E83] to-[#211832] hover:from-[#6A4FB3] hover:to-[#4B2E83] text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-[#4B2E83]/20 transition-all duration-[250ms] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
          >
            <span>Lihat Semua Mitra Jurusan ({dataMitraJurusan.length})</span>
            <ArrowRight className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
