import React from 'react';
import { FiPhone, FiMessageCircle } from 'react-icons/fi';

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-navy-800 lg:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.3)]">
      <div className="flex h-16 w-full items-stretch">
        
        {/* Call Now Button */}
        <a
          href="tel:919617181552"
          className="flex-1 flex items-center justify-center gap-2 bg-navy-900 text-gold-primary active:bg-navy-950 transition-colors font-heading font-extrabold text-sm sm:text-base border-r border-navy-800"
        >
          <FiPhone className="animate-bounce" />
          <span>CALL NOW</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919617181552"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-primary text-navy-950 active:scale-98 transition-transform font-heading font-extrabold text-sm sm:text-base"
        >
          <FiMessageCircle size={18} className="fill-current" />
          <span>WHATSAPP</span>
        </a>

      </div>
    </div>
  );
}
