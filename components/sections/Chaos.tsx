'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

interface ChaosFragment {
  id: string;
  text: string;
  x: number;
  y: number;
  rotate: number;
  color: string;
  border: string;
}

const CHAOS_FRAGMENTS: ChaosFragment[] = [
  { id: 'c1', text: 'WHY?', x: -75, y: -45, rotate: -14, color: 'text-white', border: 'border-white/30' },
  { id: 'c2', text: 'RECOLLECTION', x: 65, y: -30, rotate: 18, color: 'text-violet-400', border: 'border-violet-500/30' },
  { id: 'c3', text: 'WHAT IF', x: -55, y: 35, rotate: 10, color: 'text-pink-400', border: 'border-pink-500/30' },
  { id: 'c4', text: 'DISCORDANCE', x: 70, y: 40, rotate: -18, color: 'text-rose-400', border: 'border-rose-500/30' },
];

function ChaosFragmentItem({
  frag,
  spread,
  multiplier,
}: {
  frag: ChaosFragment;
  spread: MotionValue<number>;
  multiplier: number;
}) {
  const x = useTransform(spread, (s) => frag.x * s * multiplier);
  const y = useTransform(spread, (s) => frag.y * s * multiplier);

  return (
    <motion.div
      style={{
        x,
        y,
        rotate: frag.rotate,
      }}
      whileHover={{ scale: 1.18, rotate: frag.rotate * 1.5, zIndex: 30 }}
      className={`absolute px-4 py-2 rounded-2xl glass-organic border ${frag.border} shadow-2xl cursor-pointer will-change-transform pointer-events-auto`}
    >
      <span className={`font-display font-bold text-lg sm:text-2xl ${frag.color} tracking-tight select-none`}>
        {frag.text}
      </span>
    </motion.div>
  );
}

export function Chaos() {
  const [entropyLevel, setEntropyLevel] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const spread = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.5, 1.2, 0.7]);

  return (
    <section
      id="chaos"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>06</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">CHAOS // ENTROPIC SURGE</span>
          </div>
          <span className="font-mono text-[10px] text-rose-400 hidden sm:inline">
            COGNITIVE OVERLOAD // ACTIVE DISRUPTION
          </span>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Narrative Block */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
              <KineticScramble text="THOUGHTS" /><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-violet-400">
                <KineticScramble text="DON'T ALWAYS" />
              </span><br />
              <KineticScramble text="ARRIVE IN ORDER." />
            </h2>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Synaptic crossfire and discordant echoes. The mind fractures into overlapping inquiries before finding quiet resolution.
            </p>

            {/* Interactive Entropy Modulator */}
            <div className="flex items-center gap-3 font-mono text-[10px]">
              <span className="text-[#8a8a98]">ENTROPY VECTOR:</span>
              <div className="flex gap-2">
                {[
                  { level: 0.6, label: 'DAMPEN [0.6x]' },
                  { level: 1.0, label: 'NOMINAL [1.0x]' },
                  { level: 1.4, label: 'TURBULENT [1.4x]' },
                ].map((item) => (
                  <button
                    key={item.level}
                    type="button"
                    onClick={() => setEntropyLevel(item.level)}
                    className={`px-3 py-1.5 rounded-xl border text-[9px] font-mono cursor-pointer transition-all ${
                      entropyLevel === item.level
                        ? 'bg-rose-950/60 border-rose-400 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.4)]'
                        : 'bg-white/[0.02] border-white/10 text-[#8a8a98] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Telemetry Card */}
            <div className="p-4 rounded-3xl glass-organic border border-rose-500/20 max-w-md flex items-center justify-between font-mono text-[10px]">
              <span className="text-rose-300">ENTROPY FACTOR: {(0.94 * entropyLevel).toFixed(2)}</span>
              <span className="text-white/60">SYNAPSE COLLISION: {entropyLevel > 1 ? 'INTENSE' : 'TRUE'}</span>
            </div>
          </div>

          {/* Right Kinetic Fragment Scatter with Hover Mechanics */}
          <div className="lg:col-span-5 relative h-72 flex items-center justify-center rounded-3xl glass-interactive p-6">
            <div className="absolute top-4 left-4 font-mono text-[9px] text-[#8a8a98]">
              DISPERSION FIELD // HOVER TO EXAMINE
            </div>
            {CHAOS_FRAGMENTS.map((frag) => (
              <ChaosFragmentItem 
                key={frag.id} 
                frag={frag} 
                spread={spread} 
                multiplier={entropyLevel} 
              />
            ))}
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>ENTROPY // PEAK</span>
          <span>SYSTEM STATE: TURBULENT</span>
        </div>
      </div>
    </section>
  );
}