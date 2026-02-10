import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface GlowingButtonProps {
  text: string;
  price?: string;
  className?: string;
}

const GlowingButton: React.FC<GlowingButtonProps> = ({ text, price, className = '' }) => {
  return (
    <a 
      href="https://www.afternic.com/domain/codeappai.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center px-8 py-4 text-white transition-all duration-300 ease-out ${className}`}
    >
      {/* Button Glow Background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue opacity-80 blur-lg transition-all duration-300 group-hover:opacity-100 group-hover:blur-xl" />
      
      {/* Button Solid Background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue opacity-100" />
      
      {/* Content */}
      <span className="relative flex items-center gap-3 text-lg font-bold tracking-wide">
        {text}
        {price && <span className="opacity-90 font-medium">| {price}</span>}
        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
};

export default GlowingButton;