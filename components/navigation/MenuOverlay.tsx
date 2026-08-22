'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePathname } from 'next/navigation';
import { CHAPTERS, BEYOND_CHAPTERS } from '@/lib/constants';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const pathname = usePathname();
  const isBeyond = pathname === '/beyond';
  
  const activeChapters = isBeyond ? BEYOND_CHAPTERS : CHAPTERS;
  const indexTitle = isBeyond ? 'BEYOND THE MIND // 06 HORIZONS' : 'CONSCIOUSNESS INDEX // 11 HORIZONS';
  const footerText = isBeyond ? 'BEYOND THE MIND' : 'INSIDE THE MIND';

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
    // Use setTimeout to allow the overlay to close before scrolling
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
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
            <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-[#8a8a98]">
              {indexTitle}
            </span>
            <button
              onClick={onClose}
              aria-label="Close Index"
              className="group px-4 py-2 rounded-full border border-white/20 hover:border-white/40 text-[10px] sm:text-xs font-mono tracking-widest text-[#ededf0] transition-colors cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>

          {/* Chapter Navigation Grid - Restyled to be highly editorial and precise */}
          <nav className="my-auto w-full max-w-4xl mx-auto py-12">
            <ul className="flex flex-col gap-3 sm:gap-4 list-none">
              {activeChapters.map((chapter, idx) => (
                <motion.li
                  key={chapter.id}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => handleChapterClick(chapter.id)}
                    className="group w-full flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 border-b border-white/5 hover:border-violet-500/40 text-left transition-colors cursor-pointer gap-2"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-12 w-full">
                      <span className="font-mono text-[10px] sm:text-xs text-[#8b5cf6] font-semibold mt-0.5 sm:mt-0">
                        {chapter.index}
                      </span>
                      
                      <div className="flex flex-col gap-1.5 w-full">
                        <span className="font-mono text-sm sm:text-base tracking-[0.2em] text-[#8a8a98] group-hover:text-white group-hover:translate-x-2 transition-all duration-300 uppercase">
                          {chapter.label}
                        </span>
                        <span className="font-sans text-[10px] sm:text-xs text-[#4f4f60] group-hover:text-violet-200 transition-colors">
                          {chapter.title}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] text-[#4f4f60] group-hover:text-violet-300 hidden md:inline transition-colors tracking-widest uppercase flex-shrink-0">
                      ENTER →
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Overlay Footer Note */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between text-[10px] sm:text-xs font-mono text-[#4f4f60] tracking-widest">
            <span>{footerText}</span>
            <span className="hidden sm:inline">SELECT A FREQUENCY TO TELEPORT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}