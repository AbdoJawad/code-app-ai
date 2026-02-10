import React from 'react';
import GlowingButton from './ui/GlowingButton';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-24 px-6 border-t border-glass-border bg-black/40 backdrop-blur-sm relative overflow-hidden">
      
      {/* Footer Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent-purple/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
          Build the future of software on <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">codeappai.com</span>
        </h2>
        
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          This domain is available for immediate transfer via Afternic. 
          Once it's sold, it's gone forever.
        </p>

        <GlowingButton text="Secure Domain Now" price="$4,550" className="scale-110" />

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
          <p>© 2026 CodeAppAI. All rights reserved.</p>
          <div className="flex gap-6">
             <span className="hover:text-gray-400 cursor-pointer">Privacy</span>
             <span className="hover:text-gray-400 cursor-pointer">Terms</span>
             <span className="hover:text-gray-400 cursor-pointer">Escrow</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;