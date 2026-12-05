import React, { useState, useMemo } from 'react';
import { Search, Filter, GraduationCap, Building2, MapPin, UserCheck } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { dataAlumni } from '../data/prodiData';

export default function AlumniSection() {
  const [searchAlumni, setSearchAlumni] = useState('');
  const [filterSektor, setFilterSektor] = useState('Semua');

  const sektorList = useMemo(
    () => ['Semua', ...new Set(dataAlumni.map((a) => a.sektor))],
    []
  );

  const alumniFiltered = useMemo(() => {
    const q = searchAlumni.toLowerCase().trim();
    return dataAlumni.filter((a) => {
      const matchesSearch =
        !q ||
        a.nama.toLowerCase().includes(q) ||
        a.perusahaan.toLowerCase().includes(q) ||
        a.jabatan.toLowerCase().includes(q);
      const matchesSektor = filterSektor === 'Semua' || a.sektor === filterSektor;
      return matchesSearch && matchesSektor;
    });
  }, [searchAlumni, filterSektor]);

  return (
    <section id="alumni" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Jejaring & Testimoni Lulusan"
          title="Direktori Alumni (A.Md.A.B.)"
          subtitle="Lulusan D-III Administrasi Bisnis Polinema berkiprah di Perusahaan Jasa, Manufaktur & Pertambangan, Ritel & BUMN, Instansi Pemerintah, serta Kewirausahaan Mandiri."
          rightSlot={
            <div className="w-full md:w-80 relative">
              <label htmlFor="search-alumni" className="sr-only">
                Cari alumni, perusahaan, atau posisi
              </label>
              <Search className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="search-alumni"
                type="text"
                placeholder="Cari alumni, perusahaan, posisi..."
                value={searchAlumni}
                onChange={(e) => setSearchAlumni(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-white text-xs sm:text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
              />
            </div>
          }
        />

        {/* Filter Sektor Karir */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Sektor Karier:
          </span>
          {sektorList.map((sektor) => (
            <button
              key={sektor}
              type="button"
              onClick={() => setFilterSektor(sektor)}
              className={`text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#7543A0]/30 ${
                filterSektor === sektor
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
              }`}
            >
              {sektor}
            </button>
          ))}
        </div>

        {/* Grid Alumni */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumniFiltered.map((alumni) => (
            <article
              key={alumni.id}
              className="bg-white rounded-2xl p-6 border border-[#E6DDF0] hover:border-[#7543A0] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-[#FFC94A] text-[#211832] px-2.5 py-0.5 rounded-md">
                      {alumni.sektor}
                    </span>
                    <h3 className="font-extrabold text-base text-[#211832] mt-2 leading-snug">
                      {alumni.nama}
                    </h3>
                    <p className="text-xs text-[#6D5B82]">
                      Lulusan {alumni.tahunLulus} • Angkatan {alumni.angkatan}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3FC] text-[#7543A0] flex items-center justify-center shrink-0 border border-[#E6DDF0]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-[#F7F3FC] p-3.5 rounded-xl border border-[#E6DDF0] space-y-1.5">
                  <div className="text-xs font-bold text-[#211832]">{alumni.jabatan}</div>
                  <div className="text-xs text-[#7543A0] font-semibold flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 shrink-0" /> {alumni.perusahaan}
                  </div>
                  <div className="text-[11px] text-[#6D5B82] flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Penempatan: {alumni.kota}
                  </div>
                </div>

                <blockquote className="text-xs text-[#302044] italic bg-amber-50/50 p-3.5 rounded-xl border-l-4 border-[#FFC94A] leading-relaxed">
                  &ldquo;{alumni.testimoni}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E6DDF0] flex items-center justify-between text-[11px]">
                <span className="text-[#6D5B82]">
                  Gelar: <strong className="text-[#211832]">A.Md.A.B.</strong>
                </span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Alumni D-III AB
                </span>
              </div>
            </article>
          ))}
        </div>

        {alumniFiltered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E6DDF0]">
            <p className="text-sm text-[#6D5B82]">Tidak ada profil alumni yang cocok dengan pencarian.</p>
          </div>
        )}
      </div>
    </section>
  );
}
