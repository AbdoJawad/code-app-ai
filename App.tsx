import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Mockup from './components/Mockup';
import WhySection from './components/WhySection';
import Footer from './components/Footer';
import BackgroundOrbs from './components/ui/BackgroundOrbs';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Simple LD-JSON injection for SEO (simulated)
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "codeappai.com",
      "description": "Premium domain name for sale ideal for AI applications.",
      "brand": {
        "@type": "Brand",
        "name": "codeappai"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.afternic.com/domain/codeappai.com",
        "priceCurrency": "USD",
        "price": "4550",
        "availability": "https://schema.org/InStock"
      }
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen selection:bg-accent-purple selection:text-white overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-purple to-accent-blue origin-left z-50"
        style={{ scaleX }}
      />

      <BackgroundOrbs />
      
      <main className="relative z-10 flex flex-col items-center w-full">
        <Hero />
        <Mockup />
        <WhySection />
        <Footer />
      </main>
    </div>
  );
};

export default App;