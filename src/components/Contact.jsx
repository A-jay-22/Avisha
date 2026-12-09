import React, { useState } from 'react';
import { FiPhone, FiMessageCircle, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: '',
    location: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesList = [
    'Interior & Exterior Painting',
    'Wood Polishing',
    'Wall Texture',
    'Wall & Surface Finishing',
    'Home Renovation Finishing',
    'Color Contract',
    'Other'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.service || !formData.location) {
      alert('Please fill out all required fields.');
      return;
    }
    setIsSubmitted(true);
  };

  // Formats form details into a WhatsApp message link
  const getWhatsAppSubmitUrl = () => {
    const textMessage = `Hello Avisha Contractors, I would like to make an enquiry:
- Name: ${formData.name}
- Mobile: ${formData.mobile}
- Service: ${formData.service}
- Location: ${formData.location}
- Message: ${formData.message || 'No additional message'}`;

    return `https://wa.me/919617181552?text=${encodeURIComponent(textMessage)}`;
  };

  return (
    <section id="contact" className="py-24 bg-white text-navy-800 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-navy-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-semibold text-xs sm:text-sm text-gold-primary tracking-[0.25em] uppercase">
            Get In Touch
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-800 tracking-tight mt-2 mb-4">
            Let's Talk About Your Project
          </h2>
          <div className="h-1 w-20 bg-gold-primary mx-auto my-6 rounded-full"></div>
          <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed">
            Ready to give your walls and furniture a premium finish? Get in touch with us to book a free visit or request an estimation.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-navy-800 mb-2">
                Avisha Contractors
              </h3>
              <p className="font-heading text-sm text-gold-primary tracking-widest uppercase font-semibold mb-8">
                Painting | Wood Polishing | Wall Texture | Finishing Work | Other
              </p>

              <div className="space-y-6">
                {/* Phone Card */}
                <a
                  href="tel:919617181552"
                  className="flex items-center gap-4 bg-[#fbfaf7] border border-slate-200 p-5 rounded-2xl hover:border-gold-primary/50 transition-all group"
                >
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-gold-primary group-hover:scale-110 transition-transform">
                    <FiPhone size={22} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-sans uppercase font-bold tracking-wider">
                      Call Us Directly
                    </span>
                    <span className="text-lg sm:text-xl font-heading font-bold text-navy-800 group-hover:text-gold-primary transition-colors tracking-wider">
                      9617181552
                    </span>
                  </div>
                </a>

                {/* WhatsApp Card */}
                <a
                  href="https://wa.me/919617181552"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#fbfaf7] border border-slate-200 p-5 rounded-2xl hover:border-emerald-500/40 transition-all group"
                >
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-[#16834b] group-hover:scale-110 transition-transform">
                    <FiMessageCircle size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-sans uppercase font-bold tracking-wider">
                      WhatsApp Chat
                    </span>
                    <span className="text-lg sm:text-xl font-heading font-bold text-navy-800 group-hover:text-emerald-700 transition-colors">
                      Chat with us on WhatsApp
                    </span>
                  </div>
                </a>

                {/* Location Card */}
                <div className="flex items-center gap-4 bg-[#fbfaf7] border border-slate-200 p-5 rounded-2xl">
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-gold-primary">
                    <FiMapPin size={22} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-sans uppercase font-bold tracking-wider">
                      Service Areas
                    </span>
                    <span className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans mt-0.5">
                      Residential & Commercial locations across our operational territory.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Banner */}
            <div className="mt-10 bg-[#f7f3e8] border border-[#e8dcb9] p-6 rounded-2xl">
              <h4 className="font-heading font-bold text-gold-primary text-base uppercase tracking-wider mb-2">
                📢 FREE HOME VISIT
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                Book today for a free site check, wall dampness evaluation, paint catalogs consultation, and precise pricing.
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form / Success Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-10 rounded-3xl shadow-lg shadow-navy-900/5">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy-800 mb-6 border-b border-slate-200 pb-4">
                  Send An Enquiry
                </h3>

                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-xs font-sans uppercase font-semibold text-slate-600 mb-2">
                    Full Name <span className="text-gold-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-navy-800 placeholder:text-slate-400 font-sans text-sm sm:text-base focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col">
                  <label htmlFor="mobile" className="text-xs font-sans uppercase font-semibold text-slate-600 mb-2">
                    Mobile Number <span className="text-gold-primary">*</span>
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Enter your mobile number"
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-navy-800 placeholder:text-slate-400 font-sans text-sm sm:text-base focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>

                {/* Service Required */}
                <div className="flex flex-col">
                  <label htmlFor="service" className="text-xs font-sans uppercase font-semibold text-slate-600 mb-2">
                    Service Required <span className="text-gold-primary">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleInputChange}
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-navy-800 font-sans text-sm sm:text-base focus:outline-none focus:border-gold-primary transition-colors cursor-pointer appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23d4af37' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                      backgroundPosition: 'right 1rem center',
                      backgroundSize: '1.25em 1.25em',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    <option value="" disabled className="bg-white text-slate-500">
                      Select a service
                    </option>
                    {servicesList.map((service, index) => (
                      <option key={index} value={service} className="bg-white text-navy-800">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div className="flex flex-col">
                  <label htmlFor="location" className="text-xs font-sans uppercase font-semibold text-slate-600 mb-2">
                    Location <span className="text-gold-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="E.g., Ahmedabad"
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-navy-800 placeholder:text-slate-400 font-sans text-sm sm:text-base focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-xs font-sans uppercase font-semibold text-slate-600 mb-2">
                    Message / Requirements
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter details about your space (rooms count, surface type, etc.)"
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-navy-800 placeholder:text-slate-400 font-sans text-sm sm:text-base focus:outline-none focus:border-gold-primary transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 via-gold-primary to-gold-600 text-navy-950 font-heading font-extrabold text-base py-4 rounded-xl hover:scale-[1.02] hover:shadow-lg hover:shadow-gold-500/10 active:scale-98 transition-all cursor-pointer"
                >
                  <FiSend />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            ) : (
              /* Success Message Card */
              <div className="text-center py-8 flex flex-col items-center">
                <div className="p-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full mb-6 animate-bounce">
                  <FiCheckCircle size={48} />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-navy-800 mb-3">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="font-sans text-slate-600 text-sm sm:text-base mb-8 max-w-md leading-relaxed">
                  Thank you, <strong className="text-gold-primary">{formData.name}</strong>. We have received your enquiry for <strong className="text-navy-800">{formData.service}</strong>. Our representative will contact you shortly.
                </p>

                <div className="w-full space-y-3">
                  {/* Send to WhatsApp Option */}
                  <a
                    href={getWhatsAppSubmitUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-emerald-600 text-white font-heading font-bold text-base py-4 rounded-xl hover:scale-[1.02] transition-all"
                  >
                    <FiMessageCircle size={20} />
                    <span>Send Details to WhatsApp</span>
                  </a>

                  {/* Reset/Submit another form button */}
                  <button
                    onClick={() => {
                      setFormData({ name: '', mobile: '', service: '', location: '', message: '' });
                      setIsSubmitted(false);
                    }}
                    className="w-full bg-white hover:bg-slate-50 text-slate-600 hover:text-navy-800 font-sans text-sm py-3 rounded-xl border border-slate-200 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
