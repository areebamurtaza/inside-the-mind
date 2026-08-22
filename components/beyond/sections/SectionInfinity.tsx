'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';
import Link from 'next/link';

export function SectionInfinity() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });

  // Title fades in and then out as page collapses
  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.65, 0.8], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.35], [40, 0]);

  const subOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.7, 0.8], [0, 1, 1, 0]);
  const descOpacity = useTransform(scrollYProgress, [0.35, 0.6, 0.7, 0.8], [0, 1, 1, 0]);

  // Final state — the luminous point and "EVERYTHING RETURNS"
  const finalOpacity = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 1]);
  const finalScale = useTransform(scrollYProgress, [0.75, 0.9], [0.6, 1]);

  return (
    <section
      id="beyond-infinity"
      ref={ref}
      className="relative min-h-[120dvh] flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>06</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">INFINITY // NO EDGE</span>
          </div>
          <span className="font-mono text-[10px] text-[#4f4f60] hidden sm:inline tracking-widest">
            EXPANSION / MAXIMUM
          </span>
        </div>

        {/* Main content — almost all centered, vast space around it */}
        <div className="flex flex-col items-center justify-center flex-1 text-center gap-8 py-20">
          {/* Primary typography */}
          <motion.div style={{ opacity: titleOpacity, y: titleY }} className="flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
              06 / INFINITY
            </span>
            <h2 className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight">
              <KineticScramble text="NO EDGE." />
            </h2>
          </motion.div>

          <motion.h3
            style={{ opacity: subOpacity }}
            className="font-display text-fluid-section font-light text-[#4f4f60] tracking-tight"
          >
            ONLY EXPANSION.
          </motion.h3>

          <motion.p
            style={{ opacity: descOpacity }}
            className="max-w-xs text-fluid-body text-[#8a8a98] font-light leading-relaxed"
          >
            What begins within us does not end with us.
          </motion.p>
        </div>

        {/* ── FINAL STATE: Everything Returns ───────────────────────────────── */}
        <motion.div
          style={{ opacity: finalOpacity, scale: finalScale }}
          className="flex flex-col items-center gap-8 pb-8"
        >
          {/* The final luminous point */}
          <div className="relative flex items-center justify-center h-16">
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: 'white',
                boxShadow: '0 0 6px 2px rgba(255,255,255,0.7), 0 0 18px 6px rgba(255,255,255,0.25)',
              }}
            />
            {/* Subtle outer ring */}
            <div
              className="absolute w-8 h-8 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>

          {/* EVERYTHING RETURNS -> BEGIN AGAIN */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mt-6">
            <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#8a8a98] uppercase">
              EVERYTHING RETURNS
            </span>

            {/* Subtle connecting arrow */}
            <span className="hidden sm:block font-mono text-[#4f4f60] tracking-widest text-xs">
              →
            </span>

            {/* Begin Again — the loop back to Inside the Mind */}
            <Link
              href="/"
              className="group relative px-8 py-3.5 rounded-full border border-white/10 bg-[#0a0a0f]/50 backdrop-blur-md flex items-center gap-4 overflow-hidden transition-all duration-500 hover:border-violet-500/50 hover:bg-violet-500/10 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8a8a98] group-hover:text-white transition-colors font-medium">
                BEGIN AGAIN
              </span>
              <span className="text-violet-400/70 group-hover:text-violet-300 group-hover:rotate-180 transition-all duration-700 text-xs">
                ↻
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 06</span>
          <span>CYCLE / COMPLETE</span>
        </div>
      </div>
    </section>
  );
}
