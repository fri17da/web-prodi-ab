import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { dataDokumen } from '../data/prodiData';

export default function DokumenSection() {
  return (
    <section id="dokumen" className="py-16 bg-white border-y border-[#E6DDF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Arsip & Unduhan Resmi"
          title="Dokumen & Pedoman Akademik"
          subtitle="Akses dan unduh dokumen PDF resmi Program Studi D-III Administrasi Bisnis Politeknik Negeri Malang."
          lightBadge
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dataDokumen.map((doc) => (
            <article
              key={doc.id}
              className="bg-[#F7F3FC] rounded-2xl p-6 border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white text-[#7543A0] border border-[#E6DDF0] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#FFC94A] text-[#211832] px-2.5 py-0.5 rounded-md">
                      PDF
                    </span>
                    <span className="text-[11px] font-semibold text-[#6D5B82] bg-white border border-[#E6DDF0] px-2.5 py-0.5 rounded-md tabular-nums">
                      {doc.ukuran}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-[#7543A0] uppercase tracking-wider block">
                    {doc.kategori}
                  </span>
                  <h3 className="font-extrabold text-base text-[#211832] mt-1 leading-snug">
                    {doc.judul}
                  </h3>
                  <p className="text-xs text-[#6D5B82] leading-relaxed mt-2">
                    {doc.deskripsi}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6DDF0] flex flex-wrap items-center gap-2.5">
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Buka PDF
                </a>
                <a
                  href={doc.url}
                  download={doc.namaFileAsli}
                  className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#E6DDF0] text-[#4B2E83] font-bold text-xs px-4 py-2.5 rounded-xl border border-[#E6DDF0] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Unduh
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
