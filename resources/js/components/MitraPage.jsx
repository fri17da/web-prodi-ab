import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Filter,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Building2,
  MapPin,
  RotateCcw,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown,
} from 'lucide-react';
import MitraCard from './mitra/MitraCard';
import { dataMitraJurusan } from '../data/prodiData';

const ITEMS_PER_PAGE = 12;

const QUICK_KEYWORDS = [
  { label: 'Semua', keyword: '' },
  { label: 'Malang', keyword: 'malang' },
  { label: 'Batu', keyword: 'batu' },
  { label: 'Surabaya', keyword: 'surabaya' },
  { label: 'PLN', keyword: 'pln' },
  { label: 'Astra', keyword: 'astra' },
  { label: 'Bank / Keuangan', keyword: 'bank' },
];

export default function MitraPage({ onBackHome, initialQuery = '' }) {
  const [searchMitra, setSearchMitra] = useState(initialQuery);
  const [activeKeyword, setActiveKeyword] = useState('');
  const [sortBy, setSortBy] = useState('no');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (initialQuery) {
      setSearchMitra(initialQuery);
      setCurrentPage(1);
    }
  }, [initialQuery]);

  const totalDenganAlamat = useMemo(
    () => dataMitraJurusan.filter((m) => Boolean(m.alamat && m.alamat.trim())).length,
    []
  );

  const mitraFiltered = useMemo(() => {
    const q = searchMitra.toLowerCase().trim();
    const kw = activeKeyword.toLowerCase().trim();

    const filtered = dataMitraJurusan.filter((m) => {
      const text = `${m.no} ${m.nama} ${m.alamat}`.toLowerCase();
      const matchesSearch = !q || text.includes(q);
      const matchesKeyword = !kw || text.includes(kw);
      return matchesSearch && matchesKeyword;
    });

    if (sortBy === 'nama') {
      return [...filtered].sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    }
    return [...filtered].sort((a, b) => a.no - b.no);
  }, [searchMitra, activeKeyword, sortBy]);

  const totalPages = Math.max(1, Math.ceil(mitraFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedMitra = useMemo(() => {
    if (viewMode === 'table') {
      return mitraFiltered;
    }
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return mitraFiltered.slice(start, start + ITEMS_PER_PAGE);
  }, [mitraFiltered, safePage, viewMode]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchMitra('');
    setActiveKeyword('');
    setSortBy('no');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilter = Boolean(searchMitra || activeKeyword || sortBy !== 'no');

  return (
    <section aria-labelledby="mitra-page-title" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6D5B82]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="hover:text-[#4B2E83] font-semibold transition-colors"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span>Direktori Akademik</span>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#4B2E83]">Mitra Jurusan</span>
          </nav>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] bg-white border border-[#E6DDF0] text-xs font-bold text-[#4B2E83] hover:bg-[#4B2E83] hover:text-white transition-all duration-[250ms] shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Kembali ke Halaman Utama
          </a>
        </div>

        {/* Dedicated Page Header Banner */}
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#4B2E83] via-[#43295F] to-[#211832] text-white p-7 sm:p-10 shadow-xl border border-purple-700/30">
          <div
            className="absolute -right-20 -bottom-20 w-72 h-72 bg-[#F4B400]/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 bg-[#F4B400] text-[#211832] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                Jejaring Industri &amp; Instansi Resmi
              </span>
              <h1 id="mitra-page-title" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Daftar Mitra Jurusan Administrasi Niaga
              </h1>
              <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Direktori lengkap {dataMitraJurusan.length} perusahaan, BUMN, perbankan, industri manufaktur,
                  perhotelan, dan instansi mitra Jurusan Administrasi Niaga Politeknik Negeri Malang beserta alamat resminya.
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-center">
                <div className="text-2xl font-extrabold text-[#F4B400]">{dataMitraJurusan.length}</div>
                <div className="text-[11px] text-purple-100 font-medium">Total Mitra</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-center">
                <div className="text-2xl font-extrabold text-white">{totalDenganAlamat}</div>
                <div className="text-[11px] text-purple-100 font-medium">Alamat Terdata</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls Panel */}
        <div className="bg-white rounded-[20px] p-5 sm:p-6 border border-[#E6DDF0] shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-96">
              <label htmlFor="mitra-page-search" className="sr-only">
                Cari nama perusahaan atau alamat mitra
              </label>
              <Search
                className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="mitra-page-search"
                type="text"
                value={searchMitra}
                onChange={(e) => handleFilterChange(setSearchMitra, e.target.value)}
                placeholder="Cari nama perusahaan, kota, atau alamat..."
                className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border border-[#E6DDF0] bg-[#F7F3FC] text-xs sm:text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#4B2E83] focus:ring-2 focus:ring-[#4B2E83]/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#6D5B82] flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" /> Filter Cepat:
              </span>
              {QUICK_KEYWORDS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleFilterChange(setActiveKeyword, item.keyword)}
                  className={`cursor-pointer text-xs px-3 py-1.5 rounded-[10px] font-semibold transition-all duration-[250ms] ${
                    activeKeyword === item.keyword
                      ? 'bg-[#4B2E83] text-white shadow-xs'
                      : 'bg-[#F5F2FF] text-[#302044] hover:bg-[#E6DDF0]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E6DDF0]/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#6D5B82] flex items-center gap-1 mr-1">
                <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" /> Urutan:
              </span>
              <button
                type="button"
                onClick={() => handleFilterChange(setSortBy, 'no')}
                className={`cursor-pointer text-xs px-3 py-1.5 rounded-[10px] font-semibold transition-all duration-[250ms] ${
                  sortBy === 'no'
                    ? 'bg-[#4B2E83] text-white shadow-xs'
                    : 'bg-[#F5F2FF] text-[#302044] hover:bg-[#E6DDF0]'
                }`}
              >
                Sesuai Daftar (No. 1–82)
              </button>
              <button
                type="button"
                onClick={() => handleFilterChange(setSortBy, 'nama')}
                className={`cursor-pointer text-xs px-3 py-1.5 rounded-[10px] font-semibold transition-all duration-[250ms] ${
                  sortBy === 'nama'
                    ? 'bg-[#4B2E83] text-white shadow-xs'
                    : 'bg-[#F5F2FF] text-[#302044] hover:bg-[#E6DDF0]'
                }`}
              >
                Nama (A–Z)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer inline-flex items-center gap-1 text-xs font-bold text-[#4B2E83] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
                </button>
              )}

              <div
                role="group"
                aria-label="Mode tampilan daftar mitra"
                className="inline-flex items-center bg-[#F5F2FF] border border-[#E6DDF0] rounded-[10px] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-xs font-bold transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#4B2E83] text-white shadow-xs'
                      : 'text-[#302044] hover:text-[#4B2E83]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  Kartu
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-xs font-bold transition-colors ${
                    viewMode === 'table'
                      ? 'bg-[#4B2E83] text-white shadow-xs'
                      : 'text-[#302044] hover:text-[#4B2E83]'
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  Tabel
                </button>
              </div>

              <span className="text-xs text-[#6D5B82] font-medium">
                Menampilkan <strong className="text-[#211832]">{paginatedMitra.length}</strong> dari{' '}
                <strong className="text-[#4B2E83]">{mitraFiltered.length}</strong> mitra
              </span>
            </div>
          </div>
        </div>

        {/* Content: Grid or Table */}
        {paginatedMitra.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {paginatedMitra.map((mitra, idx) => (
                <MitraCard key={mitra.id} mitra={mitra} index={idx} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[20px] border border-[#E6DDF0] shadow-xs overflow-hidden">
              <div className="px-6 py-4 bg-[#F7F3FC] border-b border-[#E6DDF0] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-[#211832]">
                    Daftar Resmi Mitra Jurusan Administrasi Niaga
                  </h2>
                  <p className="text-xs text-[#6D5B82]">
                    Politeknik Negeri Malang • {mitraFiltered.length} Perusahaan &amp; Instansi
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#4B2E83] bg-white border border-[#E6DDF0] px-3 py-1 rounded-full">
                  {mitraFiltered.length} Mitra
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#211832] text-white text-xs uppercase tracking-wider">
                      <th scope="col" className="py-3.5 px-4 font-bold w-16 text-center">
                        No.
                      </th>
                      <th scope="col" className="py-3.5 px-4 font-bold">
                        Nama Perusahaan / Instansi
                      </th>
                      <th scope="col" className="py-3.5 px-4 font-bold">
                        Alamat
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6DDF0] text-xs sm:text-sm">
                    {paginatedMitra.map((mitra) => (
                      <tr key={mitra.id} className="hover:bg-[#F7F3FC]/80 transition-colors">
                        <td className="py-3 px-4 text-center font-bold text-[#4B2E83] tabular-nums">
                          {mitra.no}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#211832]">{mitra.nama}</td>
                        <td className="py-3 px-4 text-xs text-[#302044]">
                          {mitra.alamat ? (
                            mitra.alamat
                          ) : (
                            <span className="text-[#6D5B82] italic">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        ) : (
          <div className="text-center py-14 bg-white rounded-[20px] border border-dashed border-[#E6DDF0] space-y-3">
            <p className="text-sm text-[#6D5B82] font-medium">
              Tidak ada mitra jurusan yang cocok dengan kata kunci atau filter yang dipilih.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#4B2E83] text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Tampilkan Semua Mitra
            </button>
          </div>
        )}

        {/* Pagination (Grid Mode) */}
        {viewMode === 'grid' && totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman daftar mitra jurusan"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] border border-[#E6DDF0] bg-white text-xs font-bold text-[#211832] hover:bg-[#F5F2FF] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                aria-current={safePage === page ? 'page' : undefined}
                onClick={() => handlePageChange(page)}
                className={`cursor-pointer w-9 h-9 rounded-[10px] text-xs font-extrabold transition-all duration-[250ms] ${
                  safePage === page
                    ? 'bg-[#4B2E83] text-white shadow-sm'
                    : 'bg-white border border-[#E6DDF0] text-[#211832] hover:bg-[#F5F2FF]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] border border-[#E6DDF0] bg-white text-xs font-bold text-[#211832] hover:bg-[#F5F2FF] transition-colors"
            >
              Berikutnya <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
