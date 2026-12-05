import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { pollOptions } from '../data/prodiData';

export default function PollingSection() {
  const [pollingData, setPollingData] = useState(() => {
    const saved = localStorage.getItem('prodi_polling_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === pollOptions.length) {
          return parsed;
        }
      } catch {
        return pollOptions;
      }
    }
    return pollOptions;
  });

  const [userVotedOption, setUserVotedOption] = useState(() => {
    return localStorage.getItem('prodi_user_voted_option') || null;
  });

  useEffect(() => {
    localStorage.setItem('prodi_polling_data', JSON.stringify(pollingData));
  }, [pollingData]);

  useEffect(() => {
    if (userVotedOption) {
      localStorage.setItem('prodi_user_voted_option', userVotedOption);
    } else {
      localStorage.removeItem('prodi_user_voted_option');
    }
  }, [userVotedOption]);

  const totalVotes = pollingData.reduce((sum, opt) => sum + opt.votes, 0);

  const handleVote = (optionId) => {
    if (userVotedOption) return;
    setPollingData(
      pollingData.map((opt) => (opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt))
    );
    setUserVotedOption(optionId);
  };

  const handleResetVote = () => {
    if (!userVotedOption) return;
    setPollingData(
      pollingData.map((opt) =>
        opt.id === userVotedOption ? { ...opt, votes: Math.max(0, opt.votes - 1) } : opt
      )
    );
    setUserVotedOption(null);
  };

  return (
    <section id="polling" className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
        <SectionHeader
          eyebrow="Aspirasi Mahasiswa"
          title="Polling Akademik Interaktif"
          subtitle="Jajak pendapat prioritas praktikum laboratorium, kegiatan Project Based Learning, sertifikasi kompetensi, dan kuliah tamu semester ini."
          align="center"
        />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6DDF0] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#E6DDF0] pb-4">
            <div>
              <h3 className="font-bold text-base text-[#211832]">
                Program Praktikum &amp; Penguatan Kompetensi Prioritas Semester Ini?
              </h3>
              <p className="text-xs text-[#6D5B82] mt-0.5">
                Total Suara Masuk: <strong className="text-[#7543A0]">{totalVotes} suara</strong>
              </p>
            </div>

            {userVotedOption && (
              <button
                type="button"
                onClick={handleResetVote}
                className="inline-flex items-center gap-1.5 text-xs text-rose-700 hover:text-rose-800 font-semibold bg-rose-50 px-3.5 py-2 rounded-xl border border-rose-200 transition-colors w-fit focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Pilihan
              </button>
            )}
          </div>

          <div className="space-y-3.5" role="radiogroup" aria-label="Pilihan polling akademik">
            {pollingData.map((opt) => {
              const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
              const isSelected = userVotedOption === opt.id;

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={Boolean(userVotedOption)}
                  onClick={() => handleVote(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all focus:outline-none focus:ring-2 focus:ring-[#7543A0]/30 ${
                    userVotedOption
                      ? isSelected
                        ? 'border-[#7543A0] bg-purple-50/60'
                        : 'border-[#E6DDF0] bg-white opacity-90'
                      : 'border-[#E6DDF0] hover:border-[#7543A0] hover:bg-[#F7F3FC] cursor-pointer'
                  }`}
                >
                  <div className="flex justify-between items-center gap-3 mb-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2.5 font-bold text-[#211832]">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-[#7543A0] bg-[#7543A0]' : 'border-[#6D5B82]'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </span>
                      <span>{opt.label}</span>
                      {isSelected && (
                        <span className="text-[10px] bg-[#FFC94A] text-[#211832] font-black px-2 py-0.5 rounded uppercase">
                          Pilihan Anda
                        </span>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-extrabold text-sm text-[#7543A0]">{percentage}%</span>
                      <span className="text-[11px] text-[#6D5B82] ml-1.5 font-medium">
                        ({opt.votes} suara)
                      </span>
                    </div>
                  </div>

                  <div className="w-full bg-[#E6DDF0] h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#FFC94A] to-[#D97706]'
                          : 'bg-gradient-to-r from-[#7543A0] to-[#43295F]'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {!userVotedOption ? (
            <div className="text-center p-3 bg-amber-50 rounded-xl border border-[#FFC94A]/40 text-xs text-[#302044]">
              Pilih salah satu opsi di atas untuk memberikan suara Anda secara langsung.
            </div>
          ) : (
            <div className="text-center p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 font-semibold">
              Suara Anda telah tercatat di browser (localStorage). Gunakan tombol Reset Pilihan untuk mengubah suara.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
