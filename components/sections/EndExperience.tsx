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
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 py-3.5 rounded-full border border-white/10 bg-[#0a0a0f]/50 backdrop-blur-md flex items-center gap-4 overflow-hidden transition-all duration-500 hover:border-violet-500/50 hover:bg-violet-500/10 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8a8a98] group-hover:text-white transition-colors font-medium">
                BEGIN AGAIN
              </span>
              <span className="text-violet-400/70 group-hover:text-violet-300 group-hover:rotate-180 transition-all duration-700 text-xs">
                ↻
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