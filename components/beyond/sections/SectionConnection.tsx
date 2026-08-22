'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

// Words that assemble line by line to convey the CONNECTION concept
const FRAGMENTS = [
  { text: 'A THOUGHT', delay: 0 },
  { text: 'BECOMES A SIGNAL.', delay: 0.08 },
  { text: 'A SIGNAL', delay: 0.16 },
  { text: 'REACHES ANOTHER LIFE.', delay: 0.24 },
];



function Fragment({ text, delay, progress }: { text: string; delay: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [delay, delay + 0.2], [0, 1]);
  const y = useTransform(progress, [delay, delay + 0.2], [18, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="block font-mono text-xs sm:text-sm tracking-widest text-[#8a8a98] uppercase"
    >
      {text}
    </motion.span>
  );
}

export function SectionConnection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.4], [40, 0]);
  const fragProgress = useTransform(scrollYProgress, [0.3, 0.9], [0, 1]);

  // Network visual panel
  const panelOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const panelY = useTransform(scrollYProgress, [0.2, 0.5], [30, 0]);

  return (
    <section
      id="beyond-connection"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>03</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">CONNECTION // NETWORK FORMING</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 hidden sm:inline tracking-widest">
            NODES / ACTIVE
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left: Network status panel */}
          <motion.div
            style={{ opacity: panelOpacity, y: panelY }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* Minimal network diagram made of pure CSS/borders */}
            <div className="relative w-full h-48 glass-organic rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-4 font-mono text-[9px] text-[#4f4f60] tracking-widest top-4 left-4">
                NETWORK TOPOLOGY // LIVE
              </div>

              {/* CSS dot grid suggesting a network */}
              {[
                { x: '30%', y: '40%', glow: 'bg-white' },
                { x: '55%', y: '30%', glow: 'bg-cyan-300' },
                { x: '70%', y: '55%', glow: 'bg-white' },
                { x: '40%', y: '65%', glow: 'bg-violet-300' },
                { x: '60%', y: '70%', glow: 'bg-white' },
              ].map((dot, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 2.5 + i * 0.6, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
                  className={`absolute w-2 h-2 rounded-full ${dot.glow} shadow-[0_0_8px_currentColor]`}
                  style={{ left: dot.x, top: dot.y }}
                />
              ))}

              {/* SVG connection lines between the dots */}
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none opacity-30">
                <line x1="30%" y1="40%" x2="55%" y2="30%" stroke="rgba(200,210,230,0.6)" strokeWidth="0.5" />
                <line x1="55%" y1="30%" x2="70%" y2="55%" stroke="rgba(200,210,230,0.6)" strokeWidth="0.5" />
                <line x1="70%" y1="55%" x2="60%" y2="70%" stroke="rgba(200,210,230,0.6)" strokeWidth="0.5" />
                <line x1="40%" y1="65%" x2="60%" y2="70%" stroke="rgba(200,210,230,0.6)" strokeWidth="0.5" />
                <line x1="30%" y1="40%" x2="40%" y2="65%" stroke="rgba(200,210,230,0.6)" strokeWidth="0.5" />
              </svg>

              <div className="absolute bottom-4 right-4 font-mono text-[8px] text-emerald-400 tracking-widest">
                CONNECTIONS: FORMING
              </div>
            </div>
          </motion.div>

          {/* Right: Title + assembling fragments */}
          <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-8 lg:border-l border-white/10">
            <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
              03 / CONNECTION
            </span>

            <motion.div style={{ opacity: titleOpacity, y: titleY }}>
              <h2 className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight">
                <KineticScramble text="NOT" />
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-200 to-white">
                  <KineticScramble text="ALONE." />
                </span>
              </h2>
            </motion.div>

            <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed max-w-xs">
              Nothing exists completely alone.
            </p>

            {/* Assembling text fragments */}
            <div className="flex flex-col gap-1.5 mt-2 pl-3 border-l border-white/10">
              {FRAGMENTS.map((frag) => (
                <Fragment key={frag.text} text={frag.text} delay={frag.delay} progress={fragProgress} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 03</span>
          <span>LATTICE / SELF-ORGANIZING</span>
        </div>
      </div>
    </section>
  );
}
