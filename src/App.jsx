import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import FreeHomeVisit from './components/FreeHomeVisit';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Select all elements with the 'reveal' class
    const revealElements = document.querySelectorAll('.reveal');

    revealElements.forEach((element) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%', // starts when the top of the element hits 85% of the viewport height
            toggleActions: 'play none none none', // play once
          },
        }
      );
    });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 selection:bg-gold-primary selection:text-navy-950 font-sans antialiased">
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <FreeHomeVisit />
      <Contact />
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

export default App;
