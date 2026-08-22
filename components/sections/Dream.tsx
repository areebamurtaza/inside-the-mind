'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticScramble } from '@/components/ui/KineticScramble';


const DREAM_REGIMES = [
  { id: 'hypnagogia', label: 'HYPNAGOGIA', hz: '7.5 Hz', desc: 'Threshold between wakefulness and dream architecture' },
  { id: 'rem', label: 'DEEP REM', hz: '4.5 Hz', desc: 'Subconscious sensory synthesis and gravity suspension' },
  { id: 'lucid', label: 'LUCID HORIZON', hz: '40 Hz Gamma', desc: 'Conscious metacognition within the unconstrained dream realm' },
];

export function Dream() {
  const [activeRegime, setActiveRegime] = useState(DREAM_REGIMES[1]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ambientY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="dream"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>05</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">DREAM // SUBCONSCIOUS DRIFT</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300 hidden sm:inline">
            REM FREQUENCY // {activeRegime.hz}
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Atmospheric Readout & Nebulae */}
          <div className="lg:col-span-5 relative h-72 flex flex-col justify-between p-6 rounded-3xl glass-interactive overflow-hidden shadow-2xl group">
            <motion.div
              style={{ y: ambientY }}
              className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-violet-600/30 blur-3xl pointer-events-none group-hover:bg-violet-500/40 transition-colors"
            />
            
            {/* Animated Floating Dream Motes */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`mote-${i}`}
                  animate={{
                    y: [-10, 20, -10],
                    x: [-15, 15, -15],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.8, 1.3, 0.8],
                  }}
                  transition={{
                    duration: 4 + i * 1.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.7,
                  }}
                  className="absolute w-2 h-2 rounded-full bg-white/80 blur-[1px] shadow-[0_0_10px_#ffffff]"
                  style={{
                    top: `${20 + i * 12}%`,
                    left: `${25 + (i * 17) % 60}%`,
                  }}
                />
              ))}
            </div>

            <div className="flex justify-between items-center font-mono text-[9px] text-[#8a8a98] z-10">
              <span className="text-white font-semibold">STATE: {activeRegime.label}</span>
              <span className="text-violet-300 font-semibold">{activeRegime.hz}</span>
            </div>

            <div className="my-auto z-10 space-y-1.5">
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white/60">
                UNBOUNDED
              </span>
              <p className="font-mono text-[10px] text-[#8a8a98] leading-relaxed">
                {activeRegime.desc}
              </p>
            </div>

            <div className="flex justify-between font-mono text-[9px] text-[#4f4f60] z-10">
              <span>ALPHA: DORMANT</span>
              <span className="text-violet-400 font-semibold">THETA: DOMINANT</span>
            </div>
          </div>

          {/* Right Bold Typography & Interactive Regimes */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
                <KineticScramble text="WHEN THE WORLD" /><br />
                <span className="text-[#8a8a98]"><KineticScramble text="GOES QUIET," /></span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-white to-cyan-300">
                  <KineticScramble text="THE MIND DOESN'T." />
                </span>
              </h2>
            </motion.div>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Where gravity loosens and the subconscious weaves unwritten realities. Linear time dissolves into spatial impressions.
            </p>

            {/* Interactive Regime Selector */}
            <div className="flex flex-wrap gap-2.5">
              {DREAM_REGIMES.map((regime) => {
                const isActive = activeRegime.id === regime.id;
                return (
                  <button
                    key={regime.id}
                    type="button"
                    onClick={() => setActiveRegime(regime)}
                    className={`px-3.5 py-2 rounded-2xl border transition-all text-left font-mono text-[9px] cursor-pointer ${
                      isActive 
                        ? 'bg-violet-950/50 border-violet-400 text-violet-200 shadow-[0_0_15px_rgba(139,92,246,0.4)]' 
                        : 'bg-white/[0.02] border-white/10 text-[#8a8a98] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="font-bold">{regime.label}</div>
                    <div className="text-[8px] text-white/50">{regime.hz}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>ATMOSPHERE // ETHEREAL</span>
          <span>NEURAL ENTANGLEMENT: HIGH</span>
        </div>
      </div>
    </section>
  );
}
