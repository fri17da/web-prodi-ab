import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, badge, subtitle, children, maxWidth = 'max-w-3xl' }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#211832]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-3xl ${maxWidth} w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-[#E6DDF0]`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || badge) && (
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md flex justify-between items-start gap-4 px-6 sm:px-8 py-5 border-b border-[#E6DDF0]">
            <div className="space-y-1.5">
              {badge && (
                <span className="inline-block bg-[#FFC94A] text-[#211832] font-extrabold text-[10px] tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                  {badge}
                </span>
              )}
              {title && (
                <h3 id="modal-title" className="text-lg sm:text-xl font-extrabold text-[#211832] leading-snug">
                  {title}
                </h3>
              )}
              {subtitle && <p className="text-xs text-[#6D5B82]">{subtitle}</p>}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog"
              className="p-2 rounded-xl text-[#6D5B82] hover:text-[#211832] hover:bg-[#F7F3FC] transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#7543A0]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
