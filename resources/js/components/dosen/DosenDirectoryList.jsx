import React from 'react';
import { GraduationCap, IdCard, Hash, CheckCircle2 } from 'lucide-react';
import { homebaseDosenMeta } from '../../data/prodiData';

export default function DosenDirectoryList({ dosenList = [], footerSlot = null }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E6DDF0] shadow-xs overflow-hidden">
      {/* Top Meta Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-[#F7F3FC] border-b border-[#E6DDF0] flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#211832]">
          {homebaseDosenMeta.prodi} • {homebaseDosenMeta.jurusan}
        </span>
        <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#FFC94A] text-[#211832] px-2.5 py-1 rounded-md">
          Kepdir No. {homebaseDosenMeta.nomor}
        </span>
      </div>

      {/* Desktop Column Headers */}
      <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3 bg-white border-b border-[#E6DDF0] text-[11px] font-bold uppercase tracking-wider text-[#6D5B82]">
        <div className="col-span-5">Nama Dosen &amp; Gelar</div>
        <div className="col-span-3">NIP / NIK</div>
        <div className="col-span-2">NIDN</div>
        <div className="col-span-2 text-right">Status SK</div>
      </div>

      {/* Directory List Rows (Tanpa Card & Tanpa Label "Dosen 1") */}
      <ul className="divide-y divide-[#E6DDF0]">
        {dosenList.map((dosen) => (
          <li
            key={dosen.id}
            className="px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center hover:bg-[#F7F3FC]/70 transition-colors duration-[200ms]"
          >
            {/* Nama & Unit */}
            <div className="md:col-span-5 flex items-center gap-3.5 min-w-0">
              <div
                className="w-10 h-10 rounded-xl bg-[#F7F3FC] text-[#7543A0] flex items-center justify-center shrink-0 border border-[#E6DDF0]"
                aria-hidden="true"
              >
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-[15px] text-[#211832] leading-snug">
                  {dosen.nama}
                </h3>
                <p className="text-xs text-[#6D5B82] mt-0.5 truncate">
                  {dosen.jurusan}
                </p>
              </div>
            </div>

            {/* NIP / NIK */}
            <div className="md:col-span-3 flex flex-wrap items-center gap-2 pl-13 md:pl-0">
              <span className="md:hidden inline-flex items-center gap-1 text-[11px] text-[#6D5B82]">
                <IdCard className="w-3.5 h-3.5 text-[#7543A0]" aria-hidden="true" />
                NIP/NIK:
              </span>
              <span className="font-mono text-xs font-semibold text-[#211832] tabular-nums bg-[#F7F3FC] md:bg-transparent px-2.5 py-1 md:p-0 rounded-lg border border-[#E6DDF0] md:border-0">
                {dosen.nipNik}
              </span>
            </div>

            {/* NIDN */}
            <div className="md:col-span-2 flex flex-wrap items-center gap-2 pl-13 md:pl-0">
              <span className="md:hidden inline-flex items-center gap-1 text-[11px] text-[#6D5B82]">
                <Hash className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                NIDN:
              </span>
              <span
                className={`font-mono text-xs font-semibold tabular-nums bg-[#F7F3FC] md:bg-transparent px-2.5 py-1 md:p-0 rounded-lg border border-[#E6DDF0] md:border-0 ${
                  dosen.nidn === '-' ? 'text-[#6D5B82]' : 'text-[#7543A0]'
                }`}
              >
                {dosen.nidn}
              </span>
            </div>

            {/* Status SK */}
            <div className="md:col-span-2 flex md:justify-end pl-13 md:pl-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                SK 578/2024
              </span>
            </div>
          </li>
        ))}
      </ul>

      {footerSlot && (
        <div className="px-5 sm:px-6 py-4 bg-[#F7F3FC]/60 border-t border-[#E6DDF0]">
          {footerSlot}
        </div>
      )}
    </div>
  );
}
