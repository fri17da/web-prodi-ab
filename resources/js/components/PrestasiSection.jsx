import React, { useState, useMemo } from 'react';
import { Search, Filter, Eye, Award } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Modal from './ui/Modal';
import { dataPrestasi } from '../data/prodiData';

export default function PrestasiSection() {
  const [searchPrestasi, setSearchPrestasi] = useState('');
  const [filterTingkat, setFilterTingkat] = useState('Semua');
  const [previewPrestasi, setPreviewPrestasi] = useState(null);

  const prestasiFiltered = useMemo(() => {
    const q = searchPrestasi.toLowerCase().trim();
    return dataPrestasi.filter((p) => {
      const matchesSearch =
        !q ||
        p.judul.toLowerCase().includes(q) ||
        p.kategori.toLowerCase().includes(q) ||
        p.penyelenggara.toLowerCase().includes(q) ||
        p.delegasi.some((d) => d.toLowerCase().includes(q));
      const matchesTingkat = filterTingkat === 'Semua' || p.tingkat === filterTingkat;
      return matchesSearch && matchesTingkat;
    });
  }, [searchPrestasi, filterTingkat]);

  return (
    <section id="prestasi" className="py-16 bg-white border-y border-[#E6DDF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Kompetisi & Pengembangan Mahasiswa"
          title="Prestasi & Kompetisi Mahasiswa"
          subtitle="Partisipasi dan capaian mahasiswa pada kompetisi administrasi bisnis tingkat nasional maupun internasional, termasuk IBAC 2026, Business Administration Competition, Business Plan, Presentation, Web Design, dan Meeting Plan."
          lightBadge
          rightSlot={
            <div className="w-full md:w-80 relative">
              <label htmlFor="search-prestasi" className="sr-only">
                Cari kompetisi atau bidang lomba
              </label>
              <Search className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="search-prestasi"
                type="text"
                placeholder="Cari kompetisi, bidang, penyelenggara..."
                value={searchPrestasi}
                onChange={(e) => setSearchPrestasi(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-[#F7F3FC] text-xs sm:text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
              />
            </div>
          }
        />

        {/* Filter Tingkat */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" /> Tingkat:
          </span>
          {['Semua', 'Internasional', 'Nasional'].map((tingkat) => (
            <button
              key={tingkat}
              type="button"
              onClick={() => setFilterTingkat(tingkat)}
              className={`cursor-pointer text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#7543A0]/30 ${
                filterTingkat === tingkat
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'bg-[#F7F3FC] text-[#302044] hover:bg-[#E6DDF0]'
              }`}
            >
              {tingkat}
            </button>
          ))}
        </div>

        {/* Grid Prestasi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prestasiFiltered.map((p) => (
            <article
              key={p.id}
              className="group bg-[#F7F3FC] rounded-2xl overflow-hidden border border-[#E6DDF0] hover:border-[#FFC94A] hover:shadow-lg transition-all duration-[250ms] flex flex-col justify-between"
            >
              <div>
                {/* Foto Dokumentasi Prestasi dari folder img */}
                <button
                  type="button"
                  onClick={() => setPreviewPrestasi(p)}
                  aria-label={`Lihat dokumentasi foto ${p.judul}`}
                  className="w-full h-48 relative overflow-hidden bg-gradient-to-br from-[#4B2E83] via-[#43295F] to-[#211832] block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC94A]"
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`Dokumentasi ${p.judul}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {p.icon}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211832]/80 via-[#211832]/20 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 bg-[#211832]/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15">
                      <Eye className="w-3 h-3 text-[#FFC94A]" aria-hidden="true" />
                      Lihat Foto
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs ${
                        p.tingkat === 'Internasional'
                          ? 'bg-gradient-to-r from-[#FFC94A] to-[#D97706] text-[#211832]'
                          : 'bg-[#7543A0] text-white border border-white/15'
                      }`}
                    >
                      {p.tingkat} • {p.tahun}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#FFC94A] truncate drop-shadow">
                      {p.kategori}
                    </span>
                  </div>
                </button>

                {/* Detail Prestasi */}
                <div className="p-5 sm:p-6 space-y-4">
                  <h3 className="font-extrabold text-base text-[#211832] leading-snug group-hover:text-[#4B2E83] transition-colors">
                    {p.judul}
                  </h3>

                  <div className="bg-white p-3.5 rounded-xl border border-[#E6DDF0] space-y-2 text-xs">
                    <div>
                      <span className="text-[#6D5B82] block text-[11px]">Penyelenggara / Forum:</span>
                      <span className="font-semibold text-[#302044]">{p.penyelenggara}</span>
                    </div>
                    <div>
                      <span className="text-[#6D5B82] block text-[11px]">Perwakilan Mahasiswa:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {p.delegasi.map((nama, idx) => (
                          <span
                            key={idx}
                            className="bg-[#F7F3FC] text-[#7543A0] font-semibold px-2 py-0.5 rounded text-[11px] border border-[#E6DDF0]"
                          >
                            {nama}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E6DDF0] flex items-center justify-between text-[11px] text-[#6D5B82]">
                <span>Prodi D-III Administrasi Bisnis</span>
                <span className="font-bold text-[#FFC94A] bg-[#211832] px-2.5 py-0.5 rounded-md">
                  {p.peringkat}
                </span>
              </div>
            </article>
          ))}
        </div>

        {prestasiFiltered.length === 0 && (
          <div className="text-center py-12 bg-[#F7F3FC] rounded-2xl border border-dashed border-[#E6DDF0]">
            <p className="text-sm text-[#6D5B82]">Tidak ada data kompetisi yang sesuai dengan pencarian.</p>
          </div>
        )}

        {/* Modal Preview Foto Prestasi */}
        <Modal
          isOpen={Boolean(previewPrestasi)}
          onClose={() => setPreviewPrestasi(null)}
          title={previewPrestasi?.judul}
          badge={previewPrestasi ? `${previewPrestasi.tingkat} • ${previewPrestasi.tahun}` : ''}
          subtitle={previewPrestasi?.kategori}
          maxWidth="max-w-2xl"
        >
          {previewPrestasi && (
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#E6DDF0] bg-[#211832] max-h-[26rem] flex items-center justify-center">
                {previewPrestasi.image && (
                  <img
                    src={previewPrestasi.image}
                    alt={`Dokumentasi ${previewPrestasi.judul}`}
                    className="w-full h-full max-h-[26rem] object-contain"
                  />
                )}
              </div>

              <div className="bg-[#F7F3FC] p-4 rounded-xl border border-[#E6DDF0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#6D5B82] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  {previewPrestasi.penyelenggara}
                </span>
                <span className="font-bold text-[#211832] bg-[#FFC94A] px-3 py-1 rounded-full">
                  {previewPrestasi.peringkat}
                </span>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
