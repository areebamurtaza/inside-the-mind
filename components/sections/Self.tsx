'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

const CONSCIOUSNESS_FACETS = [
  { id: 'thought', label: 'THOUGHT', freq: '420 THz', color: 'border-violet-400/50 text-violet-300', glow: 'shadow-[0_0_15px_rgba(139,92,246,0.5)]', desc: 'Raw computational potential' },
  { id: 'memory', label: 'MEMORY', freq: '44.1 kHz', color: 'border-purple-400/50 text-purple-300', glow: 'shadow-[0_0_15px_rgba(192,132,252,0.5)]', desc: 'Temporal archive & identity' },
  { id: 'emotion', label: 'EMOTION', freq: '120 Hz', color: 'border-pink-400/50 text-pink-300', glow: 'shadow-[0_0_15px_rgba(244,114,182,0.5)]', desc: 'Affective valence & warmth' },
  { id: 'dream', label: 'DREAM', freq: '4.5 Hz', color: 'border-cyan-400/50 text-cyan-300', glow: 'shadow-[0_0_15px_rgba(56,189,248,0.5)]', desc: 'Subconscious synthesis' },
];

export function Self() {
  const [activeFacet, setActiveFacet] = useState(CONSCIOUSNESS_FACETS[0]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      id="self"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>08</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">SELF // CONVERGENT CORE</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300 hidden sm:inline">
            SYNTHESIS STATE // {activeFacet.label} ACTIVE
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Narrative & Facets */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Interactive Consciousness Facet Chips */}
            <div className="flex flex-wrap gap-2.5">
              {CONSCIOUSNESS_FACETS.map((facet) => {
                const isActive = activeFacet.id === facet.id;
                return (
                  <button
                    key={facet.id}
                    type="button"
                    onClick={() => setActiveFacet(facet)}
                    className={`px-4 py-1.5 rounded-full border transition-all flex items-center gap-2 font-mono text-[9px] cursor-pointer ${
                      isActive 
                        ? `bg-white/[0.08] ${facet.color} ${facet.glow}` 
                        : 'bg-white/[0.02] border-white/10 text-[#8a8a98] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="font-bold">{facet.label}</span>
                    <span className="opacity-40">|</span>
                    <span className="opacity-70">{facet.freq}</span>
                  </button>
                );
              })}
            </div>

            <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
              <KineticScramble text="ALL OF IT," /><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-white to-cyan-300">
                <KineticScramble text="INSIDE ONE" />
              </span><br />
              <KineticScramble text="MIND." />
            </h2>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Not isolated fragments, but an indivisible continuum. Every memory and emotion woven into a singular observer.
            </p>

            <div className="p-4 rounded-3xl glass-organic border border-white/10 max-w-md flex justify-between items-center font-mono text-[10px]">
              <div>
                <span className="text-white font-semibold">{activeFacet.label}:</span>{' '}
                <span className="text-[#8a8a98]">{activeFacet.desc}</span>
              </div>
              <span className="text-emerald-400 font-bold ml-2 shrink-0">CONVERGED</span>
            </div>
          </div>

          {/* Right Synthesis Orbital Visualizer */}
          <div className="lg:col-span-5 relative h-72 flex items-center justify-center">
            {/* Concentric Orbit Rings */}
            <motion.div
              style={{ rotate: ringRotate }}
              className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/20 flex items-center justify-center pointer-events-none"
            >
              <div className="absolute top-0 w-3 h-3 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa]" />
              <div className="absolute bottom-0 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#38bdf8]" />
              <div className="absolute left-0 w-3 h-3 rounded-full bg-pink-400 shadow-[0_0_12px_#f472b6]" />
            </motion.div>

            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="w-40 h-40 rounded-full border border-dashed border-purple-400/40 flex items-center justify-center"
            >
              <div className="w-24 h-24 rounded-full glass-interactive flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                <div className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_16px_#ffffff] animate-ping" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>IDENTITY MATRIX // CONVERGED</span>
          <span>SYSTEM COHERENCE: 1.00</span>
        </div>
      </div>
    </section>
  );
}