import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import DosenDirectoryList from './dosen/DosenDirectoryList';
import { dataDosen, homebaseDosenMeta } from '../data/prodiData';

const HIGHLIGHT_LIMIT = 8;

export default function DosenSection({ onOpenDosenPage }) {
  const highlightedDosen = useMemo(() => dataDosen.slice(0, HIGHLIGHT_LIMIT), []);

  const handleViewAll = (e) => {
    e.preventDefault();
    onOpenDosenPage();
  };

  return (
    <section id="dosen" className="py-16 bg-[#F7F3FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Direktori Akademik"
          title="Dosen Program Studi"
          subtitle={`Direktori tenaga pengajar resmi Program Studi D-III Administrasi Bisnis berdasarkan ${homebaseDosenMeta.dasar} Nomor ${homebaseDosenMeta.nomor} (${homebaseDosenMeta.tanggal}).`}
          rightSlot={
            <a
              href="/dosen"
              onClick={handleViewAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#7543A0] bg-white hover:bg-[#7543A0] hover:text-white border border-[#E6DDF0] px-4 py-2.5 rounded-xl shadow-xs transition-all"
            >
              <span>Direktori Lengkap ({dataDosen.length})</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          }
        />

        {/* Daftar Terstruktur Tanpa Card */}
        <DosenDirectoryList
          dosenList={highlightedDosen}
          footerSlot={
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#6D5B82]">
                Menampilkan <strong className="text-[#211832]">{highlightedDosen.length}</strong> dari{' '}
                <strong className="text-[#7543A0]">{dataDosen.length}</strong> dosen terdaftar.
              </span>
              <a
                href="/dosen"
                onClick={handleViewAll}
                className="inline-flex items-center justify-center gap-2 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7543A0]"
              >
                <span>Lihat Semua Dosen ({dataDosen.length})</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FFC94A]" aria-hidden="true" />
              </a>
            </div>
          }
        />
      </div>
    </section>
  );
}
