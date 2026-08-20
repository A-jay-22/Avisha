import React from 'react';
import { FiCheckCircle, FiUsers, FiAward, FiSmile } from 'react-icons/fi';

export default function WhyChooseUs() {
  const features = [
    { title: 'Experienced Professionals', desc: 'Our skilled craftsmen have years of hands-on experience in high-end finishes.' },
    { title: 'Premium Quality Materials', desc: 'We only use top-tier paints, primers, and polishes from leading global brands.' },
    { title: 'Expert Wood Polishing', desc: 'Specialized craftsmen for PU, melamine, and custom antique wood restorations.' },
    { title: 'Modern Wall Textures', desc: 'Add luxurious accent walls to your space with the latest texturing techniques.' },
    { title: 'Professional Painting', desc: 'Flawless execution with zero drips, straight lines, and perfect coats.' },
    { title: 'Clean & Quality Finishing', desc: 'Post-work cleanups are standard. We leave your property clean and beautiful.' },
    { title: 'Free Home Visit', desc: 'No-obligation site visits with measurement, damp check, and catalogs.' },
    { title: 'Reliable Service', desc: 'On-time project starts, daily progress updates, and committed deadlines.' },
  ];

  const stats = [
    { icon: <FiUsers className="w-6 h-6 text-gold-primary" />, number: '30+', label: 'Years Experience' },
    { icon: <FiAward className="w-6 h-6 text-gold-primary" />, number: '15000+', label: 'Happy Homes' },
    { icon: <FiSmile className="w-6 h-6 text-gold-primary" />, number: '100%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-navy-50/50 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-navy-200/20 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Brand Message & Stats */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="font-heading font-semibold text-xs sm:text-sm text-gold-primary tracking-[0.25em] uppercase">
              Why Choose Us
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-800 tracking-tight mt-2 mb-6">
              Setting The Standard In Finishing Works
            </h2>
            <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              At Avisha Contractors, we treat every project like a piece of art. From meticulous surface preparation to the final coat of paint, polishing, or texture, our team ensures a premium, lasting finish.
            </p>

            {/* Stats Block */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full mt-2">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col items-center text-center shadow-sm"
                >
                  <div className="p-2.5 bg-navy-50 rounded-xl mb-3">
                    {stat.icon}
                  </div>
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-navy-800">
                    {stat.number}
                  </span>
                  <span className="font-sans text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Features Checklist */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="reveal bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4 hover:border-gold-primary/20"
                >
                  <FiCheckCircle className="text-gold-primary w-5 h-5 flex-shrink-0 mt-1" />
                  <div className="flex flex-col">
                    <h3 className="font-heading font-bold text-base sm:text-lg text-navy-800">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
