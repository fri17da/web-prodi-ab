import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Filter,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Users,
  FileText,
  RotateCcw,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown,
} from 'lucide-react';
import DosenCard from './dosen/DosenCard';
import { dataDosen, homebaseDosenMeta } from '../data/prodiData';

const ITEMS_PER_PAGE = 12;

export default function DosenPage({ onBackHome, initialQuery = '' }) {
  const [searchDosen, setSearchDosen] = useState(initialQuery);
  const [filterNidn, setFilterNidn] = useState('Semua');
  const [sortBy, setSortBy] = useState('no');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (initialQuery) {
      setSearchDosen(initialQuery);
      setCurrentPage(1);
    }
  }, [initialQuery]);

  const nidnFilters = ['Semua', 'Memiliki NIDN', 'NIDN (-)'];

  const totalDenganNidn = useMemo(
    () => dataDosen.filter((d) => d.nidn && d.nidn !== '-').length,
    []
  );

  const dosenFiltered = useMemo(() => {
    const q = searchDosen.toLowerCase().trim();
    const filtered = dataDosen.filter((d) => {
      const matchesSearch =
        !q ||
        d.nama.toLowerCase().includes(q) ||
        d.nipNik.toLowerCase().includes(q) ||
        d.nidn.toLowerCase().includes(q) ||
        String(d.no) === q;

      const hasNidn = d.nidn && d.nidn !== '-';
      const matchesNidn =
        filterNidn === 'Semua' ||
        (filterNidn === 'Memiliki NIDN' && hasNidn) ||
        (filterNidn === 'NIDN (-)' && !hasNidn);

      return matchesSearch && matchesNidn;
    });

    if (sortBy === 'nama') {
      return [...filtered].sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    }
    return [...filtered].sort((a, b) => a.no - b.no);
  }, [searchDosen, filterNidn, sortBy]);

  const totalPages = Math.max(1, Math.ceil(dosenFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedDosen = useMemo(() => {
    if (viewMode === 'table') {
      return dosenFiltered;
    }
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return dosenFiltered.slice(start, start + ITEMS_PER_PAGE);
  }, [dosenFiltered, safePage, viewMode]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchDosen('');
    setFilterNidn('Semua');
    setSortBy('no');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilter = Boolean(searchDosen || filterNidn !== 'Semua' || sortBy !== 'no');

  return (
    <section aria-labelledby="dosen-page-title" className="py-8 sm:py-12">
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
            <span className="font-bold text-[#4B2E83]">Daftar Homebase Dosen</span>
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
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                {homebaseDosenMeta.lampiran} • Kepdir Polinema No. {homebaseDosenMeta.nomor}
              </span>
              <h1 id="dosen-page-title" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {homebaseDosenMeta.judul}
              </h1>
              <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed flex items-start gap-2">
                <FileText className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Berdasarkan {homebaseDosenMeta.dasar} Nomor {homebaseDosenMeta.nomor}, Tanggal{' '}
                  {homebaseDosenMeta.tanggal}. Seluruh data mencakup Nomor Urut, Nama Lengkap &amp; Gelar,
                  NIP/NIK, serta NIDN resmi.
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-center">
                <div className="text-2xl font-extrabold text-[#F4B400]">{dataDosen.length}</div>
                <div className="text-[11px] text-purple-100 font-medium">Total Homebase</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-center">
                <div className="text-2xl font-extrabold text-white">{totalDenganNidn}</div>
                <div className="text-[11px] text-purple-100 font-medium">Memiliki NIDN</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls Panel */}
        <div className="bg-white rounded-[20px] p-5 sm:p-6 border border-[#E6DDF0] shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-96">
              <label htmlFor="dosen-page-search" className="sr-only">
                Cari nama dosen, NIP/NIK, atau NIDN
              </label>
              <Search
                className="w-4 h-4 text-[#6D5B82] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="dosen-page-search"
                type="text"
                value={searchDosen}
                onChange={(e) => handleFilterChange(setSearchDosen, e.target.value)}
                placeholder="Cari nama dosen, NIP/NIK, atau NIDN..."
                className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border border-[#E6DDF0] bg-[#F7F3FC] text-xs sm:text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#4B2E83] focus:ring-2 focus:ring-[#4B2E83]/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#6D5B82] flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" /> Status NIDN:
              </span>
              {nidnFilters.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => handleFilterChange(setFilterNidn, status)}
                  className={`cursor-pointer text-xs px-3 py-1.5 rounded-[10px] font-semibold transition-all duration-[250ms] ${
                    filterNidn === status
                      ? 'bg-[#4B2E83] text-white shadow-xs'
                      : 'bg-[#F5F2FF] text-[#302044] hover:bg-[#E6DDF0]'
                  }`}
                >
                  {status}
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
                Sesuai SK (No. 1–30)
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
                aria-label="Mode tampilan daftar dosen"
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
                  Tabel SK
                </button>
              </div>

              <span className="text-xs text-[#6D5B82] font-medium">
                Menampilkan <strong className="text-[#211832]">{paginatedDosen.length}</strong> dari{' '}
                <strong className="text-[#4B2E83]">{dosenFiltered.length}</strong> dosen
              </span>
            </div>
          </div>
        </div>

        {/* Content: Grid or Official SK Table */}
        {paginatedDosen.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {paginatedDosen.map((dosen, idx) => (
                <DosenCard key={dosen.id} dosen={dosen} variant="full" index={idx} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[20px] border border-[#E6DDF0] shadow-xs overflow-hidden">
              <div className="px-6 py-4 bg-[#F7F3FC] border-b border-[#E6DDF0] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-[#211832]">
                    Lampiran I Kepdir Polinema Nomor {homebaseDosenMeta.nomor}
                  </h2>
                  <p className="text-xs text-[#6D5B82]">
                    {homebaseDosenMeta.judul} • Tanggal {homebaseDosenMeta.tanggal}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#4B2E83] bg-white border border-[#E6DDF0] px-3 py-1 rounded-full">
                  {dosenFiltered.length} Dosen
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
                        Nama
                      </th>
                      <th scope="col" className="py-3.5 px-4 font-bold">
                        NIP/NIK
                      </th>
                      <th scope="col" className="py-3.5 px-4 font-bold">
                        NIDN
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6DDF0] text-xs sm:text-sm">
                    {paginatedDosen.map((dosen) => (
                      <tr
                        key={dosen.id}
                        className="hover:bg-[#F7F3FC]/80 transition-colors"
                      >
                        <td className="py-3 px-4 text-center font-bold text-[#4B2E83] tabular-nums">
                          {dosen.no}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#211832]">{dosen.nama}</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#302044] tabular-nums">
                          {dosen.nipNik}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[#4B2E83] tabular-nums">
                          {dosen.nidn}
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
              Tidak ada dosen yang cocok dengan kata kunci atau filter yang dipilih.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#4B2E83] text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Tampilkan Semua Dosen
            </button>
          </div>
        )}

        {/* Pagination (Grid Mode) */}
        {viewMode === 'grid' && totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman daftar dosen"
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
