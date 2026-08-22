'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHAPTERS } from '@/lib/constants';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  // Listen for Escape key to dismiss overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleChapterClick = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Index Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#050508]/90 backdrop-blur-2xl flex flex-col justify-between p-8 sm:p-14 overflow-y-auto"
        >
          {/* Overlay Top Bar */}
          <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
            <span className="font-mono text-xs tracking-widest uppercase text-[#8a8a98]">
              CONSCIOUSNESS INDEX // 11 HORIZONS
            </span>
            <button
              onClick={onClose}
              aria-label="Close Index"
              className="group px-4 py-2 rounded-full border border-white/20 hover:border-white/40 text-xs font-mono tracking-widest text-[#ededf0] transition-colors cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>

          {/* Chapter Navigation Grid */}
          <nav className="my-auto w-full max-w-4xl mx-auto py-12">
            <ul className="flex flex-col gap-3 sm:gap-4 list-none">
              {CHAPTERS.map((chapter, idx) => (
                <motion.li
                  key={chapter.id}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => handleChapterClick(chapter.id)}
                    className="group w-full flex items-center justify-between py-2 sm:py-3 border-b border-white/5 hover:border-violet-500/40 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 sm:gap-8">
                      <span className="font-mono text-xs sm:text-sm text-[#8b5cf6] font-semibold">
                        {chapter.index}
                      </span>
                      <span className="font-display text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#8a8a98] group-hover:text-[#ededf0] group-hover:translate-x-2 transition-all duration-300">
                        {chapter.label}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] text-[#4f4f60] group-hover:text-violet-300 hidden md:inline transition-colors tracking-widest uppercase">
                      ENTER →
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Overlay Footer Note */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between text-xs font-mono text-[#4f4f60] tracking-widest">
            <span>INSIDE THE MIND</span>
            <span>SELECT A FREQUENCY TO TELEPORT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}