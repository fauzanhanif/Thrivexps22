import React, { useState } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex items-center">
      <div
        aria-hidden={!hovered}
        className={`hidden sm:flex items-center gap-2 mr-3 bg-white text-[#111315] border border-[#E5E3DC] text-xs px-3.5 py-2 rounded-lg shadow-[0_12px_32px_-12px_rgba(17,19,21,0.22)] transition-all duration-150 ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        <span className="font-semibold text-[#111315] whitespace-nowrap">
          Konsultasi WhatsApp · 0813-8090-8800
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-[#0E7F4B]" />
      </div>

      <a
        href="https://wa.me/6281380908800?text=Halo%20Thrive%20Experience,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20event%20gathering/outbound/adventure%20kami."
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="w-12 h-12 sm:w-13 sm:h-13 bg-[#0E7F4B] hover:bg-[#0B663C] text-white rounded-xl flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(14,127,75,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
        aria-label="Hubungi konsultan acara Thrive Experience lewat WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
    </div>
  );
};
