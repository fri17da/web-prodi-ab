import React from 'react';
import { Calendar, ShieldCheck, CheckCircle2, Newspaper } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Modal from './ui/Modal';
import { beritaUtama } from '../data/prodiData';

export default function BeritaSection({ showBeritaModal, setShowBeritaModal }) {
  return (
    <section id="berita" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Publikasi Resmi Kampus"
          title="Berita Utama & Dokumentasi Capaian"
          align="center"
        />

        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E6DDF0] shadow-sm space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[#FFC94A] text-[#211832] font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider">
                LIPUTAN UTAMA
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

          {/* 8 Poin Capaian */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-[#211832] uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7543A0]" /> Poin Capaian Strategis Program Studi:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {beritaUtama.poinCapaian.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F7F3FC] border border-[#E6DDF0]/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7543A0] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#302044] font-medium leading-relaxed">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6DDF0] flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <span className="text-xs text-[#6D5B82]">
              Sumber: Profil Resmi Program Studi D-III Administrasi Bisnis Polinema
            </span>
            <button
              type="button"
              onClick={() => setShowBeritaModal(true)}
              className="bg-gradient-to-r from-[#7543A0] to-[#43295F] hover:from-[#43295F] hover:to-[#211832] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
            >
              <Newspaper className="w-4 h-4 text-[#FFC94A]" /> Baca Artikel Lengkap
            </button>
          </div>
        </article>

        {/* Modal Baca Artikel Lengkap */}
        <Modal
          isOpen={showBeritaModal}
          onClose={() => setShowBeritaModal(false)}
          title={beritaUtama.judul}
          badge="RILIS PERS RESMI"
          subtitle={`${beritaUtama.tanggal} • Oleh ${beritaUtama.penulis}`}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            <div className="text-xs sm:text-sm text-[#302044] leading-relaxed whitespace-pre-line">
              {beritaUtama.artikelLengkap}
            </div>

            <div className="pt-4 border-t border-[#E6DDF0] flex justify-end">
              <button
                type="button"
                onClick={() => setShowBeritaModal(false)}
                className="px-6 py-2.5 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs rounded-xl transition-colors"
              >
                Tutup Artikel
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </section>
  );
}
