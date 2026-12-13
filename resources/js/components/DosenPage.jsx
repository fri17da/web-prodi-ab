import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Filter,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ArrowUpDown,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import DosenDirectoryList from './dosen/DosenDirectoryList';
import { dataDosen, homebaseDosenMeta } from '../data/prodiData';

const ITEMS_PER_PAGE = 15;

export default function DosenPage({ onBackHome, initialQuery = '' }) {
  const [searchDosen, setSearchDosen] = useState(initialQuery);
  const [filterNidn, setFilterNidn] = useState('Semua');
  const [sortBy, setSortBy] = useState('no');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (initialQuery) {
      setSearchDosen(initialQuery);
      setCurrentPage(1);
    }
  }, [initialQuery]);

  const nidnFilters = ['Semua', 'Memiliki NIDN', 'NIDN (-)'];

  const dosenFiltered = useMemo(() => {
    const q = searchDosen.toLowerCase().trim();
    const filtered = dataDosen.filter((d) => {
      const matchesSearch =
        !q ||
        d.nama.toLowerCase().includes(q) ||
        d.nipNik.toLowerCase().includes(q) ||
        d.nidn.toLowerCase().includes(q);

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
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return dosenFiltered.slice(start, start + ITEMS_PER_PAGE);
  }, [dosenFiltered, safePage]);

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
    <section aria-labelledby="dosen-page-title" className="py-10 sm:py-14 bg-[#F7F3FC]">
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
              className="hover:text-[#7543A0] font-semibold transition-colors"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span>Direktori Akademik</span>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#211832]">Dosen Program Studi</span>
          </nav>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E6DDF0] text-xs font-bold text-[#7543A0] hover:bg-[#7543A0] hover:text-white transition-all shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Kembali ke Halaman Utama
          </a>
        </div>

        {/* Heading Matching Direktori Alumni */}
        <SectionHeader
          eyebrow="Direktori Akademik"
          title="Dosen Program Studi"
          subtitle={`Direktori tenaga pengajar resmi Program Studi D-III Administrasi Bisnis berdasarkan ${homebaseDosenMeta.dasar} Nomor ${homebaseDosenMeta.nomor} (${homebaseDosenMeta.tanggal}).`}
          rightSlot={
            <div className="w-full md:w-80 relative">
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
                placeholder="Cari dosen, NIP/NIK, NIDN..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDF0] bg-white text-xs sm:text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
              />
            </div>
          }
        />

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" /> Status NIDN:
            </span>
            {nidnFilters.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => handleFilterChange(setFilterNidn, status)}
                className={`cursor-pointer text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#7543A0]/30 ${
                  filterNidn === status
                    ? 'bg-[#7543A0] text-white shadow-sm'
                    : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
                }`}
              >
                {status}
              </button>
            ))}

            <span className="text-xs font-bold text-[#6D5B82] ml-2 mr-1 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" /> Urutan:
            </span>
            <button
              type="button"
              onClick={() => handleFilterChange(setSortBy, 'no')}
              className={`cursor-pointer text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all ${
                sortBy === 'no'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
              }`}
            >
              Sesuai SK
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange(setSortBy, 'nama')}
              className={`cursor-pointer text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all ${
                sortBy === 'nama'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
              }`}
            >
              A–Z
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="cursor-pointer inline-flex items-center gap-1 text-xs font-bold text-[#7543A0] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
              </button>
            )}

            <span className="text-xs text-[#6D5B82]">
              Menampilkan <strong className="text-[#211832]">{paginatedDosen.length}</strong> dari{' '}
              <strong className="text-[#7543A0]">{dosenFiltered.length}</strong> dosen
            </span>
          </div>
        </div>

        {/* Directory List View (Tanpa Card) */}
        {paginatedDosen.length > 0 ? (
          <DosenDirectoryList dosenList={paginatedDosen} />
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E6DDF0] space-y-3">
            <p className="text-sm text-[#6D5B82]">
              Tidak ada dosen yang cocok dengan pencarian atau filter yang dipilih.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7543A0] text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Tampilkan Semua Dosen
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman daftar dosen"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs font-bold text-[#211832] hover:bg-[#E6DDF0] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                aria-current={safePage === page ? 'page' : undefined}
                onClick={() => handlePageChange(page)}
                className={`cursor-pointer w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                  safePage === page
                    ? 'bg-[#7543A0] text-white shadow-sm'
                    : 'bg-white border border-[#E6DDF0] text-[#211832] hover:bg-[#E6DDF0]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs font-bold text-[#211832] hover:bg-[#E6DDF0] transition-colors"
            >
              Berikutnya <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
