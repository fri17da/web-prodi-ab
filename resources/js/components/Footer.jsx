import React from 'react';
import { MapPin, Mail, Phone, ExternalLink, ShieldCheck, MessageCircle } from 'lucide-react';
import { prodiInfo } from '../data/prodiData';

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#211832] text-white pt-16 pb-12 border-t-4 border-[#FFC94A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-purple-900/40">

          {/* Kolom 1: Identitas & Akreditasi */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center border border-[#FFC94A]/50 shadow-sm shrink-0 overflow-hidden">
                <img
                  src="/images/logo-ab.png"
                  alt="Logo Program Studi D-III Administrasi Bisnis"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-extrabold text-base leading-snug">{prodiInfo.nama}</h4>
                <p className="text-xs text-purple-200/80">{prodiInfo.kampus}</p>
              </div>
            </div>

            <p className="text-xs text-purple-200/70 leading-relaxed">
              {prodiInfo.penutup}
            </p>

            <div className="inline-flex items-center gap-2 bg-[#302044] border border-[#FFC94A]/30 px-3 py-1.5 rounded-xl text-xs">
              <ShieldCheck className="w-4 h-4 text-[#FFC94A] shrink-0" />
              <span className="font-semibold text-white">Akreditasi:</span>
              <span className="text-[#FFC94A] font-bold">Baik Sekali ({prodiInfo.lembagaAkreditasi})</span>
            </div>
            <p className="text-[11px] text-purple-200/60">
              SK {prodiInfo.skAkreditasi} • Berlaku {prodiInfo.masaBerlakuAkreditasi}
            </p>
          </div>

          {/* Kolom 2: Navigasi Modul Cepat */}
          <div>
            <h5 className="font-bold text-sm tracking-wider uppercase text-[#FFC94A] mb-4">
              Navigasi Halaman
            </h5>
            <ul className="space-y-2 text-xs text-purple-200/80">
              <li>
                <button onClick={() => onNavigate('beranda')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Beranda & Profil Prodi
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dosen-page')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Daftar Dosen Pengampu (30)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('alumni')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Direktori Alumni A.Md.A.B.
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('prestasi')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Prestasi & Kompetisi Mahasiswa
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('mitra-page')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Mitra Jurusan (82 Instansi)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('forum')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Forum Mahasiswa & Alumni
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('buku-tamu')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Buku Tamu Digital
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan & Program Akademik */}
          <div>
            <h5 className="font-bold text-sm tracking-wider uppercase text-[#FFC94A] mb-4">
              Akademik & Layanan
            </h5>
            <ul className="space-y-2 text-xs text-purple-200/80">
              <li>
                <button onClick={() => onNavigate('polling')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Polling Akademik Interaktif
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('galeri')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Galeri PBL, Lab & Kompetisi
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dokumen')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Dokumen & Pedoman (PDF)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('berita')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Berita Utama & Capaian
                </button>
              </li>
              <li className="pt-2 text-purple-300 font-semibold">
                Standar Vokasi & Karakter:
              </li>
              <li className="text-[11px] text-purple-200/60 pl-2">
                • Kurikulum OBE & OBA 2026 (KKNI Level 5)
              </li>
              <li className="text-[11px] text-purple-200/60 pl-2">
                • Sertifikasi SKPI (BNSP & Internasional)
              </li>
              <li className="text-[11px] text-purple-200/60 pl-2">
                • Budaya Program Studi: ADBIS BerAKSI
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak Kampus */}
          <div className="space-y-3">
            <h5 className="font-bold text-sm tracking-wider uppercase text-[#FFC94A] mb-4">
              Sekretariat Jurusan
            </h5>

            <div className="flex items-start gap-2.5 text-xs text-purple-200/80">
              <MapPin className="w-4 h-4 text-[#FFC94A] shrink-0 mt-0.5" />
              <span>
                Gedung Administrasi Niaga, Jl. Soekarno Hatta No. 9, Jatimulyo, Lowokwaru, Kota Malang, Jawa Timur 65141
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-purple-200/80">
              <Phone className="w-4 h-4 text-[#FFC94A] shrink-0" />
              <span>(0341) 404424 / 404425</span>
            </div>

            <a
              href="https://wa.me/6285117479099"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-xs text-purple-200/80 hover:text-[#FFC94A] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FFC94A] shrink-0 mt-0.5" />
              <span>
                <span className="block text-[10px] text-purple-200/60">WhatsApp Call Center (SPMB/Umum)</span>
                0851-1747-9099
              </span>
            </a>

            <a
              href="mailto:administrasiniaga@polinema.ac.id"
              className="flex items-start gap-2.5 text-xs text-purple-200/80 hover:text-[#FFC94A] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#FFC94A] shrink-0 mt-0.5" />
              <span className="break-all">
                <span className="block text-[10px] text-purple-200/60">Email Jurusan Administrasi Niaga</span>
                administrasiniaga@polinema.ac.id
              </span>
            </a>

            <a
              href="mailto:humas@polinema.ac.id"
              className="flex items-start gap-2.5 text-xs text-purple-200/80 hover:text-[#FFC94A] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#FFC94A] shrink-0 mt-0.5" />
              <span className="break-all">
                <span className="block text-[10px] text-purple-200/60">Email Humas Polinema</span>
                humas@polinema.ac.id
              </span>
            </a>

            <div className="pt-2 space-y-2 border-t border-purple-900/50">
              <a
                href="https://www.instagram.com/d3adbis_polinema/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-purple-200/80 hover:text-[#FFC94A] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#FFC94A] shrink-0" />
                <span>
                  <span className="text-purple-200/60">IG Prodi:</span> @d3adbis_polinema
                </span>
              </a>
              <a
                href="https://www.instagram.com/anpolinema/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-purple-200/80 hover:text-[#FFC94A] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#FFC94A] shrink-0" />
                <span>
                  <span className="text-purple-200/60">IG Jurusan:</span> @anpolinema
                </span>
              </a>
            </div>

            <a
              href="https://www.polinema.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#FFC94A] hover:underline pt-1"
            >
              Portal Resmi Polinema <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-purple-200/60 gap-4">
          <p>© {new Date().getFullYear()} Program Studi D-III Administrasi Bisnis – Jurusan Administrasi Niaga, Politeknik Negeri Malang.</p>
          <p className="flex items-center gap-2">
            <span>ADIBS BerAKSI</span>
            <span>•</span>
            <span className="text-[#FFC94A]">Vokasi Unggul dalam Persaingan Global</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
