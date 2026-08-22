'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticScramble } from '@/components/ui/KineticScramble';


const TELEMETRY_NODES = [
  { id: 'SYN_01', signal: '98.4%', label: 'FRONTAL_LOBE', info: 'Dopaminergic pathway firing at high coherence' },
  { id: 'SYN_02', signal: '72.1%', label: 'CORTEX_ALPHA', info: 'Attentional gating suppressing background noise' },
  { id: 'SYN_03', signal: '88.9%', label: 'NEURAL_GENESIS', info: 'Unmapped potential coalescing into linguistic structure' },
];

export function Thought() {
  const [activeNode, setActiveNode] = useState(TELEMETRY_NODES[0]);
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const streamScaleX = useTransform(scrollYProgress, [0.1, 0.5, 0.8], [0.2, 1, 0.5]);

  return (
    <section
      id="thought"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>01</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">THOUGHT // GENESIS</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-300 hidden sm:inline">
            IMPULSE EMERGENCE // ACTIVE
          </span>
        </div>

        {/* Asymmetrical Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Text Block */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
                <KineticScramble text="EVERYTHING" /><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-cyan-300 to-white">
                  <KineticScramble text="BEGINS" />
                </span><br />
                <KineticScramble text="SOMEWHERE." />
              </h2>
            </motion.div>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Before an idea becomes a word, it exists only as raw electrical potential—an unmapped conductor pulling structure from the void.
            </p>

            {/* Interactive Synaptic Node Chips */}
            <div className="flex flex-wrap gap-2.5 mt-2">
              {TELEMETRY_NODES.map((node) => {
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNode(node)}
                    className={`px-4 py-2 rounded-2xl border transition-all text-left font-mono text-[9px] cursor-pointer flex flex-col max-w-full ${
                      isActive 
                        ? 'bg-violet-950/40 border-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.4)]' 
                        : 'bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className={`truncate ${isActive ? 'text-violet-300 font-bold' : 'text-[#8a8a98]'}`}>
                      {node.label}
                    </span>
                    <span className="text-[#38bdf8] font-bold mt-0.5 truncate">{node.signal}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Synaptic Telemetry Box */}
            <div className="p-3.5 rounded-2xl glass-organic border border-white/10 font-mono text-[10px] text-[#8a8a98] max-w-md flex flex-wrap items-center justify-between gap-3">
              <span className="text-white/60 line-clamp-2">{activeNode.info}</span>
              <span className="text-violet-400 font-bold ml-auto shrink-0">STABLE</span>
            </div>
          </motion.div>

          {/* Right Synaptic Stream Visualizer */}
          <div className="lg:col-span-5 relative h-60 flex flex-col justify-between p-6 rounded-3xl glass-interactive overflow-hidden group">
            <div className="flex flex-wrap justify-between items-center font-mono text-[9px] text-[#8a8a98] gap-2">
              <span className="whitespace-nowrap">SYNAPSE_VELOCITY</span>
              <span className="text-cyan-300 font-bold whitespace-nowrap">120 m/s</span>
            </div>

            <div className="relative w-full flex items-center justify-center my-auto">
              <motion.div
                style={{ scaleX: streamScaleX }}
                className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#8b5cf6] to-cyan-400"
              />

              <motion.div
                animate={{ x: [-100, 100], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-14 h-2 bg-white rounded-full blur-[2px] shadow-[0_0_16px_#ffffff]"
              />
            </div>

            <div className="flex justify-between font-mono text-[9px] text-[#4f4f60]">
              <span>ACTIVE SYNAPSE: {activeNode.id}</span>
              <span className="text-emerald-400 font-bold">IMPULSE: FIRING</span>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>COGNITIVE MAP // ACTIVE</span>
          <span>SYNAPSE DISCHARGE: 420 THz</span>
        </div>
      </div>
    </section>
  );
}
