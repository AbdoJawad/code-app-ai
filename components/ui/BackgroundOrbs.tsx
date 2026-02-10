import React from 'react';
import { motion } from 'framer-motion';

const BackgroundOrbs: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Left - Purple Haze */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-accent-purple/20 blur-[120px] rounded-full mix-blend-screen"
      />

      {/* Bottom Right - Blue Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute top-[40%] -right-[10%] w-[45vw] h-[45vw] bg-accent-blue/20 blur-[120px] rounded-full mix-blend-screen"
      />
      
      {/* Subtle Center Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat brightness-150 contrast-150"></div>
    </div>
  );
};

export default BackgroundOrbs;