import React from 'react';
import { GraduationCap, Award, MapPin, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';
import { prodiInfo } from '../data/prodiData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#211832] text-white pt-16 pb-12 border-t-4 border-[#FFC94A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-purple-900/40">
          
          {/* Kolom 1: Identitas & Akreditasi */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7543A0] to-[#43295F] flex items-center justify-center text-white border border-[#FFC94A]/30">
                <GraduationCap className="w-7 h-7 text-[#FFC94A]" />
              </div>
              <div>
                <h4 className="font-extrabold text-base leading-snug">D-III Administrasi Bisnis</h4>
                <p className="text-xs text-purple-200/80">Politeknik Negeri Malang</p>
              </div>
            </div>

            <p className="text-xs text-purple-200/70 leading-relaxed">
              Program studi vokasi unggulan menghasilkan Ahli Madya Administrasi Bisnis (A.Md.A.B.) yang siap kerja, beretika, dan berdaya saing global melalui kurikulum 60% praktik industri.
            </p>

            <div className="inline-flex items-center gap-2 bg-[#302044] border border-[#FFC94A]/30 px-3 py-1.5 rounded-xl text-xs">
              <ShieldCheck className="w-4 h-4 text-[#FFC94A]" />
              <span className="font-semibold text-white">Akreditasi:</span>
              <span className="text-[#FFC94A] font-bold">Baik Sekali (LAMEMBA)</span>
            </div>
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
                <button onClick={() => onNavigate('dosen')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Direktori Dosen Pengampu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('alumni')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Direktori Alumni A.Md.A.B.
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('prestasi')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Rekam Jejak Prestasi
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

          {/* Kolom 3: Layanan & Informasi */}
          <div>
            <h5 className="font-bold text-sm tracking-wider uppercase text-[#FFC94A] mb-4">
              Layanan Vokasi
            </h5>
            <ul className="space-y-2 text-xs text-purple-200/80">
              <li>
                <button onClick={() => onNavigate('polling')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Polling Praktikum & Kuliah Tamu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('galeri')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Galeri Laboratorium & Acara
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('berita')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  • Berita Utama & Dokumentasi
                </button>
              </li>
              <li className="pt-2 text-purple-300 font-semibold">
                Sertifikasi Profesi:
              </li>
              <li className="text-[11px] text-purple-200/60 pl-2">
                • LSP Polinema – Lisensi BNSP
              </li>
              <li className="text-[11px] text-purple-200/60 pl-2">
                • PKL Industri 6 Bulan Penuh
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

            <div className="flex items-center gap-2.5 text-xs text-purple-200/80">
              <Mail className="w-4 h-4 text-[#FFC94A] shrink-0" />
              <span>adm.bisnis@polinema.ac.id</span>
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
            <span>Didesain dengan Palet Purple–Plum–Gold</span>
            <span>•</span>
            <span className="text-[#FFC94A]">Vokasi Kuat, Menguatkan Indonesia</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
