'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticScramble } from '@/components/ui/KineticScramble';
import { BookEnvelopeCard } from '@/components/ui/BookEnvelopeCard';


const SPECULATIVE_MODES = [
  { id: '4d', name: '4D TESSERACT', formula: 'W = √(X² + Y² + Z²)', physics: 'Non-Euclidean Curvature' },
  { id: 'fractal', name: 'HYPER-LATTICE', formula: 'Z_{n+1} = Z_n² + C', physics: 'Self-Similar Infinite Depth' },
  { id: 'temporal', name: 'TIME CRYSTAL', formula: 'Ψ(t) = Ψ(t + T)', physics: 'Continuous Symmetry Broken' },
];

export function Imagination() {
  const [activeMode, setActiveMode] = useState(SPECULATIVE_MODES[0]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const geoRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      id="imagination"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-12 sm:pt-32 sm:pb-16 z-20 overflow-hidden"
    >
      <div className="w-full flex flex-col justify-between flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#8b5cf6]">
            <span>04</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[#ededf0]">IMAGINATION // SYNTHETIC HORIZON</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-300 hidden sm:inline">
            SPECULATIVE GEOMETRY // SANDBOX ACTIVE
          </span>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 my-auto w-full items-center py-8">
          {/* Left Geometric Architectural Matrix */}
          <div className="lg:col-span-5 relative h-72 flex items-center justify-center">
            {/* Outer Vector Compass */}
            <motion.div
              style={{ rotate: geoRotate }}
              className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed border-cyan-400/30 flex items-center justify-center pointer-events-none"
            >
              <div className="w-full h-px bg-cyan-400/20" />
              <div className="h-full w-px bg-cyan-400/20 absolute" />
            </motion.div>

            {/* Inner Isometric Rotating Box */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              whileHover={{ scale: 1.1 }}
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl glass-interactive flex items-center justify-center shadow-[0_0_35px_rgba(56,189,248,0.25)] cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl border border-cyan-300/60 transform rotate-45 flex items-center justify-center backdrop-blur-md">
                <div className="w-4 h-4 rounded-full bg-cyan-300 shadow-[0_0_12px_#38bdf8] animate-ping" />
              </div>
            </motion.div>
          </div>

          {/* Right Bold Editorial Headline & Interactive Dimensions */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <h2 className="font-display text-fluid-section font-bold text-[#ededf0]">
                <KineticScramble text="WHAT" />{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-white to-[#8b5cf6]">
                  <KineticScramble text="IF?" />
                </span>
              </h2>
            </motion.div>

            <p className="max-w-md text-fluid-body font-light text-[#8a8a98] leading-relaxed">
              The mind constructs architectures never measured, laws never codified, and entire realities that exist purely because they are imagined.
            </p>

            {/* BookEnvelope Cards for fragmented thoughts */}
            <div className="flex flex-col gap-3 mt-4 pr-4">
              <BookEnvelopeCard
                title="THE TESSERACT PROTOCOL"
                excerpt="Geometry that bends inward, folding dimensions upon themselves."
                content="A sudden realization that a room could have four spatial dimensions. The walls do not enclose; they project outward into an infinite non-Euclidean curvature."
                date="04:22:11"
                delay={0.2}
              />
              <BookEnvelopeCard
                title="TIME CRYSTAL METRICS"
                excerpt="A state of matter where structure repeats not in space, but in time."
                content="Memory and imagination blur as temporal symmetry is broken. You remember things that have not happened yet. The cognitive lattice hums at 44.1 kHz."
                date="04:25:39"
                delay={0.4}
              />
              <BookEnvelopeCard
                title="FRACTAL RECURSION"
                excerpt="Every thought contains a miniature version of itself."
                content="Zooming infinitely into a single idea reveals the exact same idea, rendering the universe as a hyper-lattice of self-similar concepts. The sandbox is active."
                date="04:29:55"
                delay={0.6}
              />
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex justify-between items-center border-t border-white/10 pt-3.5 font-mono text-[9px] text-[#4f4f60] tracking-widest">
          <span>SANDBOX // RENDERING</span>
          <span>GEOMETRIC POTENTIAL: ∞</span>
        </div>
      </div>
    </section>
  );
}
