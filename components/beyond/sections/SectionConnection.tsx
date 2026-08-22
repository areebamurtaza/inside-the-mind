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
          {/* Left: Orb territory / Negative Space */}
          <motion.div
            style={{ opacity: panelOpacity, y: panelY }}
            className="lg:col-span-5 flex flex-col items-start justify-center h-48"
          >
            <div className="flex flex-col gap-2 font-mono text-[9px] text-[#4f4f60] tracking-widest uppercase">
              <span>LATTICE STRUCTURAL INTEGRITY // 100%</span>
              <span className="text-emerald-400">GEOMETRY: LOCKED</span>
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
