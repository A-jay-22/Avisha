import React from 'react';
import { FaPaintRoller, FaPaintBrush, FaPalette, FaTools, FaHome } from 'react-icons/fa';

export default function Services() {
  const servicesList = [
    {
      id: 1,
      icon: <FaPaintRoller className="w-8 h-8 text-gold-primary" />,
      title: 'Interior & Exterior Painting',
      description: 'High-end wall and ceiling coatings that protect and beautify your property with premium finishes.',
      bullets: [
        'Professional wall and ceiling painting',
        'Smooth, clean and long-lasting finish',
        'Premium quality weather-proof exterior paints',
        'Eco-friendly, low-odor interior coatings',
      ],
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      icon: <FaPaintBrush className="w-8 h-8 text-gold-primary" />,
      title: 'Wood Polishing',
      description: 'Restore and enrich wood grains. We provide professional coating for premium furniture, doors, and panels.',
      bullets: [
        'Expert polishing for doors, windows & furniture',
        'Premium finishing and restoration',
        'PU, Melamine, and Lamination finishes',
        'UV resistant coatings for exterior wood surfaces',
      ],
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      icon: <FaPalette className="w-8 h-8 text-gold-primary" />,
      title: 'Wall Texture',
      description: 'Add depth and style to your space. We offer modern patterns and decorative texture applications.',
      bullets: [
        'Modern decorative wall textures',
        'Stylish finishes for homes, offices & commercial spaces',
        'Metallic, stucco, and rustic patterns',
        'Custom feature wall creations',
      ],
      image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      icon: <FaTools className="w-8 h-8 text-gold-primary" />,
      title: 'Wall & Surface Finishing',
      description: 'Preparation is key to a flawless result. We ensure all surfaces are completely smooth, level, and ready.',
      bullets: [
        'Professional surface preparation',
        'Putty, primer, and finishing work',
        'Crack repair, damp treating, and sanding',
        'Flawless base coating for paints and textures',
      ],
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      icon: <FaHome className="w-8 h-8 text-gold-primary" />,
      title: 'Home Renovation Finishing',
      description: 'Turnkey interior finishing solutions designed to give your new construction or renovation project a premium look.',
      bullets: [
        'Complete finishing solutions for residential properties',
        'Commercial property finishing & design styling',
        'Coordination of colors and texture palettes',
        'End-to-end site cleaning and final setup',
      ],
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white relative">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-navy-100/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-100/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-semibold text-xs sm:text-sm text-gold-primary tracking-[0.25em] uppercase">
            Our Services
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-800 tracking-tight mt-2 mb-4">
            Premium Finishing For Beautiful Spaces
          </h2>
          <div className="h-1 w-20 bg-gold-primary mx-auto my-6 rounded-full"></div>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed">
            We deliver top-tier artistry and durability across residential and commercial painting, polishing, and surface preparation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {servicesList.map((service, index) => (
            <div
              key={service.id}
              className={`reveal bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group gold-border-hover ${
                index === 3 || index === 4
                  ? 'lg:col-span-1 lg:max-w-md lg:mx-auto w-full'
                  : ''
              }`}
              style={{
                gridColumn: index === 3 && 'span 1',
              }}
            >
              <div>
                {/* Image Header */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center justify-center p-3 bg-navy-800 rounded-xl border border-gold-primary/30 shadow-lg">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy-800 mb-3 group-hover:text-gold-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Bullets */}
                  <ul className="space-y-2">
                    {service.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <span className="text-gold-primary mt-1 font-bold">✓</span>
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button inside card */}
              <div className="p-6 border-t border-gray-50 bg-gray-50/50">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-900 text-white hover:text-gold-primary font-heading font-semibold text-sm py-3 px-4 rounded-xl transition-all"
                >
                  <span>Get Free Estimation</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}

          {/* Special CTA Card */}
          <div className="reveal bg-gradient-to-br from-navy-900 to-navy-800 border border-gold-primary/30 rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden lg:col-span-1 lg:max-w-md lg:mx-auto w-full">
            <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-gold-primary/10 rounded-full blur-2xl"></div>
            
            <div className="my-auto flex flex-col items-center">
              <span className="text-gold-primary font-heading font-bold text-xs uppercase tracking-widest bg-gold-500/10 px-4 py-1.5 rounded-full mb-6 border border-gold-primary/20">
                SPECIAL OFFER
              </span>
              <h3 className="font-heading font-bold text-2xl text-white mb-4 leading-tight">
                Need a Custom Solution For Your Property?
              </h3>
              <p className="font-sans text-gray-300 text-sm sm:text-base mb-8 max-w-xs leading-relaxed">
                Contact our consultants for site inspection, design catalog previews, and a customized quotation.
              </p>
            </div>

            <a
              href="https://wa.me/919617181552"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-primary text-navy-950 font-heading font-bold text-sm py-3.5 px-6 rounded-xl hover:scale-[1.03] transition-all"
            >
              <span>💬 Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
