'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticScramble } from '@/components/ui/KineticScramble';

export function SectionWorld() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const titleX = useTransform(scrollYProgress, [0.1, 0.4], [-40, 0]);

  const subOpacity = useTransform(scrollYProgress, [0.25, 0.55], [0, 1]);
  const descOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  const descY = useTransform(scrollYProgress, [0.4, 0.65], [20, 0]);

  // Expanding field indicator
  const fieldWidth = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%']);
  const radiusOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  return (
    <section
      id="beyond-world"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>04</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">WORLD // FIELD EXPANDING</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300 hidden sm:inline tracking-widest">
            RADIUS / ∞
          </span>
        </div>

        {/* Grid — huge title on left, expanding field visual on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left: Oversized editorial title */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-[10px] tracking-ultra-wide text-[#4f4f60] uppercase">
              04 / WORLD
            </span>

            <motion.div style={{ opacity: titleOpacity, x: titleX }}>
              <h2 className="font-display text-fluid-hero font-bold text-[#ededf0] tracking-tight">
                <KineticScramble text="BEYOND" />
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-white to-cyan-200">
                  <KineticScramble text="THE SELF." />
                </span>
              </h2>
            </motion.div>

            <motion.p
              style={{ opacity: subOpacity }}
              className="font-display text-fluid-section font-light text-[#4f4f60] tracking-tight"
            >
              THE WORLD BEGINS
              <br />
              WHERE WE END.
            </motion.p>

            <motion.div style={{ opacity: descOpacity, y: descY }} className="max-w-xs flex flex-col gap-3 mt-1">
              <p className="text-fluid-body text-[#8a8a98] font-light leading-relaxed">
                Every thought leaves a trace.
                <br />
                Every action reaches beyond its origin.
              </p>
            </motion.div>
          </div>

          {/* Right: Expanding radius indicator */}
          <motion.div
            style={{ opacity: radiusOpacity }}
            className="lg:col-span-5 flex flex-col gap-6 items-center lg:items-start"
          >
            <div className="w-full max-w-xs flex flex-col gap-4">
              {/* Expanding progress bars — representing spreading field */}
              {[
                { label: 'THOUGHT', color: 'bg-violet-400' },
                { label: 'FEELING', color: 'bg-cyan-400' },
                { label: 'ACTION', color: 'bg-white' },
                { label: 'WORLD', color: 'bg-emerald-400' },
              ].map((item, i) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between font-mono text-[8px] text-[#4f4f60] tracking-widest">
                    <span>{item.label}</span>
                    <span>EXPANDING</span>
                  </div>
                  <div className="h-px bg-white/5 w-full relative overflow-hidden rounded-full">
                    <motion.div
                      style={{ width: fieldWidth }}
                      transition={{ delay: i * 0.1 }}
                      className={`h-full ${item.color} opacity-60 rounded-full`}
                    />
                  </div>
                </div>
              ))}

              <div className="font-mono text-[9px] text-[#4f4f60] tracking-widest pt-2 border-t border-white/5">
                POINTS / CONNECTED: ∞
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>BEYOND THE MIND // 04</span>
          <span>FIELD / EXPANDING</span>
        </div>
      </div>
    </section>
  );
}
