'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

export function Silence() {
  const [isCalibrated, setIsCalibrated] = useState(false);

  return (
    <section
      id="silence"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden bg-void"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>07</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">SILENCE // ZERO HORIZON</span>
          </div>
          <span className="font-mono text-[10px] text-white/50 hidden sm:inline">
            SYSTEM STATE: ABSOLUTE STILLNESS
          </span>
        </div>

        {/* 12-Column Stark Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Aligned Minimal Statement */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-[10px] tracking-ultra-wide uppercase text-[#8a8a98] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              AND SOMETIMES...
            </span>

            <motion.h2
              initial={{ opacity: 0, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-fluid-section font-light text-[#ededf0]"
            >
              <KineticScramble text="THE MIND IS QUIET." />
            </motion.h2>

            <p className="max-w-sm text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              The cessation of inner chatter. Absolute stillness before thought regenerates.
            </p>

            <button
              type="button"
              onClick={() => setIsCalibrated((prev) => !prev)}
              className="px-4 py-2 rounded-2xl glass-interactive border border-white/15 w-fit font-mono text-[9px] text-[#ededf0] flex items-center gap-2 cursor-pointer"
            >
              <span className={`w-2 h-2 rounded-full ${isCalibrated ? 'bg-emerald-400 animate-ping' : 'bg-white/40'}`} />
              <span>{isCalibrated ? 'STILLNESS LOCK: ACTIVE' : 'CALIBRATE QUIETUDE [CLICK]'}</span>
            </button>
          </div>

          {/* Right Pulsating Stillness Point & Breath Cycle */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl glass-organic min-h-[220px]">
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 2.2, 1],
                  opacity: [0.1, 0.5, 0.1],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-full bg-white/10 blur-md absolute"
              />
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-full border border-white/30 absolute"
              />
              <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_18px_#ffffff]" />
            </div>

            <span className="font-mono text-[9px] text-[#8a8a98] mt-8 uppercase tracking-widest">
              BREATH FREQUENCY // 0.12 Hz
            </span>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>NOISE LEVEL // 0.00 dB</span>
          <span>ENTROPY: 0.00</span>
        </div>
      </div>
    </section>
  );
}