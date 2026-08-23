'use client';

import { useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import { useIsMounted } from '@/lib/animations';
import { LockedMindOrb } from '@/components/orb/MindOrb';

// ── Types ──────────────────────────────────────────────────────────────────────
interface MorphParticle {
  id: number;
  color: string;
  size: number;
  baseOpacity: number;
  blur: number;
  diamond: { x: number; y: number };
  torus: { x: number; y: number };
  dna: { x: number; y: number };
  galaxy: { x: number; y: number };
}

// ── Deterministic PRNG ─────────────────────────────────────────────────────────
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// ── Morph Particle Component ───────────────────────────────────────────────────
// This isolates the useTransform hooks per particle to maintain high performance.
function MorphingParticleNode({
  particle,
  progress,
  breakpoints,
}: {
  particle: MorphParticle;
  progress: MotionValue<number>;
  breakpoints: number[];
}) {
  // Map the scroll progress through the 5 states:
  // 0: Origin (0,0) -> Inside the orb
  // 1: Diamond
  // 2: Torus (Planetary Ring)
  // 3: DNA (Double Helix)
  // 4: Galaxy (Infinity)
  // 5: Origin (0,0) -> Collapse back to point
  const x = useTransform(
    progress,
    breakpoints,
    [0, 0, particle.diamond.x, particle.torus.x, particle.dna.x, particle.galaxy.x, 0]
  );
  
  const y = useTransform(
    progress,
    breakpoints,
    [0, 0, particle.diamond.y, particle.torus.y, particle.dna.y, particle.galaxy.y, 0]
  );

  // Fade particles in as the orb shatters (between breakpoint 1 and 2)
  // Fade them out at the very end (breakpoint 5 to 6)
  const opacity = useTransform(
    progress,
    [
      breakpoints[0],
      breakpoints[1],
      breakpoints[1] + 0.05,
      breakpoints[5],
      breakpoints[6],
    ],
    [0, 0, particle.baseOpacity, particle.baseOpacity, 0]
  );

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        x,
        y,
        opacity,
        width: particle.size,
        height: particle.size,
        backgroundColor: particle.color,
        borderRadius: '50%',
        boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
        filter: particle.blur ? `blur(${particle.blur}px)` : 'none',
        marginLeft: -particle.size / 2,
        marginTop: -particle.size / 2,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
    />
  );
}

// ── Build Particle Network Coordinates ─────────────────────────────────────────
function buildMorphNetwork(): MorphParticle[] {
  const particles: MorphParticle[] = [];
  const NUM_PARTICLES = 300;
  const COLORS = ['#ffffff', '#f8fafc', '#e2e8f0', '#8b5cf6', '#38bdf8', '#34d399'];

  for (let i = 0; i < NUM_PARTICLES; i++) {
    // 1. DIAMOND (Connection Stage)
    let dx = 0, dy = 0;
    const D_SIZE = 150;
    
    if (i % 3 === 0) {
      // Inner filled diamond core
      const u = (seededRandom(i * 1.4) - 0.5) * 2;
      const v = (seededRandom(i * 1.5) - 0.5) * 2;
      dx = (u + v) * D_SIZE * 0.7;
      dy = (u - v) * D_SIZE * 0.7;
    } else {
      // Sharp outer edges of the diamond
      const side = i % 4;
      const t = seededRandom(i * 1.1); // 0 to 1 position along edge
      if (side === 0) { dx = (1 - t) * D_SIZE; dy = t * D_SIZE; }
      if (side === 1) { dx = -(1 - t) * D_SIZE; dy = t * D_SIZE; }
      if (side === 2) { dx = -(1 - t) * D_SIZE; dy = -t * D_SIZE; }
      if (side === 3) { dx = (1 - t) * D_SIZE; dy = -t * D_SIZE; }
      // Subtle jitter to make the lines feel like glowing dust, not perfect vectors
      dx += (seededRandom(i * 1.2) - 0.5) * 12;
      dy += (seededRandom(i * 1.3) - 0.5) * 12;
    }

    // 2. TORUS / ORBITAL RING (World Stage)
    let tx = 0, ty = 0;
    const tAngle = seededRandom(i * 2.1) * Math.PI * 2;
    // Create a main thick ring, and occasionally an inner/outer satellite ring
    let tRadiusBase = 240;
    if (i % 5 === 0) tRadiusBase = 120; // inner core ring
    if (i % 7 === 0) tRadiusBase = 340; // distant sparse ring
    
    const tRadius = tRadiusBase + (seededRandom(i * 2.2) - 0.5) * 45;
    tx = Math.cos(tAngle) * tRadius * 1.4; // stretch horizontally
    ty = Math.sin(tAngle) * tRadius * 0.35; // squash vertically for 3D tilt

    // 3. DNA HELIX (Possibility Stage)
    let hx = 0, hy = 0;
    // Spread along X axis from -300 to 300
    hx = (seededRandom(i * 3.1) - 0.5) * 600;
    const strand = i % 2;
    const phase = strand * Math.PI; // offset by 180 degrees for opposite strand
    const freq = 0.012;
    const amplitude = 95;
    
    if (i % 8 === 0) {
      // Connective "rungs" between strands
      const step = seededRandom(i * 3.3);
      const y0 = Math.sin(hx * freq) * amplitude;
      const y1 = Math.sin(hx * freq + Math.PI) * amplitude;
      hy = y0 + (y1 - y0) * step;
      hx += (seededRandom(i * 3.4) - 0.5) * 10; // slightly jagged rungs
    } else {
      // Main backbone strands
      hy = Math.sin(hx * freq + phase) * amplitude;
      hy += (seededRandom(i * 3.2) - 0.5) * 18; // strand noise
    }

    // 4. GALAXY / INFINITY (Infinity Stage)
    // Massive boundless expansion
    const gAngle = seededRandom(i * 4.1) * Math.PI * 2;
    // Exponential power spreads particles far to the edges
    const gRadius = Math.pow(seededRandom(i * 4.2), 2.5) * 1200;
    const gx = Math.cos(gAngle) * gRadius;
    const gy = Math.sin(gAngle) * gRadius;

    // Attributes
    const color = COLORS[Math.floor(seededRandom(i * 5.1) * COLORS.length)];
    const size = 1.5 + seededRandom(i * 5.2) * 3;
    const baseOpacity = 0.3 + seededRandom(i * 5.3) * 0.7;
    // 20% of particles are out of focus (cinematic macro depth-of-field)
    const blur = seededRandom(i * 5.4) > 0.8 ? 2 + seededRandom(i * 5.5) * 3 : 0;

    particles.push({
      id: i,
      color,
      size,
      baseOpacity,
      blur,
      diamond: { x: dx, y: dy },
      torus: { x: tx, y: ty },
      dna: { x: hx, y: hy },
      galaxy: { x: gx, y: gy },
    });
  }

  return particles;
}

// ── Main Component ─────────────────────────────────────────────────────────────
export function ConnectionOrb() {
  const mounted = useIsMounted();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 18,
    mass: 0.9,
  });

  const particles = useMemo(() => buildMorphNetwork(), []);

  // Define the exact scroll breakpoints that trigger the shape shifts
  const BREAKPOINTS = [
    0,      // 0: SELF
    0.15,   // 1: PERCEPTION
    0.3,    // 2: CONNECTION (Diamond shatters into existence)
    0.5,    // 3: WORLD (Expands into Planetary Torus)
    0.7,    // 4: POSSIBILITY (Reorganizes into DNA Helix)
    0.88,   // 5: INFINITY (Explodes into Galaxy)
    1       // 6: COLLAPSE (Returns to Origin Point)
  ];

  // ── Scroll-driven Core Transformations ───────────────────────────────────

  // The central crystal orb scales up slightly as it builds energy, 
  // vanishes completely when it shatters into the Diamond, 
  // and finally reappears as the singularity at the end.
  const coreScale = useTransform(
    smoothProgress,
    [0, 0.15, 0.25, 0.28, 0.9, 0.95, 1],
    [1, 1.08, 1.25, 0,    0,   0,    0]
  );

  const coreOpacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.25, 0.28, 0.9, 0.95, 1],
    [1, 1,    1,    0,    0,   0,    0]
  );

  const orbGlow = useTransform(
    smoothProgress,
    [0, 0.15, 0.28, 0.9, 1],
    [0.4, 0.7, 0, 0, 0]
  );

  // Orb X/Y positioning — dances left/right to stay in the negative space of each section's grid
  // SELF(right) -> PERCEPTION(left) -> CONNECTION(right) -> WORLD(right) -> POSSIBILITY(left) -> INFINITY(center)
  const orbX = useTransform(
    smoothProgress,
    BREAKPOINTS,
    ['15vw', '-20vw', '15vw', '15vw', '-15vw', '0vw', '0vw']
  );

  const orbY = useTransform(
    smoothProgress,
    BREAKPOINTS,
    ['0vh', '0vh', '4vh', '0vh', '-4vh', '0vh', '0vh']
  );

  // Ripple rings (PERCEPTION stage building energy before shatter)
  const rippleScale = useTransform(smoothProgress, [0.05, 0.22, 0.28], [0.5, 2.8, 0.6]);
  const rippleOpacity = useTransform(smoothProgress, [0.08, 0.18, 0.26], [0, 0.6, 0]);

  const ripple2Scale = useTransform(smoothProgress, [0.1, 0.25, 0.28], [0.5, 3.4, 0.5]);
  const ripple2Opacity = useTransform(smoothProgress, [0.12, 0.2, 0.27], [0, 0.3, 0]);

  // ── Rebirth State (The Original MindOrb Loop) ──
  // The moment the particle system collapses at 95%, the original MindOrb fades in.
  const rebirthOpacity = useTransform(smoothProgress, [0.93, 0.98, 1], [0, 1, 1]);
  const rebirthScale = useTransform(smoothProgress, [0.93, 1], [0.2, 1]);

  // SVG canvas size — large enough to prevent clipping
  const CANVAS_SIZE = 1000;

  if (!mounted) {
    return (
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden" aria-hidden="true">
        {/* Placeholder for SSR to prevent hydration mismatch */}
        <div className="w-3 h-3 rounded-full bg-white opacity-20 blur-sm" />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: orbX, y: orbY, width: CANVAS_SIZE, height: CANVAS_SIZE }}
        className="relative flex items-center justify-center"
      >
        {/* Responsive wrapper to perfectly scale all coordinates and sizes for mobile */}
        <div className="w-full h-full relative flex items-center justify-center scale-[0.35] sm:scale-[0.65] lg:scale-100 transition-transform duration-700 pointer-events-none">
          
          {/* ── 1. The Morphing Particle Swarm ── */}
          {/* These particles are hidden at the start, then explode outward to form the geometric shapes */}
          <div className="absolute inset-0">
            {particles.map((particle) => (
              <MorphingParticleNode
                key={`p-${particle.id}`}
                particle={particle}
                progress={smoothProgress}
                breakpoints={BREAKPOINTS}
              />
            ))}
          </div>

          {/* ── 2. The Core Crystal Sphere ── */}
          {/* This represents the initial state before shattering, and the final state after collapse */}
          <motion.div
            style={{
              scale: coreScale,
              opacity: coreOpacity,
              position: 'absolute',
            }}
            className="flex items-center justify-center"
          >
          {/* Ambient glow halo */}
          <motion.div
            style={{
              opacity: orbGlow,
              position: 'absolute',
              width: '20rem',
              height: '20rem',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(200,210,240,0.04) 40%, transparent 70%)',
              filter: 'blur(20px)',
              pointerEvents: 'none',
            }}
          />

          {/* Outer crystal shell */}
          <div
            className="relative w-32 h-32 rounded-full flex items-center justify-center pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 35% 28%, rgba(255,255,255,0.18) 0%, rgba(240,244,255,0.06) 45%, rgba(200,210,240,0.02) 70%, transparent 85%)',
              border: '1px solid rgba(255,255,255,0.25)',
              boxShadow: '0 0 50px 12px rgba(255,255,255,0.06), 0 0 100px 30px rgba(200,210,240,0.04), inset 0 0 30px rgba(255,255,255,0.08), inset 0 -8px 20px rgba(200,210,240,0.05)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            {/* Inner specular highlight */}
            <div
              className="absolute top-[18%] left-[22%] w-4 h-4 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 40%, transparent 70%)',
                filter: 'blur(1px)',
              }}
            />

            {/* Core luminous point */}
            <div
              className="w-2.5 h-2.5 rounded-full pointer-events-none"
              style={{
                background: 'white',
                boxShadow: '0 0 8px 3px rgba(255,255,255,0.9), 0 0 20px 6px rgba(255,255,255,0.4)',
              }}
            />

            {/* Subtle bottom shadow */}
            <div
              className="absolute bottom-[15%] right-[18%] w-8 h-8 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(150,170,210,0.15) 0%, transparent 70%)',
                filter: 'blur(4px)',
              }}
            />
          </div>

          {/* Perception ripple rings (Energy building before the shatter) */}
          <motion.div
            style={{
              scale: rippleScale,
              opacity: rippleOpacity,
              position: 'absolute',
              width: '8rem',
              height: '8rem',
              borderRadius: '50%',
              border: '1px solid rgba(200,210,230,0.4)',
              boxShadow: '0 0 15px rgba(200,210,230,0.15)',
              pointerEvents: 'none',
            }}
          />
          <motion.div
            style={{
              scale: ripple2Scale,
              opacity: ripple2Opacity,
              position: 'absolute',
              width: '8rem',
              height: '8rem',
              borderRadius: '50%',
              border: '1px solid rgba(200,210,230,0.25)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>

          {/* ── 3. The Rebirth Replica (Loop to Page 1) ── */}
          {/* This stays invisible until the very end, completing the visual loop back to the start */}
          <LockedMindOrb opacity={rebirthOpacity} scale={rebirthScale} />
        </div>
      </motion.div>
    </div>
  );
}
