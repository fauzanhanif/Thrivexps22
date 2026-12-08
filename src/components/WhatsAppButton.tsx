import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, ArrowUpRight, X } from 'lucide-react';
import { buildSafeWhatsAppUrl } from '../utils/security';

const ADMIN_WHATSAPP_OPTIONS = [
  {
    id: 'admin-1',
    label: 'Admin 1',
    displayNumber: '0813-8090-8800',
    phoneDigits: '6281380908800',
  },
  {
    id: 'admin-2',
    label: 'Admin 2',
    displayNumber: '0858-1174-6071',
    phoneDigits: '6285811746071',
  },
] as const;

const DEFAULT_WA_MESSAGE =
  'Halo Thrive Experience, saya ingin konsultasi mengenai rencana event gathering/outbound/adventure kami.';

export const WhatsAppButton: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col items-end"
    >
      {isOpen && (
        <div
          id="whatsapp-admin-menu"
          role="dialog"
          aria-label="Pilih nomor WhatsApp Admin Thrive Experience"
          className="mb-3 w-72 max-w-[calc(100vw-2rem)] bg-white border border-[#E5E3DC] rounded-2xl shadow-[0_18px_40px_-14px_rgba(17,19,21,0.24)] overflow-hidden"
        >
          <div className="px-4 py-3 bg-[#FAF9F6] border-b border-[#E5E3DC] flex items-center justify-between gap-2">
            <div>
              <p className="font-display font-bold text-sm text-[#111315] leading-tight">
                Pilih WhatsApp Admin
              </p>
              <p className="text-[11px] text-[#5C626D] mt-0.5">
                Senin – Minggu, 08.00 – 22.00 WIB
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup pilihan WhatsApp"
              className="w-7 h-7 rounded-lg text-[#5C626D] hover:text-[#111315] hover:bg-[#E5E3DC]/60 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2 space-y-1.5">
            {ADMIN_WHATSAPP_OPTIONS.map((admin) => (
              <a
                key={admin.id}
                href={buildSafeWhatsAppUrl(admin.phoneDigits, DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-transparent hover:border-[#0E7F4B]/25 hover:bg-[#ECFDF3]/70 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#ECFDF3] text-[#0E7F4B] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-display font-bold text-[#111315] group-hover:text-[#0E7F4B] transition-colors">
                      {admin.label}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#3F444D] tabular-nums">
                      {admin.displayNumber}
                    </div>
                    <div className="text-[11px] text-[#5C626D] truncate">{admin.subtitle}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#0E7F4B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center">
        {!isOpen && (
          <div
            aria-hidden={!hovered}
            className={`hidden sm:flex items-center gap-2 mr-3 bg-white text-[#111315] border border-[#E5E3DC] text-xs px-3.5 py-2 rounded-lg shadow-[0_12px_32px_-12px_rgba(17,19,21,0.22)] transition-all duration-150 ${
              hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
            }`}
          >
            <span className="font-semibold text-[#111315] whitespace-nowrap">
              Konsultasi WhatsApp Admin
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0E7F4B]" />
          </div>
        )}

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-expanded={isOpen}
          aria-controls="whatsapp-admin-menu"
          aria-label={
            isOpen
              ? 'Tutup pilihan nomor WhatsApp admin'
              : 'Buka pilihan nomor WhatsApp admin Thrive Experience'
          }
          className="w-12 h-12 sm:w-13 sm:h-13 bg-[#0E7F4B] hover:bg-[#0B663C] text-white rounded-xl flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(14,127,75,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </button>
      </div>
    </div>
  );
};
