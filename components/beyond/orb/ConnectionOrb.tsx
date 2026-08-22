'use client';

import { useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import { useIsMounted } from '@/lib/animations';

// ── Types ──────────────────────────────────────────────────────────────────────
interface ConnectionParticle {
  id: number;
  ring: 'inner' | 'middle' | 'outer';
  angle: number;       // radians
  radius: number;      // full-spread radius in px
  x: number;           // spread x
  y: number;           // spread y
  size: number;
  opacity: number;
}

interface Connection {
  from: number; // particle index
  to: number;
}

// ── Deterministic PRNG (same as MindOrb — no Math.random in render) ────────────
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// ── Standalone animated particle ───────────────────────────────────────────────
function ParticleNode({
  particle,
  fieldScale,
}: {
  particle: ConnectionParticle;
  fieldScale: MotionValue<number>;
}) {
  // Each particle's opacity pulses subtly: driven by fieldScale so they fade
  // when the field collapses at the end.
  const opacity = useTransform(fieldScale, (s) => {
    const base = particle.opacity;
    const presence = Math.min(1, s * 2.2); // fade in as field expands
    return base * presence;
  });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        x: particle.x - particle.size / 2,
        y: particle.y - particle.size / 2,
        width: particle.size,
        height: particle.size,
        opacity,
        backgroundColor:
          particle.ring === 'inner'
            ? 'rgba(255,255,255,0.95)'
            : particle.ring === 'middle'
            ? 'rgba(220,225,235,0.75)'
            : 'rgba(180,190,210,0.55)',
        boxShadow:
          particle.ring === 'inner'
            ? `0 0 ${particle.size * 3}px rgba(255,255,255,0.6)`
            : `0 0 ${particle.size * 2}px rgba(200,210,230,0.3)`,
        borderRadius: '50%',
        pointerEvents: 'none',
        willChange: 'opacity',
      }}
    />
  );
}

// ── Build particle network ─────────────────────────────────────────────────────
function buildNetwork(): { particles: ConnectionParticle[]; connections: Connection[] } {
  const particles: ConnectionParticle[] = [];

  // Inner ring — 6 particles, radius 72px
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const r = 72 + (seededRandom(i * 3.1) - 0.5) * 10;
    particles.push({
      id: i,
      ring: 'inner',
      angle,
      radius: r,
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      size: 2.8 + seededRandom(i * 7.3) * 1.4,
      opacity: 0.9 + seededRandom(i * 2.1) * 0.1,
    });
  }

  // Middle ring — 10 particles, radius 155px
  const innerCount = particles.length;
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2 + 0.31;
    const r = 155 + (seededRandom(i * 4.7 + 100) - 0.5) * 20;
    particles.push({
      id: innerCount + i,
      ring: 'middle',
      angle,
      radius: r,
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      size: 1.8 + seededRandom(i * 5.3 + 50) * 1.2,
      opacity: 0.65 + seededRandom(i * 3.3 + 20) * 0.2,
    });
  }

  // Outer ring — 18 particles, radius 270px
  const middleCount = particles.length;
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2 + 0.17;
    const r = 270 + (seededRandom(i * 3.9 + 200) - 0.5) * 35;
    particles.push({
      id: middleCount + i,
      ring: 'outer',
      angle,
      radius: r,
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      size: 1.2 + seededRandom(i * 6.1 + 80) * 0.9,
      opacity: 0.45 + seededRandom(i * 2.9 + 60) * 0.2,
    });
  }

  // Build connections
  const connections: Connection[] = [];

  // Inner ring → each other (hexagonal loop)
  for (let i = 0; i < 6; i++) {
    connections.push({ from: i, to: (i + 1) % 6 });
  }

  // Inner → nearest middle (each inner connects to ~2 middle particles)
  for (let i = 0; i < 6; i++) {
    const nearestMiddle = innerCount + Math.round((i / 6) * 10) % 10;
    const nextMiddle = innerCount + (Math.round((i / 6) * 10) + 1) % 10;
    connections.push({ from: i, to: nearestMiddle });
    connections.push({ from: i, to: nextMiddle });
  }

  // Middle ring → each other (decagonal loop)
  for (let i = 0; i < 10; i++) {
    connections.push({ from: innerCount + i, to: innerCount + (i + 1) % 10 });
  }

  // Middle → nearest outer
  for (let i = 0; i < 10; i++) {
    const nearestOuter = middleCount + Math.round((i / 10) * 18) % 18;
    connections.push({ from: innerCount + i, to: nearestOuter });
  }

  // Outer ring — skip-connected (not all, gives organic feel)
  for (let i = 0; i < 18; i += 2) {
    connections.push({ from: middleCount + i, to: middleCount + (i + 1) % 18 });
  }

  return { particles, connections };
}

// ── Main Component ─────────────────────────────────────────────────────────────
export function ConnectionOrb() {
  const mounted = useIsMounted();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 18,
    mass: 0.9,
  });

  const { particles, connections } = useMemo(() => buildNetwork(), []);

  // ── Scroll-driven transforms ──────────────────────────────────────────────

  // SELF(0) → PERCEPTION(0.15) → CONNECTION(0.3) → WORLD(0.5) → POSSIBILITY(0.65) → INFINITY(0.85) → COLLAPSE(1)

  // Whole-field scale: starts tiny, expands, then collapses
  const fieldScale = useTransform(
    smoothProgress,
    [0,    0.15,  0.3,  0.5,  0.65, 0.82, 0.93, 1],
    [0.18, 0.28,  0.55, 0.92, 1.2,  1.55, 0.35, 0.08]
  );

  // Orb sphere scale: large when field is small, shrinks as field expands
  const orbScale = useTransform(
    smoothProgress,
    [0,   0.15, 0.3,  0.5,  0.65, 0.82, 0.93, 1],
    [1,   1.08, 0.9,  0.65, 0.45, 0.28, 0.85, 1]
  );

  // Orb opacity: fades as it recedes into the field
  const orbOpacity = useTransform(
    smoothProgress,
    [0,   0.3,  0.65, 0.82, 1],
    [0.98, 0.85, 0.6,  0.4,  0.92]
  );

  // Crystal sphere glow intensity
  const orbGlow = useTransform(
    smoothProgress,
    [0,   0.15, 0.5,  0.82, 1],
    [0.3, 0.55, 0.25, 0.15, 0.45]
  );

  // Connection lines opacity: invisible at start/end, visible in CONNECTION → WORLD stages
  const connectionOpacity = useTransform(
    smoothProgress,
    [0,   0.2,  0.35, 0.55, 0.78, 0.92, 1],
    [0,   0,    0.7,  0.85, 0.55, 0.1,  0]
  );

  // Orb X position — subtle drift across the screen as user scrolls
  const orbX = useTransform(
    smoothProgress,
    [0,    0.2,   0.4,   0.6,   0.8,   1],
    ['8vw', '15vw', '-5vw', '5vw', '0vw', '0vw']
  );

  const orbY = useTransform(
    smoothProgress,
    [0,    0.2,    0.4,   0.6,   0.8,   1],
    ['0vh', '-5vh', '4vh', '-3vh', '0vh', '0vh']
  );

  // Ripple ring (PERCEPTION stage)
  const rippleScale = useTransform(smoothProgress, [0.1, 0.28, 0.4], [0.5, 2.2, 0.6]);
  const rippleOpacity = useTransform(smoothProgress, [0.08, 0.18, 0.35], [0, 0.5, 0]);

  // Second ripple ring (slightly delayed)
  const ripple2Scale = useTransform(smoothProgress, [0.15, 0.33, 0.45], [0.5, 2.8, 0.5]);
  const ripple2Opacity = useTransform(smoothProgress, [0.12, 0.24, 0.4], [0, 0.3, 0]);

  // SVG canvas size — large enough to contain all particles
  const SVG_SIZE = 700; // px, centered
  const HALF = SVG_SIZE / 2;

  // Static render before mount (SSR-safe)
  if (!mounted) {
    return (
      <div
        className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative w-[500px] h-[500px] flex items-center justify-center">
          {/* Static crystal sphere shell */}
          <div
            className="absolute w-28 h-28 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 55%, transparent 75%)',
              border: '1px solid rgba(255,255,255,0.28)',
              boxShadow:
                '0 0 40px 10px rgba(255,255,255,0.08), inset 0 0 20px rgba(255,255,255,0.12)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div className="w-3 h-3 rounded-full bg-white absolute top-[22%] left-[26%] shadow-[0_0_14px_5px_#ffffff]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: orbX, y: orbY, width: SVG_SIZE, height: SVG_SIZE }}
        className="relative flex items-center justify-center"
      >
        {/* ── Particle Field + Connections (scales as one unit) ── */}
        <motion.div
          style={{
            scale: fieldScale,
            position: 'absolute',
            inset: 0,
            transformOrigin: 'center center',
          }}
        >
          {/* SVG Connection Lines */}
          <svg
            width={SVG_SIZE}
            height={SVG_SIZE}
            style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
          >
            {connections.map((conn, idx) => {
              const from = particles[conn.from];
              const to = particles[conn.to];
              if (!from || !to) return null;
              return (
                <motion.line
                  key={`conn-${idx}`}
                  x1={HALF + from.x}
                  y1={HALF + from.y}
                  x2={HALF + to.x}
                  y2={HALF + to.y}
                  stroke="rgba(200,210,230,0.9)"
                  strokeWidth={0.5}
                  style={{ opacity: connectionOpacity }}
                />
              );
            })}
          </svg>

          {/* Particle Nodes */}
          {particles.map((particle) => (
            <ParticleNode
              key={`p-${particle.id}`}
              particle={particle}
              fieldScale={fieldScale}
            />
          ))}
        </motion.div>

        {/* ── Crystal Sphere (scales independently, stays at center) ── */}
        <motion.div
          style={{
            scale: orbScale,
            opacity: orbOpacity,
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
              background:
                'radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(200,210,240,0.03) 45%, transparent 70%)',
              filter: 'blur(20px)',
              pointerEvents: 'none',
            }}
          />

          {/* Outer crystal shell */}
          <div
            className="relative w-32 h-32 rounded-full flex items-center justify-center pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 35% 28%, rgba(255,255,255,0.18) 0%, rgba(240,244,255,0.06) 45%, rgba(200,210,240,0.02) 70%, transparent 85%)',
              border: '1px solid rgba(255,255,255,0.25)',
              boxShadow:
                '0 0 50px 12px rgba(255,255,255,0.06), 0 0 100px 30px rgba(200,210,240,0.04), inset 0 0 30px rgba(255,255,255,0.08), inset 0 -8px 20px rgba(200,210,240,0.05)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            {/* Inner specular highlight (top-left rim light) */}
            <div
              className="absolute top-[18%] left-[22%] w-4 h-4 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 40%, transparent 70%)',
                filter: 'blur(1px)',
              }}
            />

            {/* Core luminous point */}
            <div
              className="w-2.5 h-2.5 rounded-full pointer-events-none"
              style={{
                background: 'white',
                boxShadow:
                  '0 0 8px 3px rgba(255,255,255,0.9), 0 0 20px 6px rgba(255,255,255,0.4)',
              }}
            />

            {/* Subtle bottom-right shadow for depth */}
            <div
              className="absolute bottom-[15%] right-[18%] w-8 h-8 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(150,170,210,0.15) 0%, transparent 70%)',
                filter: 'blur(4px)',
              }}
            />
          </div>

          {/* Perception ripple rings */}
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
      </motion.div>
    </div>
  );
}
