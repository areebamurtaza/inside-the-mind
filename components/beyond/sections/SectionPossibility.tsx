'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';
import { useState, useEffect } from 'react';

// Words that cycle through, suggesting endless possibility
const POSSIBILITY_WORDS = ['IMAGINE', 'FORM', 'BECOME', 'CHANGE', 'EXPAND', 'DISSOLVE', 'EMERGE'];

export function SectionPossibility() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.4], [30, 0]);
  const descOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);

  // Subtle scale instability on the title — organic, not glitchy
  const titleScale = useTransform(scrollYProgress, [0.2, 0.5, 0.7, 0.9], [1, 1.02, 0.99, 1]);

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % POSSIBILITY_WORDS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="beyond-possibility"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>05</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">POSSIBILITY // REORGANIZING</span>
          </div>
          <span className="font-mono text-[10px] text-amber-300 hidden sm:inline tracking-widest">
            CERTAINTY / SUSPENDED
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left: Cycling word — the only visual on this side */}
          <div className="lg:col-span-5 flex flex-col items-start justify-center h-64 lg:h-auto">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
                FORMING //
              </span>
              {/* Cycling possibility word */}
              <div className="h-16 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-3xl sm:text-4xl font-bold text-[#8a8a98] tracking-tight"
                  >
                    {POSSIBILITY_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="font-mono text-[9px] text-[#2a2a3a] tracking-widest">
                DISSOLVING...
              </span>
            </div>
          </div>

          {/* Right: Main typography + description */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-8 lg:border-l border-white/10">
            <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
              05 / POSSIBILITY
            </span>

            <motion.div style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}>
              <h2 className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight">
                <KineticScramble text="WHAT" />
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-violet-300">
                  <KineticScramble text="COULD BE." />
                </span>
              </h2>
            </motion.div>

            <motion.div style={{ opacity: descOpacity }} className="max-w-sm flex flex-col gap-3">
              <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed">
                What we imagine gives shape to what we cannot yet see.
              </p>
              <p className="text-fluid-body text-[#4f4f60] font-light leading-relaxed">
                Possibility begins where certainty ends.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 05</span>
          <span>STRUCTURE / UNSTABLE</span>
        </div>
      </div>
    </section>
  );
}
