import React from 'react';
import { motion, Variants } from 'framer-motion';
import GlowingButton from './ui/GlowingButton';

const Hero: React.FC = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item: Variants = {
    hidden: { y: 100, opacity: 0, rotateX: -20 },
    show: { 
      y: 0, 
      opacity: 1, 
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-6 pt-20 pb-32 text-center">
      
      {/* Floating Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-1.5 backdrop-blur-md"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
        </span>
        <span className="text-sm font-medium text-gray-300 tracking-wide">Domain Available for Immediate Acquisition</span>
      </motion.div>

      {/* Kinetic Typography Title */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center font-display font-bold leading-[0.9] tracking-tighter"
      >
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[12vw] md:text-[8vw] lg:text-[7vw] text-white mix-blend-overlay">
            THE ULTIMATE
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[12vw] md:text-[8vw] lg:text-[7vw] text-transparent bg-clip-text bg-gradient-to-r from-accent-purple via-white to-accent-blue">
            IDENTITY
          </motion.h1>
        </div>
        <div className="overflow-hidden flex items-center gap-4 flex-wrap justify-center">
           <motion.span variants={item} className="text-[5vw] md:text-[3vw] lg:text-[2.5vw] font-normal text-gray-400 italic">
            for
           </motion.span>
           <motion.h1 variants={item} className="text-[12vw] md:text-[8vw] lg:text-[7vw] kinetic-text-stroke">
            AI DEVELOPMENT
          </motion.h1>
        </div>
      </motion.div>

      {/* Subtitle */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-8 max-w-2xl text-lg md:text-xl text-gray-400 font-light"
      >
        <span className="text-white font-semibold">codeappai.com</span> is the definitive address for next-generation artificial intelligence platforms, coding assistants, and automated workflows.
      </motion.p>

      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        className="mt-12"
      >
        <GlowingButton text="Buy Now" price="$4,550" />
        <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            Secure Transfer
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-700"></span>
          <span>Powered by Afternic</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;