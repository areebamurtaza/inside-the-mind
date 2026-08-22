'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

export function SectionPerception() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const line1Opacity = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);
  const line1X = useTransform(scrollYProgress, [0.1, 0.4], [-30, 0]);
  const line2Opacity = useTransform(scrollYProgress, [0.2, 0.45], [0, 1]);
  const line2X = useTransform(scrollYProgress, [0.2, 0.5], [30, 0]);
  const descOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const descY = useTransform(scrollYProgress, [0.35, 0.6], [20, 0]);

  return (
    <section
      id="beyond-perception"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>02</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">PERCEPTION // SIGNAL RECEIVED</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-300 hidden sm:inline tracking-widest">
            FIELD / RESPONDING
          </span>
        </div>

        {/* Asymmetrical Grid — orb left, giant text right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left: negative space / orb territory */}
          <div className="lg:col-span-5 h-64 lg:h-auto" />

          {/* Right: split-scale typography */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:pl-8 lg:border-l border-white/10">
            <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
              02 / PERCEPTION
            </span>

            {/* Two-part title with different scales */}
            <div className="flex flex-col gap-1">
              <motion.h2
                style={{ opacity: line1Opacity, x: line1X }}
                className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight"
              >
                <KineticScramble text="WE SEE" />
              </motion.h2>
              <motion.h3
                style={{ opacity: line2Opacity, x: line2X }}
                className="font-display text-fluid-section font-light text-[#8a8a98] tracking-tight"
              >
                <KineticScramble text="WHAT WE PERCEIVE." />
              </motion.h3>
            </div>

            <motion.div style={{ opacity: descOpacity, y: descY }} className="max-w-sm flex flex-col gap-4 mt-2">
              <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed">
                The world does not arrive unchanged.
                <br />
                It passes through us first.
              </p>

              {/* Telemetry indicators */}
              <div className="flex items-center gap-4 font-mono text-[9px] text-[#4f4f60] tracking-widest">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-cyan-400">SIGNAL / RECEIVED</span>
                </div>
                <span className="text-[#2a2a3a]">|</span>
                <span>FILTER / ACTIVE</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 02</span>
          <span>WAVE FUNCTION / INITIALIZING</span>
        </div>
      </div>
    </section>
  );
}
