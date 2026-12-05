import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  rightSlot = null,
  lightBadge = false,
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={
        isCenter
          ? 'text-center max-w-2xl mx-auto space-y-2.5'
          : 'flex flex-col md:flex-row justify-between items-start md:items-end gap-5'
      }
    >
      <div className={isCenter ? 'space-y-2.5' : 'space-y-2 max-w-2xl'}>
        {eyebrow && (
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] px-3.5 py-1 rounded-full border ${
              lightBadge
                ? 'bg-[#F7F3FC] text-[#7543A0] border-[#E6DDF0]'
                : 'bg-white text-[#7543A0] border-[#E6DDF0] shadow-xs'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-[#211832] tracking-tight leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-[#6D5B82] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {!isCenter && rightSlot && <div className="w-full md:w-auto shrink-0">{rightSlot}</div>}
    </div>
  );
}
