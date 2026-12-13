import React from 'react';
import { Building2, MapPin } from 'lucide-react';

export default function MitraCard({ mitra, index = 0 }) {
  const staggerMs = Math.min(index * 25, 220);
  const nomorUrut = String(mitra.no).padStart(2, '0');

  return (
    <article
      style={{ animationDelay: `${staggerMs}ms` }}
      className="animate-fade-slide-up group bg-white rounded-[16px] border border-[#E6DDF0] shadow-[0_6px_24px_-8px_rgba(75,46,131,0.10)] hover:shadow-[0_16px_36px_-10px_rgba(75,46,131,0.22)] hover:border-[#4B2E83]/45 hover:scale-[1.02] transition-all duration-[250ms] ease-out overflow-hidden flex flex-col justify-between h-full"
    >
      <div className="p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#4B2E83] to-[#211832] text-[#F4B400] flex items-center justify-center shrink-0 shadow-xs">
            <Building2 className="w-4.5 h-4.5" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-extrabold tracking-wider bg-[#F5F2FF] text-[#4B2E83] border border-[#E6DDF0] px-2.5 py-1 rounded-full tabular-nums">
            No. {nomorUrut}
          </span>
        </div>

        <h3 className="font-extrabold text-[15px] text-[#211832] leading-snug group-hover:text-[#4B2E83] transition-colors duration-[250ms] min-h-[2.6rem]">
          {mitra.nama}
        </h3>

        <div className="rounded-[12px] bg-[#F7F3FC] border border-[#E6DDF0] p-3 flex items-start gap-2 text-xs">
          <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          {mitra.alamat ? (
            <p className="text-[11px] text-[#302044] leading-relaxed">{mitra.alamat}</p>
          ) : (
            <p className="text-[11px] text-[#6D5B82] italic leading-relaxed">
              Alamat belum tercantum pada daftar mitra.
            </p>
          )}
        </div>
      </div>

      <div className="px-5 py-3 bg-[#F7F3FC]/70 border-t border-[#E6DDF0]/70 flex items-center justify-between text-[11px] text-[#6D5B82]">
        <span className="truncate">Mitra Jurusan Adm. Niaga</span>
        <span className="font-bold text-[#4B2E83] shrink-0">Polinema</span>
      </div>
    </article>
  );
}
