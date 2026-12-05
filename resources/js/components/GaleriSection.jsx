import React, { useState, useMemo } from 'react';
import { ChevronRight, Calendar } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Modal from './ui/Modal';
import { dataGaleri } from '../data/prodiData';

export default function GaleriSection() {
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  const kategoriList = useMemo(
    () => ['Semua', ...new Set(dataGaleri.map((g) => g.kategori))],
    []
  );

  const galeriFiltered = useMemo(
    () => dataGaleri.filter((g) => filterKategori === 'Semua' || g.kategori === filterKategori),
    [filterKategori]
  );

  return (
    <section id="galeri" className="py-16 bg-white border-y border-[#E6DDF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Dokumentasi Kegiatan & Fasilitas"
          title="Galeri Arsip Visual Vokasi"
          subtitle="Potret aktivitas Project Based Learning (PBL Business Exhibition, Table Manner, PEL Expo, AdBis On Show), fasilitas laboratorium, serta kompetisi."
          lightBadge
          rightSlot={
            <div className="flex flex-wrap items-center gap-2">
              {kategoriList.map((kat) => (
                <button
                  key={kat}
                  type="button"
                  onClick={() => setFilterKategori(kat)}
                  className={`text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#7543A0]/30 ${
                    filterKategori === kat
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'bg-[#F7F3FC] text-[#302044] hover:bg-[#E6DDF0]'
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>
          }
        />

        {/* Grid Galeri */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galeriFiltered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveLightboxItem(item)}
              className="text-left group bg-[#F7F3FC] rounded-2xl overflow-hidden border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-lg transition-all flex flex-col focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
            >
              <div className="h-52 w-full relative overflow-hidden bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832]">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#211832] via-[#211832]/45 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <span className="bg-[#FFC94A] text-[#211832] text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-xs">
                      {item.kategori}
                    </span>
                    <span className="text-2xl drop-shadow" aria-hidden="true">
                      {item.emoji}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-purple-200 block">{item.tanggal}</span>
                    <h3 className="font-extrabold text-base leading-snug group-hover:text-[#FFC94A] transition-colors mt-0.5">
                      {item.judul}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between w-full">
                <p className="text-xs text-[#6D5B82] line-clamp-2 leading-relaxed">{item.deskripsi}</p>
                <div className="pt-3 mt-3 border-t border-[#E6DDF0] flex items-center justify-between text-xs text-[#7543A0] font-bold">
                  <span>Lihat Dokumentasi Penuh</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Accessible Modal Lightbox */}
        <Modal
          isOpen={Boolean(activeLightboxItem)}
          onClose={() => setActiveLightboxItem(null)}
          title={activeLightboxItem?.judul}
          badge={activeLightboxItem?.kategori}
          subtitle={activeLightboxItem ? `${activeLightboxItem.tanggal} • Politeknik Negeri Malang` : ''}
          maxWidth="max-w-2xl"
        >
          {activeLightboxItem && (
            <div className="space-y-5">
              <div className="rounded-2xl overflow-hidden border border-[#E6DDF0] bg-[#211832] relative h-64 sm:h-72">
                {activeLightboxItem.image && (
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.judul}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#302044] leading-relaxed">
                {activeLightboxItem.deskripsi}
              </p>

              <div className="bg-[#F7F3FC] p-3.5 rounded-xl border border-[#E6DDF0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#6D5B82] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#7543A0]" />
                  Lokasi:
                </span>
                <span className="font-bold text-[#7543A0]">
                  Jurusan Administrasi Niaga, Politeknik Negeri Malang
                </span>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLightboxItem(null)}
                  className="px-5 py-2.5 bg-[#7543A0] hover:bg-[#43295F] text-white font-bold text-xs rounded-xl transition-colors"
                >
                  Tutup Tampilan
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
