import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, ArrowRight, Users, GraduationCap, Award, BookOpen, Monitor, Newspaper, Image as ImageIcon, Building2, FileText } from 'lucide-react';
import Modal from '../ui/Modal';
import {
  dataDosen,
  dataMitraJurusan,
  dataAlumni,
  dataPrestasi,
  kurikulum2026,
  fasilitasProdi,
  dataGaleri,
  dataDokumen,
  beritaUtama,
} from '../../data/prodiData';

export default function NavbarSearchModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const searchIndex = useMemo(() => {
    const items = [];

    dataDosen.forEach((d) => {
      items.push({
        id: `dosen-${d.id}`,
        sectionId: 'dosen-page',
        query: d.nama,
        category: 'Dosen',
        title: d.nama,
        subtitle: `No. ${d.no} • NIP/NIK: ${d.nipNik} • NIDN: ${d.nidn}`,
        icon: Users,
      });
    });

    dataMitraJurusan.forEach((m) => {
      items.push({
        id: `mitra-${m.id}`,
        sectionId: 'mitra-page',
        query: m.nama,
        category: 'Mitra Jurusan',
        title: m.nama,
        subtitle: m.alamat ? `No. ${m.no} • ${m.alamat}` : `No. ${m.no} • Mitra Jurusan Administrasi Niaga Polinema`,
        icon: Building2,
      });
    });

    dataAlumni.forEach((a) => {
      items.push({
        id: `alumni-${a.id}`,
        sectionId: 'alumni',
        category: 'Alumni',
        title: a.nama,
        subtitle: `${a.jabatan} – ${a.perusahaan}`,
        icon: GraduationCap,
      });
    });

    dataPrestasi.forEach((p) => {
      items.push({
        id: `prestasi-${p.id}`,
        sectionId: 'prestasi',
        category: 'Prestasi',
        title: p.judul,
        subtitle: `${p.tingkat} (${p.tahun}) • ${p.kategori}`,
        icon: Award,
      });
    });

    kurikulum2026.cpl.forEach((c) => {
      items.push({
        id: `cpl-${c.kode}`,
        sectionId: 'kurikulum-obe',
        category: 'Kurikulum 2026',
        title: `${c.kode}: ${c.judul}`,
        subtitle: c.deskripsi,
        icon: BookOpen,
      });
    });

    fasilitasProdi.forEach((f) => {
      items.push({
        id: `fasilitas-${f.nama}`,
        sectionId: 'fasilitas-lab',
        category: 'Fasilitas',
        title: f.nama,
        subtitle: f.fungsi,
        icon: Monitor,
      });
    });

    dataGaleri.forEach((g) => {
      items.push({
        id: `galeri-${g.id}`,
        sectionId: 'galeri',
        category: 'Galeri',
        title: g.judul,
        subtitle: `${g.kategori} • ${g.tanggal}`,
        icon: ImageIcon,
      });
    });

    dataDokumen.forEach((doc) => {
      items.push({
        id: `dokumen-${doc.id}`,
        sectionId: 'dokumen',
        category: 'Dokumen PDF',
        title: doc.judul,
        subtitle: `${doc.kategori} • ${doc.ukuran}`,
        icon: FileText,
      });
    });

    items.push({
      id: 'berita-utama',
      sectionId: 'berita',
      category: 'Berita',
      title: beritaUtama.judul,
      subtitle: beritaUtama.ringkasanEksekutif,
      icon: Newspaper,
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) {
      return [
        { id: 'quick-profil', sectionId: 'profil-visi-misi', category: 'Profil', title: 'Visi, Misi & Budaya ADBIS BerAKSI', subtitle: 'Arah strategis Program Studi D-III Administrasi Bisnis', icon: BookOpen },
        { id: 'quick-kurikulum', sectionId: 'kurikulum-obe', category: 'Kurikulum', title: 'Kurikulum OBE & OBA Tahun 2026', subtitle: '7 CPL, Pemetaan Mata Kuliah & Project Based Learning', icon: BookOpen },
        { id: 'quick-dosen', sectionId: 'dosen-page', category: 'Direktori', title: 'Daftar 30 Homebase Dosen', subtitle: 'Lampiran I Kepdir Polinema No. 578 Tahun 2024 (NIP/NIK & NIDN)', icon: Users },
        { id: 'quick-mitra', sectionId: 'mitra-page', category: 'Direktori', title: 'Daftar 82 Mitra Jurusan', subtitle: 'Perusahaan, BUMN, perbankan & instansi mitra Administrasi Niaga', icon: Building2 },
        { id: 'quick-polling', sectionId: 'polling', category: 'Layanan', title: 'Polling Akademik Interaktif', subtitle: 'Suarakan prioritas praktikum & PBL semester ini', icon: Award },
      ];
    }

    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, searchIndex]);

  const handleSelectResult = (item) => {
    onClose();
    onNavigate(item.sectionId, item.query || '');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Pencarian Informasi Prodi"
      badge="NAVIGASI CEPAT"
      subtitle="Cari dosen, kurikulum OBE 2026, alumni, prestasi, fasilitas, galeri, atau berita."
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="navbar-global-search" className="sr-only">
            Kata kunci pencarian
          </label>
          <Search className="w-4 h-4 text-[#6D5B82] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            ref={inputRef}
            id="navbar-global-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama dosen, mitra perusahaan, NIP/NIK, mata kuliah, IBAC 2026..."
            className="w-full pl-11 pr-4 py-3 rounded-[14px] border border-[#E6DDF0] bg-[#F5F2FF]/60 text-sm text-[#211832] placeholder:text-[#6D5B82] focus:outline-none focus:border-[#4B2E83] focus:ring-2 focus:ring-[#4B2E83]/20"
          />
        </div>

        <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
          {results.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectResult(item)}
                className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-[12px] hover:bg-[#F5F2FF] transition-colors duration-[250ms] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-[10px] bg-[#F5F2FF] text-[#4B2E83] group-hover:bg-[#4B2E83] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F4B400] bg-[#4B2E83] px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#211832] group-hover:text-[#4B2E83] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#6D5B82] truncate mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6D5B82] group-hover:text-[#4B2E83] shrink-0" aria-hidden="true" />
              </button>
            );
          })}

          {results.length === 0 && (
            <div className="text-center py-8 text-xs text-[#6D5B82] bg-[#F5F2FF]/40 rounded-[14px] border border-dashed border-[#E6DDF0]">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain seperti <em>Dosen</em>, <em>OBE</em>, atau <em>IBAC</em>.
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
