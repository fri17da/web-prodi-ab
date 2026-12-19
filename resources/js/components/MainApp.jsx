import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import SambutanSection from './SambutanSection';
import InformasiAkademikSection from './InformasiAkademikSection';
import ProfilKurikulumSection from './ProfilKurikulumSection';
import DosenSection from './DosenSection';
import DosenPage from './DosenPage';
import MitraSection from './MitraSection';
import MitraPage from './MitraPage';
import AlumniSection from './AlumniSection';
import PrestasiSection from './PrestasiSection';
import ForumSection from './ForumSection';
import BukuTamuSection from './BukuTamuSection';
import PollingSection from './PollingSection';
import GaleriSection from './GaleriSection';
import DokumenSection from './DokumenSection';
import BeritaSection from './BeritaSection';
import Footer from './Footer';

const SECTION_IDS = [
  'beranda',
  'tentang-kami',
  'informasi-akademik',
  'profil-visi-misi',
  'profil-lulusan',
  'kurikulum-obe',
  'fasilitas-lab',
  'profil-kurikulum',
  'dosen',
  'alumni',
  'prestasi',
  'mitra',
  'forum',
  'buku-tamu',
  'polling',
  'galeri',
  'dokumen',
  'berita',
];

function isDosenPath(pathname) {
  const normalized = pathname.replace(/^\/+|\/+$/g, '');
  return normalized === 'dosen' || normalized === 'akademik/dosen';
}

function isMitraPath(pathname) {
  const normalized = pathname.replace(/^\/+|\/+$/g, '');
  return normalized === 'mitra' || normalized === 'akademik/mitra';
}

function resolveInitialRoute(pathname) {
  if (isDosenPath(pathname)) return 'dosen';
  if (isMitraPath(pathname)) return 'mitra';
  return 'home';
}

export default function MainApp() {
  const [currentRoute, setCurrentRoute] = useState(() =>
    resolveInitialRoute(window.location.pathname)
  );
  const [activeSection, setActiveSection] = useState(() => {
    const route = resolveInitialRoute(window.location.pathname);
    if (route === 'dosen') return 'dosen-page';
    if (route === 'mitra') return 'mitra-page';
    return 'beranda';
  });
  const [dosenSearchQuery, setDosenSearchQuery] = useState('');
  const [mitraSearchQuery, setMitraSearchQuery] = useState('');
  const [showBeritaModal, setShowBeritaModal] = useState(false);

  const openDosenPage = useCallback((initialQuery = '') => {
    setDosenSearchQuery(initialQuery);
    setCurrentRoute('dosen');
    setActiveSection('dosen-page');
    if (!isDosenPath(window.location.pathname)) {
      window.history.pushState({ route: 'dosen' }, '', '/dosen');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openMitraPage = useCallback((initialQuery = '') => {
    setMitraSearchQuery(initialQuery);
    setCurrentRoute('mitra');
    setActiveSection('mitra-page');
    if (!isMitraPath(window.location.pathname)) {
      window.history.pushState({ route: 'mitra' }, '', '/mitra');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setDosenSearchQuery('');
    setMitraSearchQuery('');
    setCurrentRoute('home');
    setActiveSection('beranda');
    if (window.location.pathname !== '/') {
      window.history.pushState({ route: 'home' }, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (sectionId, optionalQuery = '') => {
      if (sectionId === 'dosen-page') {
        openDosenPage(optionalQuery);
        return;
      }

      if (sectionId === 'mitra-page') {
        openMitraPage(optionalQuery);
        return;
      }

      if (currentRoute !== 'home') {
        setCurrentRoute('home');
        setActiveSection(sectionId);
        window.history.pushState({ route: 'home', sectionId }, '', `/#${sectionId}`);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }

      setActiveSection(sectionId);
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.location.hash !== `#${sectionId}`) {
            window.history.replaceState(null, '', `#${sectionId}`);
          }
        }
      });
    },
    [currentRoute, openDosenPage, openMitraPage]
  );

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      if (isDosenPath(window.location.pathname)) {
        setCurrentRoute('dosen');
        setActiveSection('dosen-page');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (isMitraPath(window.location.pathname)) {
        setCurrentRoute('mitra');
        setActiveSection('mitra-page');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentRoute('home');
        const hashId = window.location.hash.replace('#', '');
        const target = SECTION_IDS.includes(hashId) ? hashId : 'beranda';
        setActiveSection(target);
        setTimeout(() => {
          document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync URL hash / SPA path on initial load
  useEffect(() => {
    if (isDosenPath(window.location.pathname)) {
      setCurrentRoute('dosen');
      setActiveSection('dosen-page');
      return;
    }

    if (isMitraPath(window.location.pathname)) {
      setCurrentRoute('mitra');
      setActiveSection('mitra-page');
      return;
    }

    const hashId = window.location.hash.replace('#', '');
    const pathId = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const targetId = SECTION_IDS.includes(hashId)
      ? hashId
      : SECTION_IDS.includes(pathId)
        ? pathId
        : null;

    if (targetId) {
      setActiveSection(targetId);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  // Scroll-spy via IntersectionObserver when on home route
  useEffect(() => {
    if (currentRoute !== 'home') return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentRoute]);

  return (
    <div className="min-h-screen bg-[#F7F3FC] text-[#211832] flex flex-col font-sans selection:bg-[#FFC94A] selection:text-[#211832]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#FFC94A] focus:text-[#211832] focus:px-4 focus:py-2 focus:rounded-xl focus:font-bold focus:text-xs"
      >
        Lewati ke konten utama
      </a>

      {/* Navbar Institusional Sticky Glassmorphic */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentRoute === 'dosen' ? (
          <DosenPage
            onBackHome={handleBackHome}
            initialQuery={dosenSearchQuery}
          />
        ) : currentRoute === 'mitra' ? (
          <MitraPage
            onBackHome={handleBackHome}
            initialQuery={mitraSearchQuery}
          />
        ) : (
          <>
            {/* Fitur 1: Hero Campus Banner + Quick Access 4 Menu */}
            <HeroSection onNavigate={handleNavigate} />

            {/* Sambutan / Mengenal Administrasi Bisnis + 4 Metrik Utama */}
            <SambutanSection onNavigate={handleNavigate} />

            {/* Informasi Akademik, Pengumuman, Kegiatan & Agenda */}
            <InformasiAkademikSection
              onNavigate={handleNavigate}
              onOpenBeritaModal={() => setShowBeritaModal(true)}
            />

            {/* Profil, Visi Misi, ADBIS BerAKSI, KKNI Level 5, Kurikulum OBE/OBA 2026, Fasilitas & Bento Grid */}
            <ProfilKurikulumSection onNavigate={handleNavigate} />

            {/* Fitur 2: Highlight 8 Dosen + CTA ke Halaman Lengkap /dosen */}
            <DosenSection onOpenDosenPage={() => openDosenPage()} />

            {/* Fitur 3: Direktori & Testimoni Alumni */}
            <AlumniSection />

            {/* Fitur 4: Prestasi & Kompetisi Mahasiswa */}
            <PrestasiSection />

            {/* Mitra Jurusan Administrasi Niaga (82 Perusahaan & Instansi) */}
            <MitraSection onOpenMitraPage={() => openMitraPage()} />

            {/* Fitur 5: Forum Interaksi Alumni & Mahasiswa (localStorage) */}
            <ForumSection />

            {/* Fitur 6: Buku Tamu Digital (localStorage) */}
            <BukuTamuSection />

            {/* Fitur 7: Polling Akademik Interaktif (localStorage) */}
            <PollingSection />

            {/* Fitur 8: Galeri Dokumentasi + Modal Lightbox */}
            <GaleriSection />

            {/* Dokumen & Pedoman Akademik (PDF) */}
            <DokumenSection />

            {/* Fitur 9: Berita Utama + Modal Artikel Lengkap */}
            <BeritaSection
              showBeritaModal={showBeritaModal}
              setShowBeritaModal={setShowBeritaModal}
            />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
