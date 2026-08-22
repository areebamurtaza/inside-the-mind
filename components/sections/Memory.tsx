'use client';

import { KineticScramble } from '@/components/ui/KineticScramble';
import { CardArcCarousel } from '@/components/ui/CardArcCarousel';
import { motion } from 'framer-motion';

export function Memory() {
  return (
    <section
      id="memory"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>02</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">MEMORY // RECALL MATRIX</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300 hidden sm:inline">
            3D ARC ARCHIVE // 5 RECONSTRUCTED ECHOES
          </span>
        </div>

        {/* Header & 3D Arc Showcase */}
        <div className="flex flex-col gap-6 my-auto w-full py-6">
          {/* Narrative Headline */}
          <div className="flex flex-col gap-3 max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
                <KineticScramble text="WE ARE MADE" /><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-[#8b5cf6]">
                  <KineticScramble text="OF WHAT WE" />
                </span><br />
                <KineticScramble text="REMEMBER." />
              </h2>
            </motion.div>

            <p className="text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              Faces, voices, textures, and landscapes. Drag or click the 3D memory arc below to inspect latent neural traces.
            </p>
          </div>

          {/* 3D Arc Carousel Centerpiece */}
          <div className="w-full">
            <CardArcCarousel />
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>ARCHIVE STATUS // 3D ARC ACTIVE</span>
          <span>INDEX: TEMPORAL_RESONANCE [DRAG OR CLICK TO FOCUS]</span>
        </div>
      </div>
    </section>
  );
}
