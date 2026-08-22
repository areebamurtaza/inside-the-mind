'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { MenuOverlay } from './MenuOverlay';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 sm:top-7 md:top-8 left-0 right-0 z-40 px-6 sm:px-10 md:px-16 lg:px-20 pointer-events-none"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between w-full">
          <div className="pointer-events-auto">
            <a 
              href="#entry" 
              className="font-display font-semibold tracking-wider text-xs md:text-sm text-[#ededf0] hover:text-[#8b5cf6] transition-colors"
            >
              INSIDE THE MIND
            </a>
          </div>

          <div className="pointer-events-auto">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Chapter Index"
              className="px-4 py-1.5 rounded-full glass-organic text-xs tracking-widest uppercase text-[#8a8a98] hover:text-white hover:border-white/40 transition-all cursor-pointer shadow-lg"
            >
              INDEX
            </button>
          </div>
        </div>
      </motion.header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}