import React from 'react';
import { IdCard, Hash, Building2 } from 'lucide-react';

function getInitials(fullName) {
  const cleaned = fullName
    .replace(/\b(Dr\.|Dra\.|Drs\.)\s*/gi, '')
    .split(',')[0]
    .trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function DosenCard({ dosen, variant = 'compact', index = 0 }) {
  const staggerMs = Math.min(index * 30, 240);
  const nomorUrut = String(dosen.no).padStart(2, '0');

  return (
    <article
      style={{ animationDelay: `${staggerMs}ms` }}
      className="animate-fade-slide-up group bg-white rounded-[16px] border border-[#E6DDF0] shadow-[0_6px_24px_-8px_rgba(75,46,131,0.10)] hover:shadow-[0_16px_36px_-10px_rgba(75,46,131,0.22)] hover:border-[#4B2E83]/45 hover:scale-[1.02] transition-all duration-[250ms] ease-out overflow-hidden flex flex-col justify-between h-full"
    >
      <div>
        {/* Portrait / Avatar Frame */}
        <div className="relative h-40 bg-gradient-to-br from-[#4B2E83] via-[#43295F] to-[#211832] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#F4B400,transparent_60%)] pointer-events-none"
            aria-hidden="true"
          />

          {dosen.foto ? (
            <img
              src={dosen.foto}
              alt={`Foto ${dosen.nama}`}
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-[250ms]"
            />
          ) : (
            <div className="relative flex flex-col items-center gap-2">
              <div className="w-18 h-18 rounded-full bg-white/15 backdrop-blur-md border-2 border-[#F4B400]/75 flex items-center justify-center text-white font-extrabold text-xl tracking-wide shadow-lg">
                {getInitials(dosen.nama)}
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-purple-100/85">
                Homebase D3 AB
              </span>
            </div>
          )}

          {/* Nomor Urut SK Badge */}
          <span className="absolute top-3 right-3 text-[10px] font-extrabold tracking-wider bg-[#211832]/85 backdrop-blur-sm text-[#F4B400] border border-[#F4B400]/35 px-2.5 py-1 rounded-full tabular-nums">
            No. {nomorUrut}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-3.5">
          <h3 className="font-extrabold text-[15px] text-[#211832] leading-snug group-hover:text-[#4B2E83] transition-colors duration-[250ms] min-h-[2.6rem]">
            {dosen.nama}
          </h3>

          <div className="rounded-[12px] bg-[#F7F3FC] border border-[#E6DDF0] p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6D5B82] shrink-0">
                <IdCard className="w-3.5 h-3.5 text-[#4B2E83]" aria-hidden="true" />
                NIP/NIK
              </span>
              <span className="font-mono text-[11px] font-bold text-[#211832] tabular-nums tracking-tight text-right break-all">
                {dosen.nipNik}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#E6DDF0]/80">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6D5B82] shrink-0">
                <Hash className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
                NIDN
              </span>
              <span
                className={`font-mono text-[11px] font-bold tabular-nums text-right ${
                  dosen.nidn === '-' ? 'text-[#6D5B82]' : 'text-[#4B2E83]'
                }`}
              >
                {dosen.nidn}
              </span>
            </div>
          </div>

          {variant === 'full' && (
            <p className="text-[11px] text-[#302044] font-medium flex items-start gap-1.5 pt-0.5">
              <Building2 className="w-3.5 h-3.5 text-[#6A4FB3] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{dosen.homebase}</span>
            </p>
          )}
        </div>
      </div>

      <div className="px-5 py-3 bg-[#F7F3FC]/70 border-t border-[#E6DDF0]/70 flex items-center justify-between text-[11px] text-[#6D5B82]">
        <span className="truncate">{dosen.jurusan}</span>
        <span className="font-bold text-[#4B2E83] shrink-0">SK 578/2024</span>
      </div>
    </article>
  );
}
