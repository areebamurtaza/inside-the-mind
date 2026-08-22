'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

export function SectionSelf() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const labelY = useTransform(scrollYProgress, [0, 0.4], [30, 0]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.45], [50, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);
  const descY = useTransform(scrollYProgress, [0.15, 0.55], [30, 0]);
  const descOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  return (
    <section
      id="beyond-self"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>01</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">SELF // ORIGIN STATE</span>
          </div>
          <span className="font-mono text-[10px] text-[#4f4f60] hidden sm:inline tracking-widest">
            CORE STATE / ISOLATED
          </span>
        </div>

        {/* Asymmetrical Grid — text left, orb dominates center/right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.span
              style={{ opacity: labelOpacity, y: labelY }}
              className="font-mono text-[10px] tracking-ultra-wide text-[#8b5cf6] uppercase flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              ORIGIN / 001
            </motion.span>

            <motion.div style={{ opacity: titleOpacity, y: titleY }}>
              <h1 className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight">
                <KineticScramble text="ONE" />
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-white/50 italic font-light">
                  <KineticScramble text="POINT." />
                </span>
              </h1>
            </motion.div>

            <motion.div style={{ opacity: descOpacity, y: descY }} className="max-w-xs flex flex-col gap-3">
              <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed">
                Everything begins with a point.
                <br />
                Before connection, there is only the self.
              </p>
              <div className="flex items-center gap-3 font-mono text-[9px] text-[#4f4f60] tracking-widest pt-2 border-t border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                FIELD / DORMANT
              </div>
            </motion.div>
          </div>

          {/* Right: Intentional negative space — the orb fills this conceptually */}
          <div className="lg:col-span-6 h-64 lg:h-auto" />
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 01</span>
          <span>NETWORK / INACTIVE</span>
        </div>
      </div>
    </section>
  );
}
