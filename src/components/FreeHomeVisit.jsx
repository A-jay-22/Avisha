import React from 'react';
import { FiCalendar, FiMapPin, FiCheckSquare, FiMessageCircle } from 'react-icons/fi';

export default function FreeHomeVisit() {
  const whatsappUrl =
    'https://wa.me/919617181552?text=Hello%20Avisha%20Contractors%2C%20I%20would%20like%20to%20book%20a%20FREE%20HOME%20VISIT%20for%20my%20painting%2Ftexture%2Fwood%20polishing%20work.';

  const benefits = [
    {
      icon: <FiMapPin className="text-gold-primary w-6 h-6" />,
      text: 'Experts visit your location',
    },
    {
      icon: <FiCheckSquare className="text-gold-primary w-6 h-6" />,
      text: 'Detailed surface inspection',
    },
    {
      icon: <FiCalendar className="text-gold-primary w-6 h-6" />,
      text: 'Instant quote & color advice',
    },
  ];

  return (
    <section id="free-visit" className="py-20 bg-[#f6f4ee] text-navy-800 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient from-gold-500/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl shadow-navy-900/5 flex flex-col items-center text-center">
          
          {/* Highlight Label */}
          <span className="font-heading font-semibold text-xs sm:text-sm text-gold-primary tracking-[0.25em] uppercase mb-4 px-4 py-1 rounded-full bg-gold-500/10 border border-gold-primary/20">
            Complimentary Consultation
          </span>

          {/* Title */}
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-800 tracking-tight mb-4">
            FREE HOME VISIT
          </h2>
          
          {/* Divider */}
          <div className="h-[2px] w-16 bg-gold-primary mb-6"></div>

          {/* Description */}
          <p className="font-sans text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
            Let our experts visit your location, understand your requirements and recommend the right painting, texture or polishing solution. We will check dampness, measure surfaces, and show you color catalogues at no cost.
          </p>

          {/* Key Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mb-12">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-[#fbfaf7] border border-slate-200 p-4 rounded-xl text-left"
              >
                <div className="p-2 bg-white rounded-lg border border-slate-200">
                  {benefit.icon}
                </div>
                <span className="font-sans text-sm sm:text-base font-medium text-slate-700 leading-snug">
                  {benefit.text}
                </span>
              </div>
            ))}
          </div>

          {/* Booking CTA Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-gold-500 via-gold-primary to-gold-600 text-navy-950 font-heading font-extrabold text-base sm:text-lg px-8 py-5 rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-gold-500/20 active:scale-95 transition-all duration-300"
          >
            <FiMessageCircle size={22} />
            <span>BOOK FREE HOME VISIT</span>
          </a>

          {/* Disclaimer / Call Option */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-500">
            <span>Or Call directly:</span>
            <a
              href="tel:919617181552"
              className="text-gold-primary font-bold hover:underline hover:text-gold-400 transition-colors"
            >
              9617181552
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
