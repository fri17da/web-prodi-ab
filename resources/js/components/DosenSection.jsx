import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import DosenCard from './dosen/DosenCard';
import { dataDosen, homebaseDosenMeta } from '../data/prodiData';

const HIGHLIGHT_LIMIT = 8;

export default function DosenSection({ onOpenDosenPage }) {
  const highlightedDosen = useMemo(() => dataDosen.slice(0, HIGHLIGHT_LIMIT), []);

  const handleViewAll = (e) => {
    e.preventDefault();
    onOpenDosenPage();
  };

  return (
    <section id="dosen" className="py-16 bg-white border-y border-[#E6DDF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <SectionHeader
          eyebrow={`Homebase Dosen Resmi (${dataDosen.length} Dosen)`}
          title="Daftar Homebase Dosen Program Studi"
          subtitle={`Berdasarkan ${homebaseDosenMeta.lampiran} ${homebaseDosenMeta.dasar} Nomor ${homebaseDosenMeta.nomor} (${homebaseDosenMeta.tanggal}) untuk ${homebaseDosenMeta.prodi}, ${homebaseDosenMeta.jurusan}. Menampilkan 8 dosen pertama.`}
          lightBadge
          rightSlot={
            <a
              href="/dosen"
              onClick={handleViewAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#4B2E83] bg-[#F5F2FF] hover:bg-[#4B2E83] hover:text-white border border-[#E6DDF0] px-4 py-2.5 rounded-[12px] transition-all duration-[250ms]"
            >
              Direktori Lengkap ({dataDosen.length})
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          }
        />

        {/* Highlight Grid: Desktop 4 kolom, Tablet 2 kolom, Mobile 1 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlightedDosen.map((dosen, idx) => (
            <DosenCard key={dosen.id} dosen={dosen} variant="compact" index={idx} />
          ))}
        </div>

        {/* Bottom CTA: Lihat Semua Dosen -> /dosen */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href="/dosen"
            onClick={handleViewAll}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#4B2E83] to-[#211832] hover:from-[#6A4FB3] hover:to-[#4B2E83] text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-[#4B2E83]/20 transition-all duration-[250ms] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
          >
            <span>Lihat Semua Dosen ({dataDosen.length})</span>
            <ArrowRight className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
