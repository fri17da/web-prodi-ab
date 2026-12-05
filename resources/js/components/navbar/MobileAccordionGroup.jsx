import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function MobileAccordionGroup({
  id,
  label,
  icon: GroupIcon,
  items,
  isExpanded,
  activeSection,
  onToggle,
  onSelect,
}) {
  const isChildActive = items.some(
    (item) => item.id === activeSection || (item.matchIds && item.matchIds.includes(activeSection))
  );

  return (
    <div className="rounded-[14px] border border-[#E6DDF0] bg-[#F5F2FF]/60 overflow-hidden">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={id}
        onClick={onToggle}
        className={`w-full px-4 py-3 flex items-center justify-between text-sm font-bold cursor-pointer transition-colors duration-[250ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83] ${
          isChildActive ? 'text-[#4B2E83]' : 'text-[#211832]'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <GroupIcon className="w-4 h-4 text-[#4B2E83]" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#6D5B82] transition-transform duration-[250ms] ease-out ${
            isExpanded ? 'rotate-180 text-[#4B2E83]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div id={id} className="px-2 pb-2 pt-1.5 space-y-1 border-t border-[#E6DDF0]/80 bg-white">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeSection === item.id || (item.matchIds && item.matchIds.includes(activeSection));
            return (
              <a
                key={item.id}
                href={item.href || `#${item.id}`}
                onClick={(e) => onSelect(e, item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-xs font-semibold transition-colors duration-[250ms] ${
                  isActive
                    ? 'bg-[#4B2E83] text-white'
                    : 'text-[#211832] hover:bg-[#F5F2FF] hover:text-[#4B2E83]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F4B400]' : 'text-[#4B2E83]'}`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="font-bold">{item.label}</div>
                  {item.desc && (
                    <div className={`text-[11px] truncate ${isActive ? 'text-purple-100' : 'text-[#6D5B82]'}`}>
                      {item.desc}
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
