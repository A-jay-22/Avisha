import React from 'react';
import { FiPhone, FiMessageCircle, FiMapPin, FiClock } from 'react-icons/fi';
import LogoImg from '../assets/color.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f6f5f0] text-slate-600 pt-16 pb-24 lg:pb-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Column 1: Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img
                src={LogoImg}
                alt="Avisha Contractors Logo"
                className="h-10 w-10 object-contain rounded border border-gold-primary p-0.5 bg-white"
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-navy-800 text-base tracking-wider">
                  AVISHA
                </span>
                <span className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-semibold">
                  Contractors
                </span>
              </div>
            </a>
            <p className="font-sans text-sm text-slate-600 leading-relaxed mb-6">
              Providing premium painting, wood polishing, wall texture, and professional finishing services for residential and commercial spaces.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-heading font-bold text-navy-800 text-base mb-6 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3 text-center md:text-left text-sm">
              <li>
                <a href="#home" className="hover:text-gold-primary transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-primary transition-colors">Services</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-gold-primary transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-gold-primary transition-colors">Our Work Portfolio</a>
              </li>
              <li>
                <a href="#free-visit" className="hover:text-gold-primary transition-colors">Free Home Visit</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold-primary transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-heading font-bold text-navy-800 text-base mb-6 uppercase tracking-wider">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <FiPhone className="text-gold-primary flex-shrink-0" size={16} />
                <a href="tel:919617181552" className="text-navy-800 hover:text-gold-primary transition-colors font-semibold">
                  9617181552
                </a>
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <FiMessageCircle className="text-emerald-500 flex-shrink-0" size={16} />
                <a href="https://wa.me/919617181552" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-emerald-700 transition-colors">
                  WhatsApp Chat
                </a>
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <FiMapPin className="text-gold-primary flex-shrink-0" size={18} />
                <span>Serving residential & commercial properties</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Business details */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-heading font-bold text-navy-800 text-base mb-6 uppercase tracking-wider">
              Working Hours
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <FiClock className="text-gold-primary flex-shrink-0" size={16} />
                <div>
                  <p className="text-navy-800 font-medium">Mon - Sun: 10:00 AM - 10:00 PM</p>
                  <p className="text-slate-500 text-md mt-0.5">24 * 7 (Customer Support)</p>
                </div>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white border border-slate-200 rounded-xl w-full text-center">
              <span className="text-gold-primary text-xs font-heading font-extrabold block mb-1">
                FREE HOME VISIT
              </span>
              <p className="text-[11px] text-slate-600 leading-normal">
                Book a site inspection today and get an instant cost estimation.
              </p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-slate-200 mb-8"></div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500">
          <p>© {currentYear} Avisha Contractors. All Rights Reserved.</p>
          <p>
            Developed with excellence for premium finishing works.
          </p>
        </div>

      </div>
    </footer>
  );
}
