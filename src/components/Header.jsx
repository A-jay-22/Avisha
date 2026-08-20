import { useState, useEffect } from 'react';
import { FiPhone, FiMenu, FiX, FiMessageCircle } from 'react-icons/fi';
import LogoImg from '../assets/color.png'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#why-choose-us' },
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Free Home Visit', href: '#free-visit' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'glassmorphism border-b border-navy-700/50 py-3 shadow-lg'
        : 'bg-navy-800/90 py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="h-12 w-12 rounded-lg overflow-hidden border border-gold-primary bg-white flex items-center justify-center p-0.5">
              <img
                src={LogoImg}
                alt="Avisha Contractors Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-wider text-white group-hover:text-gold-primary transition-colors">
                AVISHA
              </span>
              <span className="font-sans text-[10px] sm:text-xs text-gold-primary tracking-[0.2em] font-semibold uppercase">
                Contractors
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-gold-primary font-medium text-sm transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gold-primary after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:919617181552"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-primary text-navy-800 font-bold px-5 py-2.5 rounded-full hover:scale-105 transition-all shadow-md shadow-gold-700/20"
            >
              <FiPhone className="animate-bounce" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:text-gold-primary p-2 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-navy-950 p-6 shadow-2xl transition-transform duration-350 ease-in-out lg:hidden flex flex-col justify-between ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <img
                src={LogoImg}
                alt="Avisha Contractors Logo"
                className="h-10 w-10 object-contain rounded border border-gold-primary p-0.5 bg-white"
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-white text-base">
                  AVISHA
                </span>
                <span className="font-sans text-[9px] text-gold-primary tracking-widest font-semibold uppercase">
                  Contractors
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white hover:text-gold-primary p-2 transition-colors focus:outline-none"
            >
              <FiX size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-300 hover:text-gold-primary font-medium text-base py-2 border-b border-navy-800 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 mt-8">
          <a
            href="tel:919617181552"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-primary text-navy-800 font-bold py-3 rounded-xl transition-all shadow-md shadow-gold-700/20"
          >
            <FiPhone />
            <span>Call Now</span>
          </a>
          <a
            href="https://wa.me/919617181552"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-emerald-500/20"
          >
            <FiMessageCircle size={20} />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </header>
  );
}
