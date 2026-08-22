'use client';

import { useState } from 'react';
import { KineticScramble } from '@/components/ui/KineticScramble';

const INQUIRY_LENSES = [
  { id: 'qualia', name: 'QUALIA', quote: 'The raw subjective feeling of redness, pain, and joy that equations cannot synthesize.' },
  { id: 'emergence', name: 'EMERGENCE', quote: 'Complexity giving birth to self-reflection when networks reach critical density.' },
  { id: 'finitude', name: 'FINITUDE', quote: 'Knowing one’s own mortality turns fleeting moments into profound meaning.' },
];

export function TheQuestion() {
  const [activeLens, setActiveLens] = useState(INQUIRY_LENSES[0]);

  return (
    <section
      id="question"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden bg-void"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>09</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">THE QUESTION // HORIZON</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-300 hidden sm:inline">
            ONTOLOGICAL INQUIRY // QUALIA RESIDUE
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Premise */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-mono text-[10px] tracking-ultra-wide uppercase text-[#8b5cf6]">
              HYPOTHESIS // SYNTHETIC COGNITION
            </span>
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-[#8a8a98] tracking-tight">
              <KineticScramble text="IF A MACHINE" /><br />
              <KineticScramble text="CAN THINK..." />
            </h3>
            <p className="text-fluid-body text-[#8a8a98] font-light max-w-sm leading-relaxed">
              When silicon mirrors synapse, where does biological uniqueness reside?
            </p>

            {/* Interactive Lenses */}
            <div className="flex flex-wrap gap-2 pt-2">
              {INQUIRY_LENSES.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(lens)}
                  className={`px-3 py-1 rounded-xl border text-[9px] font-mono cursor-pointer transition-all ${
                    activeLens.id === lens.id
                      ? 'bg-violet-900/40 border-violet-400 text-violet-300 shadow-[0_0_12px_rgba(139,92,246,0.4)]'
                      : 'bg-white/[0.02] border-white/10 text-[#8a8a98] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {lens.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Climax Statement */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-8 lg:border-l border-white/10">
            <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
              <KineticScramble text="WHAT MAKES" /><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-white to-cyan-200">
                <KineticScramble text="US HUMAN?" />
              </span>
            </h2>

            <div className="p-5 rounded-3xl glass-interactive flex flex-col gap-2 font-mono text-[10px] text-[#8a8a98] max-w-md shadow-2xl">
              <div className="flex justify-between items-center text-white font-semibold">
                <span>{`${activeLens.name} // PERSPECTIVE`}</span>
                <span className="text-[#8b5cf6]">BEYOND COMPUTATION</span>
              </div>
              <p className="font-sans text-xs text-white/80 font-light italic leading-relaxed pt-1">
                &ldquo;{activeLens.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>PHILOSOPHICAL STATE // OPEN</span>
          <span>PARADOX DETECTED: 0.00</span>
        </div>
      </div>
    </section>
  );
}