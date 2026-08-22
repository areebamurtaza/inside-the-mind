'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { KineticScramble } from '@/components/ui/KineticScramble';


const EMOTIONAL_STATES = [
  { id: 'euphoria', label: 'EUPHORIA', valence: '+0.94', arousal: 'EXTREME', color: 'text-pink-400', border: 'border-pink-500/40', glow: 'shadow-[0_0_20px_rgba(244,114,182,0.4)]', waveGradient: 'from-pink-500 via-rose-400 to-amber-300' },
  { id: 'melancholy', label: 'MELANCHOLY', valence: '-0.38', arousal: 'LOW', color: 'text-cyan-400', border: 'border-cyan-500/40', glow: 'shadow-[0_0_20px_rgba(56,189,248,0.4)]', waveGradient: 'from-cyan-500 via-blue-400 to-indigo-500' },
  { id: 'sublime', label: 'SUBLIME', valence: '+0.76', arousal: 'RESONANT', color: 'text-violet-400', border: 'border-violet-500/40', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.4)]', waveGradient: 'from-violet-500 via-purple-400 to-cyan-300' },
];

export function Emotion() {
  const [selectedState, setSelectedState] = useState(EMOTIONAL_STATES[2]);

  return (
    <section
      id="emotion"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>03</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">EMOTION // VISCERAL SURGE</span>
          </div>
          <span className="font-mono text-[10px] text-pink-300 hidden sm:inline">
            AFFECTIVE RESONANCE // {selectedState.label}
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Narrative Block */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
                <KineticScramble text="NOT EVERYTHING" /><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-300">
                  <KineticScramble text="CAN BE" />
                </span><br />
                <KineticScramble text="EXPLAINED." />
              </h2>
            </motion.div>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Some currents are understood long before words assemble. A raw, visceral frequency that pulses beneath conscious articulation.
            </p>

            {/* Interactive Affective State Switches */}
            <div className="flex flex-wrap gap-2.5 mt-2">
              {EMOTIONAL_STATES.map((st) => {
                const isActive = selectedState.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className={`px-4 py-2 rounded-2xl border transition-all text-left font-mono text-[9px] cursor-pointer flex flex-col max-w-full ${
                      isActive 
                        ? `bg-white/[0.08] ${st.border} ${st.glow}` 
                        : 'bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className={`truncate ${isActive ? `${st.color} font-bold` : 'text-[#8a8a98]'}`}>
                      {st.label}
                    </span>
                    <span className="text-white/60 font-mono mt-0.5 truncate">VALENCE: {st.valence}</span>
                  </button>
                );
              })}
            </div>

            {/* Affective Status Banner */}
            <div className="p-3.5 rounded-2xl glass-organic border border-white/10 font-mono text-[10px] text-[#8a8a98] max-w-md flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <span className={`w-2 h-2 rounded-full ${selectedState.id === 'euphoria' ? 'bg-pink-400' : selectedState.id === 'melancholy' ? 'bg-cyan-400' : 'bg-violet-400'} animate-ping`} />
                <span className="whitespace-nowrap">AROUSAL INTENSITY: <strong className="text-white">{selectedState.arousal}</strong></span>
              </div>
              <span className={`ml-auto truncate ${selectedState.color}`}>FREQUENCY TUNED</span>
            </div>
          </div>

          {/* Right Fluid Waveform Visualizer */}
          <div className="lg:col-span-5 relative h-64 rounded-3xl glass-interactive p-6 flex flex-col justify-between overflow-hidden shadow-2xl group">
            <div className="flex justify-between items-center font-mono text-[9px] text-[#8a8a98] z-10">
              <span className="text-white font-semibold">VISCERAL_CURRENT</span>
              <span className={`${selectedState.color} font-semibold`}>HARMONIC: {selectedState.label}</span>
            </div>

            {/* Kinetic Liquid Waves */}
            <div className="space-y-3.5 my-auto z-10">
              <motion.div
                animate={{ scaleY: [1, 2.4, 0.7, 1.8, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className={`h-2 bg-gradient-to-r ${selectedState.waveGradient} rounded-full shadow-[0_0_14px_rgba(244,114,182,0.5)]`}
              />
              <motion.div
                animate={{ scaleY: [1, 0.5, 2, 0.8, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="h-2 bg-gradient-to-r from-violet-500 via-cyan-400 to-transparent rounded-full w-4/5 shadow-[0_0_12px_rgba(139,92,246,0.4)]"
              />
              <motion.div
                animate={{ scaleY: [1, 2.2, 0.6, 1.4, 1] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                className="h-2 bg-gradient-to-r from-cyan-400 via-white to-transparent rounded-full w-3/5 shadow-[0_0_12px_rgba(56,189,248,0.4)]"
              />
            </div>

            <div className="flex justify-between font-mono text-[9px] text-[#4f4f60] z-10">
              <span>SPECTRUM: 0.02 - 120 Hz</span>
              <span className="text-emerald-400">STATE: SUPERPOSITION</span>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>SURGE VECTOR // HIGH FIDELITY</span>
          <span>AFFECT CONTINUUM: NOMINAL</span>
        </div>
      </div>
    </section>
  );
}
