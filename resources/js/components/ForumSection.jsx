import React, { useState, useEffect, useMemo } from 'react';
import { MessageSquare, ThumbsUp, CornerDownRight, Send, Filter } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const DEFAULT_POSTS = [
  {
    id: 'post-1',
    nama: 'Dimas Prasetya, A.Md.A.B.',
    status: 'Alumni D-III AB',
    kategori: 'Info PKL & Loker',
    judul: 'Informasi Magang Industri & Administrasi Perbankan bagi Mahasiswa D-III AB',
    isi: 'Halo rekan-rekan mahasiswa D-III Administrasi Bisnis Polinema! Pengalaman praktik laboratorium kearsipan, korespondensi, dan handling customer di kampus sangat membantu saat menjalani magang di sektor jasa perbankan. Jangan lupa siapkan sertifikat kompetensi SKPI/BNSP sejak dini.',
    tanggal: '20 November 2024',
    likes: 14,
    userLiked: false,
    replies: [
      {
        id: 'rep-1',
        nama: 'Siti Rahmawati',
        status: 'Mahasiswa Angkatan 2023',
        isi: 'Terima kasih informasinya Mas Dimas! Sangat memotivasi kami yang sedang mempersiapkan magang semester ini.',
        tanggal: '21 November 2024',
      },
    ],
  },
  {
    id: 'post-2',
    nama: 'Anisa Maharani',
    status: 'Mahasiswa Angkatan 2022',
    kategori: 'Diskusi Tugas Akhir',
    judul: 'Sharing Pengalaman Persiapan PBL Business Exhibition & AdBis On Show',
    isi: 'Halo teman-teman, yuk berbagi tips perencanaan event dan pengelolaan booth bisnis untuk kegiatan Project Based Learning (PBL) semester ini agar nilai kerja sama tim dan komunikasinya maksimal.',
    tanggal: '17 November 2024',
    likes: 9,
    userLiked: false,
    replies: [],
  },
];

export default function ForumSection() {
  const [forumPosts, setForumPosts] = useState(() => {
    const saved = localStorage.getItem('prodi_forum_posts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_POSTS;
      }
    }
    return DEFAULT_POSTS;
  });

  const [filterKategori, setFilterKategori] = useState('Semua');
  const [newPostForm, setNewPostForm] = useState({
    nama: '',
    status: 'Mahasiswa Angkatan 2024',
    kategori: 'Sharing Karir',
    judul: '',
    isi: '',
  });

  const [replyInput, setReplyInput] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  useEffect(() => {
    localStorage.setItem('prodi_forum_posts', JSON.stringify(forumPosts));
  }, [forumPosts]);

  const kategoriOptions = ['Semua', 'Sharing Karir', 'Info PKL & Loker', 'Diskusi Tugas Akhir', 'Pengumuman Prodi'];

  const filteredPosts = useMemo(() => {
    if (filterKategori === 'Semua') return forumPosts;
    return forumPosts.filter((p) => p.kategori === filterKategori);
  }, [forumPosts, filterKategori]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostForm.nama.trim() || !newPostForm.judul.trim() || !newPostForm.isi.trim()) return;

    const newPost = {
      id: 'post-' + Date.now(),
      nama: newPostForm.nama.trim(),
      status: newPostForm.status,
      kategori: newPostForm.kategori,
      judul: newPostForm.judul.trim(),
      isi: newPostForm.isi.trim(),
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      likes: 0,
      userLiked: false,
      replies: [],
    };

    setForumPosts([newPost, ...forumPosts]);
    setNewPostForm({
      nama: '',
      status: 'Mahasiswa Angkatan 2024',
      kategori: 'Sharing Karir',
      judul: '',
      isi: '',
    });
  };

  const handleLikePost = (postId) => {
    setForumPosts(
      forumPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = post.userLiked;
          return {
            ...post,
            likes: isLiked ? post.likes - 1 : post.likes + 1,
            userLiked: !isLiked,
          };
        }
        return post;
      })
    );
  };

  const handleAddReply = (postId, e) => {
    e.preventDefault();
    const currentInput = replyInput[postId] || {};
    if (!currentInput.nama?.trim() || !currentInput.isi?.trim()) return;

    const replyObj = {
      id: 'rep-' + Date.now(),
      nama: currentInput.nama.trim(),
      status: currentInput.status?.trim() || 'Mahasiswa',
      isi: currentInput.isi.trim(),
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    setForumPosts(
      forumPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            replies: [...post.replies, replyObj],
          };
        }
        return post;
      })
    );

    setReplyInput({
      ...replyInput,
      [postId]: { nama: '', status: '', isi: '' },
    });
    setActiveReplyBox(null);
  };

  return (
    <section id="forum" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <SectionHeader
          eyebrow="Ruang Diskusi & Sinergi"
          title="Forum Interaksi Alumni & Mahasiswa"
          subtitle="Tersimpan di browser via localStorage. Bagikan info PKL & lowongan kerja, diskusi tugas akhir, sharing karir, maupun pengumuman prodi."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Buat Topik Baru */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-[#E6DDF0] shadow-sm lg:sticky lg:top-28">
            <h3 className="font-extrabold text-base text-[#211832] mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#7543A0]" /> Buat Topik Diskusi
            </h3>
            <p className="text-xs text-[#6D5B82] mb-4">
              Mulai percakapan dengan mahasiswa, dosen, dan alumni D-III AB.
            </p>

            <form onSubmit={handleCreatePost} className="space-y-3.5 text-xs">
              <div>
                <label htmlFor="forum-nama" className="block font-bold text-[#302044] mb-1">
                  Nama Lengkap *
                </label>
                <input
                  id="forum-nama"
                  type="text"
                  required
                  placeholder="Contoh: Rian Pratama"
                  value={newPostForm.nama}
                  onChange={(e) => setNewPostForm({ ...newPostForm, nama: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <div>
                <label htmlFor="forum-status" className="block font-bold text-[#302044] mb-1">
                  Status / Angkatan
                </label>
                <select
                  id="forum-status"
                  value={newPostForm.status}
                  onChange={(e) => setNewPostForm({ ...newPostForm, status: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] bg-white"
                >
                  <option value="Mahasiswa Angkatan 2025">Mahasiswa Angkatan 2025</option>
                  <option value="Mahasiswa Angkatan 2024">Mahasiswa Angkatan 2024</option>
                  <option value="Mahasiswa Angkatan 2023">Mahasiswa Angkatan 2023</option>
                  <option value="Mahasiswa Angkatan 2022">Mahasiswa Angkatan 2022</option>
                  <option value="Alumni D-III AB">Alumni D-III AB</option>
                  <option value="Dosen / Pengajar">Dosen / Pengajar</option>
                </select>
              </div>

              <div>
                <label htmlFor="forum-kategori" className="block font-bold text-[#302044] mb-1">
                  Kategori Topik
                </label>
                <select
                  id="forum-kategori"
                  value={newPostForm.kategori}
                  onChange={(e) => setNewPostForm({ ...newPostForm, kategori: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] bg-white"
                >
                  <option value="Sharing Karir">Sharing Karir</option>
                  <option value="Info PKL & Loker">Info PKL &amp; Loker</option>
                  <option value="Diskusi Tugas Akhir">Diskusi Tugas Akhir</option>
                  <option value="Pengumuman Prodi">Pengumuman Prodi</option>
                </select>
              </div>

              <div>
                <label htmlFor="forum-judul" className="block font-bold text-[#302044] mb-1">
                  Judul Topik *
                </label>
                <input
                  id="forum-judul"
                  type="text"
                  required
                  placeholder="Judul ringkas dan jelas"
                  value={newPostForm.judul}
                  onChange={(e) => setNewPostForm({ ...newPostForm, judul: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <div>
                <label htmlFor="forum-isi" className="block font-bold text-[#302044] mb-1">
                  Isi Topik Diskusi *
                </label>
                <textarea
                  id="forum-isi"
                  required
                  rows={4}
                  placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                  value={newPostForm.isi}
                  onChange={(e) => setNewPostForm({ ...newPostForm, isi: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DDF0] focus:outline-none focus:border-[#7543A0] focus:ring-2 focus:ring-[#7543A0]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#7543A0] hover:bg-[#43295F] text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
              >
                <Send className="w-3.5 h-3.5" /> Terbitkan Topik
              </button>
            </form>
          </div>

          {/* Daftar Utas Diskusi */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#6D5B82] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Kategori:
              </span>
              {kategoriOptions.map((kat) => (
                <button
                  key={kat}
                  type="button"
                  onClick={() => setFilterKategori(kat)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                    filterKategori === kat
                      ? 'bg-[#7543A0] text-white shadow-sm'
                      : 'bg-white text-[#302044] hover:bg-[#E6DDF0] border border-[#E6DDF0]'
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>

            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl p-6 border border-[#E6DDF0] shadow-sm hover:border-[#7543A0]/60 transition-all space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DDF0] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7543A0] to-[#43295F] text-white flex items-center justify-center font-bold text-xs">
                      {post.nama[0]}
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-[#211832]">{post.nama}</div>
                      <div className="text-[11px] text-[#6D5B82]">
                        {post.status} • {post.tanggal}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#F7F3FC] text-[#7543A0] border border-[#E6DDF0]">
                    {post.kategori}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-base text-[#211832] mb-1.5">{post.judul}</h4>
                  <p className="text-xs sm:text-sm text-[#302044] leading-relaxed whitespace-pre-line">
                    {post.isi}
                  </p>
                </div>

                {/* Tombol Interaksi: Like & Balas */}
                <div className="flex items-center gap-3 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => handleLikePost(post.id)}
                    aria-pressed={post.userLiked}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold transition-all ${
                      post.userLiked
                        ? 'bg-[#FFC94A] text-[#211832] shadow-sm'
                        : 'bg-[#F7F3FC] text-[#6D5B82] hover:bg-[#E6DDF0]'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{post.likes} Apresiasi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveReplyBox(activeReplyBox === post.id ? null : post.id)}
                    aria-expanded={activeReplyBox === post.id}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold bg-[#F7F3FC] text-[#7543A0] hover:bg-[#E6DDF0] transition-colors"
                  >
                    <CornerDownRight className="w-3.5 h-3.5" />
                    <span>Balas ({post.replies.length})</span>
                  </button>
                </div>

                {/* Form Balas Komentar Real-time */}
                {activeReplyBox === post.id && (
                  <form
                    onSubmit={(e) => handleAddReply(post.id, e)}
                    className="bg-[#F7F3FC] p-4 rounded-2xl border border-[#E6DDF0] space-y-2.5 text-xs"
                  >
                    <div className="font-bold text-[#302044]">Kirim Balasan Komentar</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        aria-label="Nama Anda"
                        placeholder="Nama Anda"
                        value={replyInput[post.id]?.nama || ''}
                        onChange={(e) =>
                          setReplyInput({
                            ...replyInput,
                            [post.id]: { ...(replyInput[post.id] || {}), nama: e.target.value },
                          })
                        }
                        className="px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                      />
                      <input
                        type="text"
                        aria-label="Status atau angkatan"
                        placeholder="Status / Angkatan (misal: Mahasiswa 2024)"
                        value={replyInput[post.id]?.status || ''}
                        onChange={(e) =>
                          setReplyInput({
                            ...replyInput,
                            [post.id]: { ...(replyInput[post.id] || {}), status: e.target.value },
                          })
                        }
                        className="px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      aria-label="Isi balasan komentar"
                      placeholder="Tulis tanggapan atau saran Anda..."
                      value={replyInput[post.id]?.isi || ''}
                      onChange={(e) =>
                        setReplyInput({
                          ...replyInput,
                          [post.id]: { ...(replyInput[post.id] || {}), isi: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#E6DDF0] bg-white text-xs"
                    />
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveReplyBox(null)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#6D5B82] hover:bg-[#E6DDF0]"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="bg-[#7543A0] text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-[#43295F]"
                      >
                        Kirim Balasan
                      </button>
                    </div>
                  </form>
                )}

                {/* Daftar Balasan Komentar */}
                {post.replies.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#E6DDF0]/60">
                    <div className="text-[11px] font-bold text-[#6D5B82] uppercase tracking-wider">
                      Tanggapan ({post.replies.length}):
                    </div>
                    {post.replies.map((rep) => (
                      <div key={rep.id} className="bg-[#F7F3FC] p-3.5 rounded-xl border border-[#E6DDF0] text-xs">
                        <div className="flex justify-between items-center text-[11px] mb-1">
                          <span className="font-bold text-[#211832]">
                            {rep.nama} <span className="font-normal text-[#6D5B82]">({rep.status})</span>
                          </span>
                          <span className="text-[#6D5B82]">{rep.tanggal}</span>
                        </div>
                        <p className="text-[#302044] leading-relaxed">{rep.isi}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}

            {filteredPosts.length === 0 && (
              <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-[#E6DDF0]">
                <p className="text-sm text-[#6D5B82]">Belum ada topik pada kategori ini.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
