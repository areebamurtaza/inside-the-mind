'use client';

import { motion } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

export function EndExperience() {
  const handleBeginAgain = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="end"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>10</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">END // REBIRTH CYCLE</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300 hidden sm:inline">
            CYCLE 01 COMPLETE // RECURSION READY
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Narrative Conclusion */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
              <KineticScramble text="YOU MADE IT" /><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-cyan-300">
                <KineticScramble text="THIS FAR." />
              </span>
            </h2>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Or perhaps you&apos;ve only just begun to understand the architecture of consciousness. The loop is continuous.
            </p>
          </div>

          {/* Right Rebirth Action Trigger */}
          <div className="lg:col-span-5 flex items-center justify-start lg:justify-end">
            <motion.button
              onClick={handleBeginAgain}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="group relative w-40 h-40 sm:w-48 sm:h-48 rounded-full glass-interactive flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:border-violet-400/80 shadow-[0_0_40px_rgba(139,92,246,0.3)]"
            >
              <div 
                className="absolute inset-0 rounded-full border border-dashed border-violet-400/40 group-hover:animate-spin pointer-events-none" 
                style={{ animationDuration: '8s' }} 
              />
              <span className="text-2xl sm:text-3xl text-violet-300 transition-transform duration-300 group-hover:-rotate-90 group-hover:scale-110">
                ↻
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#ededf0] font-semibold">
                BEGIN AGAIN
              </span>
            </motion.button>
          </div>
        </div>

        {/* Semantic Global Footer */}
        <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-white/10 text-[10px] text-[#4f4f60] font-mono tracking-widest">
          <span>INSIDE THE MIND © 2026</span>
          <span>NEXT.JS // MOTION.DEV // TAILWIND</span>
        </footer>
      </div>
    </section>
  );
}