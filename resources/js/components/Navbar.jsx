import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Award,
  BookOpen,
  Users,
  MessageSquare,
  BookMarked,
  BarChart3,
  Image as ImageIcon,
  Newspaper,
  Home,
  Layers,
  Monitor,
  Briefcase,
  Search,
  Sparkles,
  GraduationCap,
  Building2,
  FileText,
} from 'lucide-react';
import NavbarDropdown from './navbar/NavbarDropdown';
import MobileAccordionGroup from './navbar/MobileAccordionGroup';
import NavbarSearchModal from './navbar/NavbarSearchModal';

const PROFIL_ITEMS = [
  {
    id: 'tentang-kami',
    label: 'Mengenal Administrasi Bisnis',
    icon: Sparkles,
  },
  {
    id: 'profil-visi-misi',
    label: 'Visi, Misi & Budaya',
    icon: Sparkles,
  },
  {
    id: 'profil-lulusan',
    label: 'Profil Lulusan & Karier',
    icon: Briefcase,
  },
  {
    id: 'kurikulum-obe',
    label: 'Kurikulum OBE 2026',
    icon: BookOpen,
  },
  {
    id: 'fasilitas-lab',
    label: 'Fasilitas Laboratorium',
    icon: Monitor,
  },
];

const AKADEMIK_ITEMS = [
  {
    id: 'dosen-page',
    href: '/dosen',
    matchIds: ['dosen', 'dosen-page'],
    label: 'Daftar Dosen (30)',
    icon: Users,
  },
  {
    id: 'informasi-akademik',
    label: 'Informasi Akademik',
    icon: Layers,
  },
  {
    id: 'alumni',
    label: 'Direktori Alumni',
    icon: GraduationCap,
  },
  {
    id: 'prestasi',
    label: 'Prestasi Mahasiswa',
    icon: Award,
  },
  {
    id: 'mitra-page',
    href: '/mitra',
    matchIds: ['mitra', 'mitra-page'],
    label: 'Mitra Jurusan (82)',
    icon: Building2,
  },
  {
    id: 'kurikulum-obe',
    label: 'Kurikulum & CPL',
    icon: BookOpen,
  },
];

const LAYANAN_ITEMS = [
  {
    id: 'polling',
    label: 'Polling Akademik',
    icon: BarChart3,
  },
  {
    id: 'galeri',
    label: 'Galeri Dokumentasi',
    icon: ImageIcon,
  },
  {
    id: 'dokumen',
    label: 'Dokumen & Pedoman (PDF)',
    icon: FileText,
  },
  {
    id: 'forum',
    label: 'Forum Diskusi',
    icon: MessageSquare,
  },
  {
    id: 'buku-tamu',
    label: 'Buku Tamu Digital',
    icon: BookMarked,
  },
];

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // null | 'profil' | 'akademik' | 'layanan'
  const [mobileAccordion, setMobileAccordion] = useState({
    profil: false,
    akademik: true,
    layanan: false,
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navContainerRef = useRef(null);
  const profilBtnRef = useRef(null);
  const akademikBtnRef = useRef(null);
  const layananBtnRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const hoverOpenedAtRef = useRef({ key: null, time: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        const previous = openDropdown;
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        if (previous === 'profil') profilBtnRef.current?.focus();
        if (previous === 'akademik') akademikBtnRef.current?.focus();
        if (previous === 'layanan') layananBtnRef.current?.focus();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setSearchOpen(true);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [openDropdown]);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleHoverOpen = (key) => {
    clearCloseTimer();
    if (openDropdown !== key) {
      hoverOpenedAtRef.current = { key, time: Date.now() };
      setOpenDropdown(key);
    }
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleToggleClick = (key) => {
    clearCloseTimer();
    const justOpenedViaHover =
      hoverOpenedAtRef.current.key === key && Date.now() - hoverOpenedAtRef.current.time < 350;

    if (justOpenedViaHover && openDropdown === key) {
      // Keep open if click immediately followed hover (mouse/automated click)
      hoverOpenedAtRef.current = { key: null, time: 0 };
      return;
    }

    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const toggleAccordion = (key) => {
    setMobileAccordion((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const directLinkClass = (sectionId) =>
    `cursor-pointer px-3 py-2 text-[13px] font-semibold transition-all duration-[250ms] flex items-center gap-1.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400] ${
      activeSection === sectionId
        ? 'bg-[#4B2E83] text-white rounded-full shadow-sm shadow-[#4B2E83]/25'
        : 'text-[#211832] hover:bg-[#4B2E83]/10 hover:text-[#4B2E83] rounded-[10px]'
    }`;

  return (
    <>
      {/* Top Bar Institusional */}
      <div className="bg-[#211832] text-white text-xs py-2 px-4 sm:px-8 border-b border-[#302044]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-4">
          <div className="flex items-center gap-2 tracking-wide font-medium">
            <span className="inline-flex items-center gap-1.5 bg-[#E5A900] text-[#211832] font-bold px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase">
              <Award className="w-3 h-3" aria-hidden="true" /> AKREDITASI BAIK SEKALI
            </span>
            <span className="hidden md:inline text-purple-200/50">•</span>
            <span className="text-purple-100/90 hidden md:inline text-[11px]">
              LAMEMBA SK No. 2264/DE/A.5/AR.10/V/2025 (2025–2030)
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-purple-200/85 text-[11px] font-medium tracking-wide">
            <span>JURUSAN ADMINISTRASI NIAGA</span>
            <span className="text-purple-200/40">•</span>
            <span className="text-[#E5A900] font-semibold">POLITEKNIK NEGERI MALANG</span>
          </div>
        </div>
      </div>

      {/* Floating Sticky Rounded Navbar Wrapper */}
      <header
        ref={navContainerRef}
        className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8 pt-3 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto relative pointer-events-auto">
          <nav
            aria-label="Navigasi utama Program Studi D-III Administrasi Bisnis"
            className={`rounded-[20px] px-4 sm:px-6 lg:px-7 h-[74px] sm:h-[78px] flex items-center justify-between gap-3 border transition-all duration-[250ms] ease-out ${
              scrolled
                ? 'bg-white/90 backdrop-blur-md border-[#E6DDF0] shadow-[0_14px_38px_-10px_rgba(75,46,131,0.22)]'
                : 'bg-white border-[#E6DDF0]/90 shadow-[0_10px_30px_-10px_rgba(75,46,131,0.14)]'
            }`}
          >
            {/* Logo + Nama Program Studi (Kiri) */}
            <a
              href="#beranda"
              onClick={(e) => handleLinkClick(e, 'beranda')}
              className="flex items-center gap-3 group select-none shrink-0 rounded-[12px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
            >
              <div className="w-12 h-11 sm:w-14 sm:h-12 rounded-[14px] bg-white border border-[#E6DDF0] shadow-sm flex items-center justify-center p-1 group-hover:scale-105 group-hover:border-[#4B2E83]/40 transition-all duration-[250ms] overflow-hidden">
                <img
                  src="/images/logo-ab.png"
                  alt="Logo Program Studi D-III Administrasi Bisnis Polinema"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="font-extrabold text-[#211832] tracking-tight text-sm sm:text-base group-hover:text-[#4B2E83] transition-colors duration-[250ms]">
                  D-III Administrasi Bisnis
                </div>
                <p className="text-[11px] text-[#6D5B82] font-medium">Politeknik Negeri Malang</p>
              </div>
            </a>

            {/* Desktop Menu (Kanan) */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              {/* Beranda */}
              <a
                href="#beranda"
                onClick={(e) => handleLinkClick(e, 'beranda')}
                aria-current={activeSection === 'beranda' ? 'page' : undefined}
                className={directLinkClass('beranda')}
              >
                <Home
                  className={`w-3.5 h-3.5 ${activeSection === 'beranda' ? 'text-[#F4B400]' : ''}`}
                  aria-hidden="true"
                />
                <span>Beranda</span>
              </a>

              {/* Profil Dropdown */}
              <NavbarDropdown
                id="dropdown-profil"
                label="Profil"
                items={PROFIL_ITEMS}
                activeSection={activeSection}
                isOpen={openDropdown === 'profil'}
                onHoverOpen={() => handleHoverOpen('profil')}
                onScheduleClose={handleScheduleClose}
                onToggleClick={() => handleToggleClick('profil')}
                onClose={() => setOpenDropdown(null)}
                onSelect={handleLinkClick}
                buttonRef={profilBtnRef}
              />

              {/* Akademik Dropdown */}
              <NavbarDropdown
                id="dropdown-direktori-akademik"
                label="Akademik"
                items={AKADEMIK_ITEMS}
                activeSection={activeSection}
                isOpen={openDropdown === 'akademik'}
                onHoverOpen={() => handleHoverOpen('akademik')}
                onScheduleClose={handleScheduleClose}
                onToggleClick={() => handleToggleClick('akademik')}
                onClose={() => setOpenDropdown(null)}
                onSelect={handleLinkClick}
                buttonRef={akademikBtnRef}
              />

              {/* Layanan Dropdown */}
              <NavbarDropdown
                id="dropdown-layanan-arsip"
                label="Layanan"
                items={LAYANAN_ITEMS}
                activeSection={activeSection}
                isOpen={openDropdown === 'layanan'}
                onHoverOpen={() => handleHoverOpen('layanan')}
                onScheduleClose={handleScheduleClose}
                onToggleClick={() => handleToggleClick('layanan')}
                onClose={() => setOpenDropdown(null)}
                onSelect={handleLinkClick}
                buttonRef={layananBtnRef}
                align="right"
              />

              {/* Berita */}
              <a
                href="#berita"
                onClick={(e) => handleLinkClick(e, 'berita')}
                aria-current={activeSection === 'berita' ? 'page' : undefined}
                className={directLinkClass('berita')}
              >
                <span>Berita</span>
              </a>

              {/* Forum (tampil langsung di layar xl, tetap tersedia di dropdown Layanan pada lg) */}
              <a
                href="#forum"
                onClick={(e) => handleLinkClick(e, 'forum')}
                aria-current={activeSection === 'forum' ? 'page' : undefined}
                className={`${directLinkClass('forum')} hidden xl:flex`}
              >
                <span>Forum</span>
              </a>

              {/* Buku Tamu (tampil langsung di layar xl, tetap tersedia di dropdown Layanan pada lg) */}
              <a
                href="#buku-tamu"
                onClick={(e) => handleLinkClick(e, 'buku-tamu')}
                aria-current={activeSection === 'buku-tamu' ? 'page' : undefined}
                className={`${directLinkClass('buku-tamu')} hidden xl:flex`}
              >
                <span>Buku Tamu</span>
              </a>

              {/* Cari Button */}
              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  setSearchOpen(true);
                }}
                aria-label="Buka pencarian informasi prodi"
                className="cursor-pointer ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#E6DDF0] bg-[#F5F2FF] hover:bg-[#4B2E83] text-[#4B2E83] hover:text-white text-[13px] font-semibold transition-all duration-[250ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Cari</span>
              </button>
            </div>

            {/* Mobile Controls: Search + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Buka pencarian informasi prodi"
                className="p-2.5 rounded-[10px] text-[#4B2E83] bg-[#F5F2FF] hover:bg-[#4B2E83] hover:text-white border border-[#E6DDF0] transition-colors duration-[250ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className="p-2.5 rounded-[10px] text-[#211832] bg-[#F5F2FF] hover:bg-[#4B2E83]/10 border border-[#E6DDF0] transition-colors duration-[250ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Expandable Accordion Drawer (Floating Overlay) */}
          {mobileMenuOpen && (
            <div
              id="mobile-navigation-drawer"
              className="lg:hidden absolute left-0 right-0 top-full mt-2.5 bg-white/98 backdrop-blur-xl rounded-[20px] border border-[#E6DDF0] p-4 space-y-2.5 shadow-[0_22px_50px_-12px_rgba(33,24,50,0.28)] max-h-[78vh] overflow-y-auto z-50"
            >
              {/* Beranda */}
              <a
                href="#beranda"
                onClick={(e) => handleLinkClick(e, 'beranda')}
                className={`w-full px-4 py-3 rounded-[12px] text-sm font-bold flex items-center gap-2.5 transition-colors duration-[250ms] ${
                  activeSection === 'beranda'
                    ? 'bg-[#4B2E83] text-white'
                    : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                }`}
              >
                <Home
                  className={`w-4 h-4 ${activeSection === 'beranda' ? 'text-[#F4B400]' : 'text-[#4B2E83]'}`}
                  aria-hidden="true"
                />
                Beranda
              </a>

              {/* Accordion: Profil */}
              <MobileAccordionGroup
                id="mobile-accordion-profil"
                label="Profil"
                icon={Layers}
                items={PROFIL_ITEMS}
                isExpanded={mobileAccordion.profil}
                activeSection={activeSection}
                onToggle={() => toggleAccordion('profil')}
                onSelect={handleLinkClick}
              />

              {/* Accordion: Akademik */}
              <MobileAccordionGroup
                id="mobile-accordion-akademik"
                label="Akademik"
                icon={BookOpen}
                items={AKADEMIK_ITEMS}
                isExpanded={mobileAccordion.akademik}
                activeSection={activeSection}
                onToggle={() => toggleAccordion('akademik')}
                onSelect={handleLinkClick}
              />

              {/* Accordion: Layanan */}
              <MobileAccordionGroup
                id="mobile-accordion-layanan"
                label="Layanan"
                icon={BookMarked}
                items={LAYANAN_ITEMS}
                isExpanded={mobileAccordion.layanan}
                activeSection={activeSection}
                onToggle={() => toggleAccordion('layanan')}
                onSelect={handleLinkClick}
              />

              {/* Direct Mobile Links */}
              <div className="space-y-1 pt-1">
                <a
                  href="#berita"
                  onClick={(e) => handleLinkClick(e, 'berita')}
                  className={`px-4 py-2.5 rounded-[10px] text-sm font-semibold flex items-center gap-2.5 transition-colors duration-[250ms] ${
                    activeSection === 'berita'
                      ? 'bg-[#4B2E83] text-white'
                      : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                  }`}
                >
                  <Newspaper
                    className={`w-4 h-4 ${activeSection === 'berita' ? 'text-[#F4B400]' : 'text-[#4B2E83]'}`}
                    aria-hidden="true"
                  />
                  Berita
                </a>
                <a
                  href="#forum"
                  onClick={(e) => handleLinkClick(e, 'forum')}
                  className={`px-4 py-2.5 rounded-[10px] text-sm font-semibold flex items-center gap-2.5 transition-colors duration-[250ms] ${
                    activeSection === 'forum'
                      ? 'bg-[#4B2E83] text-white'
                      : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                  }`}
                >
                  <MessageSquare
                    className={`w-4 h-4 ${activeSection === 'forum' ? 'text-[#F4B400]' : 'text-[#4B2E83]'}`}
                    aria-hidden="true"
                  />
                  Forum
                </a>
                <a
                  href="#buku-tamu"
                  onClick={(e) => handleLinkClick(e, 'buku-tamu')}
                  className={`px-4 py-2.5 rounded-[10px] text-sm font-semibold flex items-center gap-2.5 transition-colors duration-[250ms] ${
                    activeSection === 'buku-tamu'
                      ? 'bg-[#4B2E83] text-white'
                      : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                  }`}
                >
                  <BookMarked
                    className={`w-4 h-4 ${activeSection === 'buku-tamu' ? 'text-[#F4B400]' : 'text-[#4B2E83]'}`}
                    aria-hidden="true"
                  />
                  Buku Tamu
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Global Search Modal */}
      <NavbarSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}
