import React, { Suspense, lazy } from 'react';
import { FiPhone, FiMessageCircle } from 'react-icons/fi';

const HeroScene = lazy(() => import('./HeroScene'));

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[760px] lg:min-h-[720px] flex items-center pt-28 pb-16 overflow-hidden bg-[#f7f5ef]"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Premium residential renovation background"
          className="w-full h-full object-cover object-center opacity-20 scale-105 transition-transform duration-10000 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f5ef] via-[#f7f5ef]/95 to-[#f7f5ef]/65"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#f7f5ef]/90 via-transparent to-white/25"></div>
      </div>

      {/* Decorative Golden Blur */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-gold-primary/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-navy-500/5 rounded-full blur-3xl z-0"></div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-8 lg:gap-4">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
        {/* FREE HOME VISIT HIGHLIGHT BADGE */}
        <div className="reveal inline-flex items-center gap-2 bg-gradient-to-r from-gold-500/20 via-gold-primary/30 to-gold-500/20 border border-gold-primary/50 text-gold-primary font-heading font-semibold text-[10px] sm:text-sm px-4 sm:px-6 py-2 rounded-full mb-4 sm:mb-6 shadow-lg shadow-gold-500/5 uppercase tracking-[0.12em] sm:tracking-[0.15em]">
          <span aria-hidden="true">✦</span> FREE HOME VISIT & SITE INSPECTION
        </div>

        {/* HEADLINE */}
        <h1 className="reveal font-heading font-extrabold text-[2.4rem] sm:text-5xl md:text-6xl xl:text-7xl text-navy-800 tracking-tight leading-[1.08] max-w-4xl mb-4">
          Transform Your Home With{' '}
          <span className="gold-gradient-text">Expert Finishing</span>
        </h1>

        {/* SUBHEADLINE */}
        <p className="reveal font-sans text-base sm:text-xl md:text-2xl text-slate-600 max-w-3xl mb-6 sm:mb-8 font-light leading-relaxed">
          Thoughtful finishes for the spaces you call home — from color and texture to the finest details.
        </p>

        {/* CALL TO ACTION BUTTONS */}
        <div className="reveal flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Call Now */}
          <a
            href="tel:919617181552"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-gold-500 via-gold-primary to-gold-600 text-navy-950 font-heading font-bold text-base px-8 py-4 rounded-xl hover:scale-105 hover:shadow-xl hover:shadow-gold-500/20 active:scale-95 transition-all duration-300"
          >
            <FiPhone size={20} />
            <span>Call our team</span>
          </a>

          {/* WhatsApp Us */}
          <a
            href="https://wa.me/919617181552"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-navy-800 font-heading font-bold text-base px-8 py-4 rounded-xl border border-slate-200 hover:border-emerald-600 hover:text-emerald-700 hover:shadow-lg active:scale-95 transition-all duration-300"
          >
            <FiMessageCircle size={22} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Additional info badge */}
        <p className="reveal mt-6 hidden text-xs text-slate-500 font-sans tracking-wide sm:block">
          Premium materials <span className="text-gold-primary mx-1">•</span> Careful craftsmanship <span className="text-gold-primary mx-1">•</span> Lasting results
        </p>
        </div>
        <div className="relative -mt-6 h-[220px] sm:mt-0 sm:h-[360px] lg:h-[520px] w-full max-w-[560px] mx-auto lg:max-w-none">
          <Suspense fallback={<div className="hero-scene" aria-hidden="true" />}>
            <HeroScene />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
