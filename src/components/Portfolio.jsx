import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');
  const gridRef = useRef(null);

  const tabs = ['All', 'Painting', 'Wood Polishing', 'Wall Texture', 'Completed Projects'];

  const projects = [
    {
      id: 1,
      title: 'Luxury Living Room Painting',
      category: 'Painting',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      description: 'Elegant dual-tone pastel paint finish.',
    },
    {
      id: 2,
      title: 'Premium PU Door Polishing',
      category: 'Wood Polishing',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
      description: 'High-gloss PU finish for teak wood entrance door.',
    },
    {
      id: 3,
      title: 'Stucco Textured Feature Wall',
      category: 'Wall Texture',
      image: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?auto=format&fit=crop&w=800&q=80',
      description: 'Metallic gold-infused stucco texture for living room accent wall.',
    },
    {
      id: 4,
      title: 'Modern Villa Exterior Paint',
      category: 'Painting',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      description: 'Weather-proof premium white & grey exterior paint coatings.',
    },
    {
      id: 5,
      title: 'Luxury Dining Set Restoration',
      category: 'Wood Polishing',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      description: 'Hand-rubbed French polish restoration for dining table.',
    },
    {
      id: 6,
      title: 'Completed Luxury Villa Interior',
      category: 'Completed Projects',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      description: 'Complete paint, texture, and wood finish package for 4BHK home.',
    },
    {
      id: 7,
      title: 'Matte Grey Venetian Plaster',
      category: 'Wall Texture',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      description: 'Ultra-smooth matte grey plaster wall finish.',
    },
    {
      id: 8,
      title: 'BHK Apartment Finishing Package',
      category: 'Completed Projects',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      description: 'End-to-end surface preparation, putty, primers, and custom paint coats.',
    },
  ];

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((project) => project.category === activeTab);

  // Re-run GSAP reveal animation whenever the filter changes
  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.reveal');

    // Kill any existing ScrollTriggers on these cards to avoid conflicts
    cards.forEach((card) => {
      ScrollTrigger.getAll()
        .filter((st) => st.trigger === card)
        .forEach((st) => st.kill());
    });

    // Force cards visible immediately (no scroll needed since they're already in view)
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.08,
        clearProps: 'transform',
      }
    );
  }, [filteredProjects]);

  return (
    <section id="portfolio" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-heading font-semibold text-xs sm:text-sm text-gold-primary tracking-[0.25em] uppercase">
            Our Work Portfolio
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-800 tracking-tight mt-2 mb-4">
            Recent Masterpieces We Have Finished
          </h2>
          <div className="h-1 w-20 bg-gold-primary mx-auto my-6 rounded-full"></div>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed">
            Take a look at some of our completed interior painting, wooden surface polishing, decorative texturing, and complete residential renovations.
          </p>
        </div>

        {/* Filters Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-heading font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all focus:outline-none cursor-pointer ${
                activeTab === tab
                  ? 'bg-navy-800 text-gold-primary border border-gold-primary/30 shadow-md shadow-navy-950/10'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-navy-800 border border-transparent'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Portfolio Gallery Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="reveal group overflow-hidden rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white relative flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Gold Highlight Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-gold-primary text-xs font-heading font-semibold tracking-widest uppercase mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-white font-heading font-bold text-lg leading-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 font-sans text-xs leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Always-visible category badge (bottom-left default) */}
                <span className="absolute top-4 left-4 bg-navy-800/90 text-gold-primary border border-gold-primary/20 text-[10px] font-heading font-bold px-3 py-1 rounded-full uppercase tracking-wider group-hover:opacity-0 transition-opacity">
                  {project.category}
                </span>
              </div>

              {/* Bottom Card Title (Visible on non-hovered mobile) */}
              <div className="p-4 sm:p-5 border-t border-gray-50 flex flex-col justify-between flex-grow group-hover:bg-navy-900 group-hover:border-navy-900 transition-colors duration-300">
                <h4 className="font-heading font-bold text-base text-navy-800 group-hover:text-white transition-colors line-clamp-1">
                  {project.title}
                </h4>
                <p className="font-sans text-xs text-gray-500 group-hover:text-gray-400 transition-colors mt-1 line-clamp-1">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery CTA */}
        <div className="text-center mt-16">
          <p className="font-sans text-gray-600 mb-4 text-sm sm:text-base">
            Want to see more project designs or request custom texture catalogues?
          </p>
          <a
            href="https://wa.me/919617181552?text=Hello%20Avisha%20Contractors%2C%20I%20would%20like%20to%20see%20your%20design%20catalogue%20for%20painting%2Ftexture%2Fpolishing%20work."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-primary text-navy-950 font-heading font-bold py-3 px-6 rounded-xl hover:scale-105 transition-all shadow-md"
          >
            <span>Request Catalogues on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
