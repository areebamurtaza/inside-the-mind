'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { KineticScramble } from '@/components/ui/KineticScramble';


export function Hero() {
  const [activeFrequency, setActiveFrequency] = useState('420 THz');

  return (
    <section 
      id="entry" 
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-visible"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 w-full">
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-[#8a8a98]">
            <span className="text-[#8b5cf6] font-semibold">SYS // 00_HORIZON</span>
            <span className="opacity-30">|</span>
            <span className="hidden sm:inline text-emerald-400 font-mono">LATENCY: 0.04ms [OPTIMAL]</span>
          </div>
          <div className="font-mono text-[10px] tracking-widest text-[#8a8a98] uppercase">
            CONSCIOUSNESS EXP.
          </div>
        </div>

        {/* Asymmetrical Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Headline */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-mono text-[10px] tracking-ultra-wide text-[#8b5cf6] uppercase mb-3 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" />
              00 — ORIGIN STATE
            </motion.span>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <motion.h1
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-fluid-hero font-bold text-[#ededf0]"
              >
                <KineticScramble text="WHAT HAPPENS" /><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#8b5cf6] italic font-light">
                  <KineticScramble text="INSIDE" />
                </span><br />
                <KineticScramble text="A MIND?" />
              </motion.h1>
            </motion.div>
          </div>

          {/* Right Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-4 lg:pl-8 lg:border-l border-white/10"
          >
            <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed">
              A continuous, cinematic journey through thoughts, memories, emotions, and dreams. Nothing simply vanishes — every impulse transforms into the next.
            </p>

            {/* Glowing Interactive Telemetry Card */}
            <motion.div 
              whileHover={{ scale: 1.02, y: -2 }}
              className="p-5 rounded-3xl glass-interactive flex flex-col gap-3 font-mono text-[10px] text-[#4f4f60] cursor-pointer shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl group-hover:bg-violet-500/20 transition-all pointer-events-none" />
              
              <div className="flex flex-wrap justify-between items-center gap-2 text-[#8a8a98]">
                <span className="text-white font-semibold whitespace-nowrap">CORE MATRIX</span>
                <span className="text-[#38bdf8] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 whitespace-nowrap">
                  LIQUID MERCURY
                </span>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 text-[#8a8a98]">
                <span className="whitespace-nowrap">BANDWIDTH</span>
                <span className="text-[#8b5cf6] font-bold whitespace-nowrap">{activeFrequency}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {['120 Hz', '44.1 kHz', '420 THz'].map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setActiveFrequency(freq)}
                    className={`px-3 py-1 rounded-lg text-[9px] font-mono transition-all cursor-pointer whitespace-nowrap ${
                      activeFrequency === freq 
                        ? 'bg-violet-600/30 border border-violet-400 text-white shadow-[0_0_10px_rgba(139,92,246,0.5)]' 
                        : 'bg-white/[0.02] border border-white/10 text-[#8a8a98] hover:text-white'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3.5 w-full">
          <span className="font-mono text-[9px] text-[#4f4f60] tracking-widest uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            SCROLL TO INITIATE JOURNEY
          </span>
          <motion.div 
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="font-mono text-[10px] text-[#8b5cf6] font-semibold flex items-center gap-1.5"
          >
            <span>[ SCROLL</span>
            <span className="text-cyan-400">↓</span>
            <span>]</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
