import React, { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function NavbarDropdown({
  id,
  label,
  items,
  activeSection,
  isOpen,
  onHoverOpen,
  onScheduleClose,
  onToggleClick,
  onClose,
  onSelect,
  buttonRef,
  align = 'left',
}) {
  const wrapperRef = useRef(null);
  const isChildActive = items.some(
    (item) => item.id === activeSection || (item.matchIds && item.matchIds.includes(activeSection))
  );

  const handleBlur = (e) => {
    // Only close if keyboard focus actually left the entire dropdown wrapper
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) {
      onClose();
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={onHoverOpen}
      onMouseLeave={onScheduleClose}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={onToggleClick}
        className={`cursor-pointer px-3 py-2 text-[13px] font-semibold transition-all duration-[250ms] flex items-center gap-1 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400] ${
          isChildActive
            ? 'bg-[#4B2E83] text-white rounded-full shadow-sm shadow-[#4B2E83]/25'
            : isOpen
              ? 'bg-[#4B2E83]/10 text-[#4B2E83] rounded-[10px]'
              : 'text-[#211832] hover:bg-[#4B2E83]/10 hover:text-[#4B2E83] rounded-[10px]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-[250ms] ease-out ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Minimalis: bg-white, rounded-16px, soft shadow, mt-10px, fade + translateY(10px -> 0) */}
      <div
        id={id}
        role="region"
        aria-label={`Submenu ${label}`}
        className={`absolute ${
          align === 'right' ? 'right-0' : 'left-0'
        } top-full mt-[10px] w-72 bg-white rounded-[16px] shadow-[0_18px_45px_-12px_rgba(75,46,131,0.22)] border border-[#E6DDF0] p-2.5 z-50 transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:-top-3 before:inset-x-0 before:h-3 ${
          isOpen
            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
            : 'opacity-0 translate-y-[10px] invisible pointer-events-none'
        }`}
      >
        <div className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isItemActive =
              activeSection === item.id || (item.matchIds && item.matchIds.includes(activeSection));
            return (
              <a
                key={item.id}
                href={item.href || `#${item.id}`}
                tabIndex={isOpen ? 0 : -1}
                onClick={(e) => onSelect(e, item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors duration-[250ms] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83] ${
                  isItemActive
                    ? 'bg-[#F5F2FF] text-[#4B2E83]'
                    : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 transition-colors duration-[250ms] ${
                    isItemActive
                      ? 'bg-[#4B2E83] text-white'
                      : 'bg-[#F5F2FF] text-[#4B2E83] group-hover:bg-[#4B2E83] group-hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold leading-snug">{item.label}</div>
                  {item.desc && (
                    <div className="text-[11px] text-[#6D5B82] leading-snug truncate">{item.desc}</div>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
