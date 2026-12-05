import React, { useState } from 'react';
import { 
  Menu, X, ChevronDown, GraduationCap, Award, BookOpen, 
  Users, MessageSquare, BookMarked, BarChart3, Image, Newspaper, Home
} from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownAkademik, setDropdownAkademik] = useState(false);
  const [dropdownLayanan, setDropdownLayanan] = useState(false);

  const navigateTo = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    setDropdownAkademik(false);
    setDropdownLayanan(false);

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="w-full z-50 sticky top-0 shadow-sm transition-all">
      {/* Top Bar Gelap Institusional */}
      <div className="bg-[#211832] text-white text-xs py-2 px-4 sm:px-8 border-b border-[#302044]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 tracking-wide font-medium">
            <span className="inline-flex items-center gap-1.5 bg-[#FFC94A] text-[#211832] font-extrabold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
              <Award className="w-3 h-3" /> AKREDITASI BAIK SEKALI
            </span>
            <span className="hidden sm:inline text-purple-200/60">•</span>
            <span className="text-purple-100/90 hidden sm:inline">LAMEMBA / BAN-PT</span>
          </div>
          <div className="flex items-center gap-3 text-purple-200/80 text-[11px] font-medium tracking-wide">
            <span>JURUSAN ADMINISTRASI NIAGA</span>
            <span>•</span>
            <span className="text-[#FFC94A] font-semibold">POLITEKNIK NEGERI MALANG</span>
          </div>
        </div>
      </div>

      {/* Main Header Navbar Putih Formal */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-[#E6DDF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center h-20">
          
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => navigateTo('beranda')}
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7543A0] via-[#43295F] to-[#211832] flex items-center justify-center text-white shadow-md shadow-purple-900/10 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-7 h-7 text-[#FFC94A]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-[#211832] tracking-tight text-lg">D-III Administrasi Bisnis</span>
                <span className="hidden md:inline-block text-[11px] font-bold text-[#7543A0] bg-[#F7F3FC] border border-[#E6DDF0] px-2 py-0.5 rounded-full">
                  A.Md.A.B.
                </span>
              </div>
              <p className="text-xs text-[#6D5B82] font-medium tracking-wide">
                Politeknik Negeri Malang
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            <button
              onClick={() => navigateTo('beranda')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeSection === 'beranda'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
              }`}
            >
              <Home className="w-4 h-4" /> Beranda
            </button>

            {/* Dropdown 1: Direktori Akademik */}
            <div className="relative">
              <button
                onClick={() => setDropdownAkademik(!dropdownAkademik)}
                onBlur={() => setTimeout(() => setDropdownAkademik(false), 200)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  ['dosen', 'alumni', 'prestasi'].includes(activeSection)
                    ? 'bg-[#7543A0]/10 text-[#7543A0]'
                    : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Direktori Akademik
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownAkademik ? 'rotate-180' : ''}`} />
              </button>

              {dropdownAkademik && (
                <div className="absolute top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#E6DDF0] py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <button
                    onClick={() => navigateTo('dosen')}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#302044] hover:bg-[#F7F3FC] hover:text-[#7543A0] flex items-center gap-2.5 font-medium"
                  >
                    <Users className="w-4 h-4 text-[#7543A0]" /> Daftar Dosen
                  </button>
                  <button
                    onClick={() => navigateTo('alumni')}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#302044] hover:bg-[#F7F3FC] hover:text-[#7543A0] flex items-center gap-2.5 font-medium"
                  >
                    <GraduationCap className="w-4 h-4 text-[#7543A0]" /> Direktori Alumni
                  </button>
                  <button
                    onClick={() => navigateTo('prestasi')}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#302044] hover:bg-[#F7F3FC] hover:text-[#7543A0] flex items-center gap-2.5 font-medium"
                  >
                    <Award className="w-4 h-4 text-[#FFC94A]" /> Prestasi Mahasiswa
                  </button>
                </div>
              )}
            </div>

            {/* Dropdown 2: Layanan & Arsip */}
            <div className="relative">
              <button
                onClick={() => setDropdownLayanan(!dropdownLayanan)}
                onBlur={() => setTimeout(() => setDropdownLayanan(false), 200)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  ['polling', 'galeri'].includes(activeSection)
                    ? 'bg-[#7543A0]/10 text-[#7543A0]'
                    : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
                }`}
              >
                <BookMarked className="w-4 h-4" />
                Layanan & Arsip
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownLayanan ? 'rotate-180' : ''}`} />
              </button>

              {dropdownLayanan && (
                <div className="absolute top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#E6DDF0] py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <button
                    onClick={() => navigateTo('polling')}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#302044] hover:bg-[#F7F3FC] hover:text-[#7543A0] flex items-center gap-2.5 font-medium"
                  >
                    <BarChart3 className="w-4 h-4 text-[#7543A0]" /> Polling Akademik
                  </button>
                  <button
                    onClick={() => navigateTo('galeri')}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#302044] hover:bg-[#F7F3FC] hover:text-[#7543A0] flex items-center gap-2.5 font-medium"
                  >
                    <Image className="w-4 h-4 text-[#7543A0]" /> Galeri Dokumentasi
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateTo('forum')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeSection === 'forum'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Forum
            </button>

            <button
              onClick={() => navigateTo('buku-tamu')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeSection === 'buku-tamu'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
              }`}
            >
              <BookMarked className="w-4 h-4" /> Buku Tamu
            </button>

            <button
              onClick={() => navigateTo('berita')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeSection === 'berita'
                  ? 'bg-[#7543A0] text-white shadow-sm'
                  : 'text-[#302044] hover:text-[#7543A0] hover:bg-[#F7F3FC]'
              }`}
            >
              <Newspaper className="w-4 h-4" /> Berita
            </button>

            {/* Quick Action Button */}
            <button
              onClick={() => navigateTo('polling')}
              className="ml-3 bg-gradient-to-r from-[#FFC94A] to-[#D97706] hover:from-[#FFD875] hover:to-[#FFC94A] text-[#211832] font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-md transition-all hover:scale-105 active:scale-95"
            >
              Isi Polling
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#302044] hover:bg-[#F7F3FC] border border-[#E6DDF0]"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E6DDF0] px-4 pt-3 pb-6 space-y-1 shadow-lg max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => navigateTo('beranda')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-[#7543A0]" /> Beranda
            </button>

            <div className="pt-2 pb-1 px-4 text-[11px] font-bold text-[#6D5B82] uppercase tracking-wider">
              Direktori Akademik
            </div>
            <button
              onClick={() => navigateTo('dosen')}
              className="w-full text-left px-6 py-2 rounded-xl text-sm text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-[#7543A0]" /> Daftar Dosen
            </button>
            <button
              onClick={() => navigateTo('alumni')}
              className="w-full text-left px-6 py-2 rounded-xl text-sm text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4 text-[#7543A0]" /> Direktori Alumni
            </button>
            <button
              onClick={() => navigateTo('prestasi')}
              className="w-full text-left px-6 py-2 rounded-xl text-sm text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-[#FFC94A]" /> Prestasi Mahasiswa
            </button>

            <div className="pt-2 pb-1 px-4 text-[11px] font-bold text-[#6D5B82] uppercase tracking-wider">
              Layanan & Arsip
            </div>
            <button
              onClick={() => navigateTo('polling')}
              className="w-full text-left px-6 py-2 rounded-xl text-sm text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-[#7543A0]" /> Polling Akademik
            </button>
            <button
              onClick={() => navigateTo('galeri')}
              className="w-full text-left px-6 py-2 rounded-xl text-sm text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <Image className="w-4 h-4 text-[#7543A0]" /> Galeri Dokumentasi
            </button>

            <div className="pt-2 pb-1 px-4 text-[11px] font-bold text-[#6D5B82] uppercase tracking-wider">
              Interaksi & Informasi
            </div>
            <button
              onClick={() => navigateTo('forum')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#7543A0]" /> Forum Mahasiswa & Alumni
            </button>
            <button
              onClick={() => navigateTo('buku-tamu')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <BookMarked className="w-4 h-4 text-[#7543A0]" /> Buku Tamu Digital
            </button>
            <button
              onClick={() => navigateTo('berita')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#302044] hover:bg-[#F7F3FC] flex items-center gap-2"
            >
              <Newspaper className="w-4 h-4 text-[#7543A0]" /> Berita & Dokumentasi
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
