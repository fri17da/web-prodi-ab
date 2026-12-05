import React, { useState, useEffect } from 'react';
import { BookMarked, Send } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const DEFAULT_GUESTBOOK = [
  {
    id: 'gb-1',
    nama: 'Civitas Jurusan Administrasi Niaga',
    status: 'Dosen Administrasi Niaga',
    instansi: 'Politeknik Negeri Malang',
    pesan:
      'Selamat atas capaian Akreditasi Baik Sekali LAMEMBA (2025–2030) dan penerapan Kurikulum OBE & OBA Tahun 2026.',
    tanggal: '22 November 2024',
  },
  {
    id: 'gb-2',
    nama: 'Rian Firmansyah, A.Md.A.B.',
    status: 'Alumni D-III AB',
    instansi: 'Angkatan 2019 – Sektor Industri Nasional',
    pesan:
      'Bangga menjadi alumni D-III Administrasi Bisnis Polinema! Pengalaman praktikum dan semangat ADIBS BerAKSI sangat berdampak bagi karir saya.',
    tanggal: '20 November 2024',
  },
  {
    id: 'gb-3',
    nama: 'Maya Indah Sari',
    status: 'Mitra Industri',
    instansi: 'Divisi HR & Administrasi Mitra DUDI Malang',
    pesan:
      'Mahasiswa magang dari D-III AB Polinema memiliki etos kerja disiplin, terampil dalam tata kelola perkantoran digital, dan cepat beradaptasi.',
    tanggal: '18 November 2024',
  },
];

export default function BukuTamuSection() {
  const [guestbook, setGuestbook] = useState(() => {
    const saved = localStorage.getItem('prodi_guestbook_logs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_GUESTBOOK;
      }
    }
    return DEFAULT_GUESTBOOK;
  });

  const [guestForm, setGuestForm] = useState({
    nama: '',
    status: 'Mahasiswa Polinema',
    instansi: '',
    pesan: '',
  });

  useEffect(() => {
    localStorage.setItem('prodi_guestbook_logs', JSON.stringify(guestbook));
  }, [guestbook]);

  const handleGuestbookSubmit = (e) => {
    e.preventDefault();
    if (!guestForm.nama.trim() || !guestForm.pesan.trim()) return;

    const newEntry = {
      id: 'gb-' + Date.now(),
      nama: guestForm.nama.trim(),
      status: guestForm.status,
      instansi: guestForm.instansi.trim() || '-',
      pesan: guestForm.pesan.trim(),
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    setGuestbook([newEntry, ...guestbook]);
    setGuestForm({
      nama: '',
      status: 'Mahasiswa Polinema',
      instansi: '',
      pesan: '',
    });
  };

  return (
    <section id="buku-tamu" className="py-16 bg-white border-y border-[#E6DDF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <SectionHeader
          eyebrow="Aspirasi & Kunjungan"
          title="Buku Tamu Digital"
          subtitle="Rekam jejak kunjungan, apresiasi, dan masukan dari mahasiswa, alumni, dosen, mitra industri, maupun masyarakat umum."
          align="center"
          lightBadge
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Input Pengunjung */}
          <div className="lg:col-span-5 bg-[#F7F3FC] p-6 rounded-3xl border border-[#E6DDF0] space-y-4">
            <h3 className="font-extrabold text-base text-[#211832] flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[#7543A0]" /> Form Pengunjung Resmi
            </h3>

            <form onSubmit={handleGuestbookSubmit} className="space-y-3.5 text-xs">
              <div>
                <label htmlFor="gb-nama" className="block font-bold text-[#302044] mb-1">
                  Nama Lengkap *
                </label>
                <input
                  id="gb-nama"
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap dan gelar"
                  value={guestForm.nama}
                  onChange={(e) => setGuestForm({ ...guestForm, nama: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <div>
                <label htmlFor="gb-status" className="block font-bold text-[#302044] mb-1">
                  Status Pengunjung
                </label>
                <select
                  id="gb-status"
                  value={guestForm.status}
                  onChange={(e) => setGuestForm({ ...guestForm, status: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0]"
                >
                  <option value="Mahasiswa Polinema">Mahasiswa Polinema</option>
                  <option value="Alumni D-III AB">Alumni D-III AB</option>
                  <option value="Dosen Administrasi Niaga">Dosen Administrasi Niaga</option>
                  <option value="Mitra Industri">Mitra Industri</option>
                  <option value="Umum">Umum</option>
                </select>
              </div>

              <div>
                <label htmlFor="gb-instansi" className="block font-bold text-[#302044] mb-1">
                  Instansi / Angkatan
                </label>
                <input
                  id="gb-instansi"
                  type="text"
                  placeholder="Contoh: PT Bank Mandiri / Angkatan 2022"
                  value={guestForm.instansi}
                  onChange={(e) => setGuestForm({ ...guestForm, instansi: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <div>
                <label htmlFor="gb-pesan" className="block font-bold text-[#302044] mb-1">
                  Pesan &amp; Kesan *
                </label>
                <textarea
                  id="gb-pesan"
                  required
                  rows={4}
                  placeholder="Tuliskan pengalaman, kesan, atau masukan untuk Program Studi..."
                  value={guestForm.pesan}
                  onChange={(e) => setGuestForm({ ...guestForm, pesan: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] bg-white focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#7543A0] hover:bg-[#43295F] text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
              >
                <Send className="w-3.5 h-3.5" /> Simpan ke Buku Tamu
              </button>
            </form>
          </div>

          {/* Log Kunjungan Terbaru */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-extrabold text-sm text-[#211832]">
                Log Kunjungan Terbaru ({guestbook.length})
              </h4>
              <span className="text-[11px] text-[#6D5B82]">Tersimpan di localStorage</span>
            </div>

            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {guestbook.map((entry) => (
                <article
                  key={entry.id}
                  className="bg-[#F7F3FC] rounded-2xl p-4 border border-[#E6DDF0] hover:border-[#7543A0] transition-colors space-y-2"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="font-bold text-sm text-[#211832]">{entry.nama}</div>
                      <div className="text-[11px] text-[#6D5B82]">
                        {entry.status} • {entry.instansi}
                      </div>
                    </div>
                    <span className="text-[10px] text-[#6D5B82] bg-white px-2.5 py-0.5 rounded-md border border-[#E6DDF0] shrink-0">
                      {entry.tanggal}
                    </span>
                  </div>
                  <p className="text-xs text-[#302044] leading-relaxed italic bg-white/80 p-3 rounded-xl border border-[#E6DDF0]/70">
                    &ldquo;{entry.pesan}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
