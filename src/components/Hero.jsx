import React from 'react';
import { FiPhone, FiMessageCircle } from 'react-icons/fi';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-navy-950"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Premium residential renovation background"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-10000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-900/40"></div>
      </div>

      {/* Decorative Golden Blur */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-gold-primary/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl z-0"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* FREE HOME VISIT HIGHLIGHT BADGE */}
        <div className="reveal inline-flex items-center gap-2 bg-gradient-to-r from-gold-500/20 via-gold-primary/30 to-gold-500/20 border border-gold-primary/50 text-gold-primary font-heading font-semibold text-xs sm:text-sm px-6 py-2 rounded-full mb-8 shadow-lg shadow-gold-500/5 animate-pulse uppercase tracking-[0.15em]">
          ✨ FREE HOME VISIT & SITE INSPECTION
        </div>

        {/* HEADLINE */}
        <h1 className="reveal font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight max-w-4xl mb-6">
          Transform Your Home With{' '}
          <span className="gold-gradient-text">Expert Finishing</span>
        </h1>

        {/* SUBHEADLINE */}
        <p className="reveal font-sans text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mb-12 font-light leading-relaxed">
          Professional Painting <span className="text-gold-primary mx-1.5">•</span>{' '}
          Wood Polishing <span className="text-gold-primary mx-1.5">•</span>{' '}
          Wall Texture <span className="text-gold-primary mx-1.5">•</span>{' '}
          Expert Finishing
        </p>

        {/* CALL TO ACTION BUTTONS */}
        <div className="reveal flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          {/* Call Now */}
          <a
            href="tel:919617181552"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-gold-500 via-gold-primary to-gold-600 text-navy-950 font-heading font-bold text-base px-8 py-4 rounded-xl hover:scale-105 hover:shadow-xl hover:shadow-gold-500/20 active:scale-95 transition-all duration-300"
          >
            <FiPhone size={20} className="animate-bounce" />
            <span>📞 Call Now</span>
          </a>

          {/* WhatsApp Us */}
          <a
            href="https://wa.me/919617181552"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-600 text-white font-heading font-bold text-base px-8 py-4 rounded-xl border border-emerald-500/20 hover:bg-emerald-550 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all duration-300"
          >
            <FiMessageCircle size={22} />
            <span>💬 WhatsApp Us</span>
          </a>
        </div>

        {/* Additional info badge */}
        <p className="reveal mt-8 text-xs text-gray-400 font-sans tracking-wide">
          * Premium materials only • Lifetime quality assurance • Eco-friendly paints available
        </p>
      </div>
    </section>
  );
}
