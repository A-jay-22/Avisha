import React from 'react';
import { FiPhone, FiMessageCircle } from 'react-icons/fi';

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.08)]">
      <div className="flex h-[calc(4rem+env(safe-area-inset-bottom))] w-full items-stretch pb-[env(safe-area-inset-bottom)]">
        
        {/* Call Now Button */}
        <a
          href="tel:919617181552"
          className="flex-1 flex items-center justify-center gap-2 bg-white text-navy-800 active:bg-slate-50 transition-colors font-heading font-extrabold text-sm sm:text-base border-r border-slate-200"
        >
          <FiPhone />
          <span>CALL NOW</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919617181552"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#16834b] text-white active:bg-[#126b3d] transition-colors font-heading font-extrabold text-sm sm:text-base"
        >
          <FiMessageCircle size={18} className="fill-current" />
          <span>WHATSAPP</span>
        </a>

      </div>
    </div>
  );
}
