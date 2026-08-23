'use client';

import { useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import { useIsMounted } from '@/lib/animations';

interface StarParticle {
  id: number;
  galaxy: 'alpha' | 'beta';
  originX: number;
  originY: number;
  splashX: number;
  splashY: number;
  size: number;
  color: string;
  opacity: number;
  speed: number;
}

// Deterministic PRNG to ensure matching Server (SSR) and Client (Hydration) values
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Standalone Star Particle component to satisfy React Hook rules
function StarParticleItem({
  star,
  collisionProgress,
}: {
  star: StarParticle;
  collisionProgress: MotionValue<number>;
}) {
  const x = useTransform(
    collisionProgress,
    (p) => star.originX * (1 - p * 0.3) + star.splashX * p * star.speed
  );
  const y = useTransform(
    collisionProgress,
    (p) => star.originY * (1 - p * 0.3) + star.splashY * p * star.speed
  );

  return (
    <motion.div
      style={{
        x,
        y,
        width: `${star.size.toFixed(2)}px`,
        height: `${star.size.toFixed(2)}px`,
        backgroundColor: star.color,
        opacity: star.opacity,
        boxShadow: `0 0 ${(star.size * 2).toFixed(2)}px ${star.color}`,
      }}
      className="absolute rounded-full pointer-events-none will-change-transform"
    />
  );
}

export function MindOrb() {
  const mounted = useIsMounted();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 18,
    mass: 0.85,
  });

  const stars: StarParticle[] = useMemo(() => {
    const starList: StarParticle[] = [];
    const colors = ['#ffffff', '#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8', '#38bdf8', '#c084fc', '#f472b6'];

    // Galaxy Alpha (75 stars)
    for (let i = 0; i < 75; i++) {
      const armAngle = (i % 3) * ((2 * Math.PI) / 3);
      const distance = 25 + i * 2.4;
      const angle = armAngle + i * 0.12;
      const scatter = (seededRandom(i * 1.3) - 0.5) * 20;

      const explosionAngle = seededRandom(i * 2.7) * Math.PI * 2;
      const explosionDist = 180 + seededRandom(i * 3.9) * 260;

      starList.push({
        id: i,
        galaxy: 'alpha',
        originX: Math.cos(angle) * distance + scatter,
        originY: Math.sin(angle) * (distance * 0.55) + scatter,
        splashX: Math.cos(explosionAngle) * explosionDist,
        splashY: Math.sin(explosionAngle) * explosionDist,
        size: seededRandom(i * 4.1) * 2.5 + 1.2,
        color: colors[i % colors.length],
        opacity: seededRandom(i * 5.3) * 0.7 + 0.3,
        speed: seededRandom(i * 6.7) * 0.4 + 0.8,
      });
    }

    // Galaxy Beta (75 stars)
    for (let i = 75; i < 150; i++) {
      const armAngle = (i % 3) * ((2 * Math.PI) / 3);
      const distance = 30 + (i - 75) * 2.3;
      const angle = -armAngle - (i - 75) * 0.14;
      const scatter = (seededRandom(i * 1.7) - 0.5) * 22;

      const explosionAngle = seededRandom(i * 2.9) * Math.PI * 2;
      const explosionDist = 200 + seededRandom(i * 3.5) * 280;

      starList.push({
        id: i,
        galaxy: 'beta',
        originX: Math.cos(angle) * distance + scatter,
        originY: Math.sin(angle) * (distance * 0.6) + scatter,
        splashX: Math.cos(explosionAngle) * explosionDist,
        splashY: Math.sin(explosionAngle) * explosionDist,
        size: seededRandom(i * 4.3) * 2.2 + 1.2,
        color: colors[i % colors.length],
        opacity: seededRandom(i * 5.7) * 0.7 + 0.3,
        speed: seededRandom(i * 6.1) * 0.5 + 0.8,
      });
    }

    return starList;
  }, []);

  // Spatial Translation across screen
  const x = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    ['0vw', '18vw', '-15vw', '12vw', '-14vw', '10vw', '0vw', '0vw', '0vw', '0vw', '0vw']
  );

  const y = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    ['0vh', '-4vh', '6vh', '-5vh', '5vh', '-3vh', '0vh', '0vh', '0vh', '0vh', '0vh']
  );

  const galaxyAlphaRotate = useTransform(smoothProgress, [0, 1], [0, 520]);
  const galaxyBetaRotate = useTransform(smoothProgress, [0, 1], [0, -600]);

  const collisionProgress = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [0, 0.3, 0.7, 1.2, 0.9, 0.4, 1.5, 0.05, 0.8, 0.2, 0]
  );

  const coreScale = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [1, 0.85, 0.7, 1.1, 0.9, 1.15, 0.4, 0.05, 1.4, 1.1, 1]
  );

  const coreOpacity = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [0.95, 0.7, 0.8, 0.85, 0.75, 0.6, 0.9, 1, 0.95, 0.85, 1]
  );

  const coreBorderRadius = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1],
    [
      '50%',
      '30% 70% 70% 30% / 30% 30% 70% 70%',
      '15%',
      '60% 40% 30% 70% / 60% 30% 70% 40%',
      '20%',
      '50%',
      '10% 90% 20% 80% / 80% 20% 90% 10%',
      '50%',
      '50%',
      '50%'
    ]
  );

  const coreRotate = useTransform(smoothProgress, [0, 1], [0, 720]);

  const shockwaveScale = useTransform(smoothProgress, [0.82, 0.92, 1], [0.2, 2.4, 0.8]);
  const shockwaveOpacity = useTransform(smoothProgress, [0.82, 0.88, 0.98], [0, 0.7, 0]);

  if (!mounted) {
    return (
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden" aria-hidden="true">
        <div className="relative w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] flex items-center justify-center pointer-events-none">
          <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,rgba(139,92,246,0.05)_40%,transparent_70%)] blur-2xl pointer-events-none" />
          <div className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-white/40 bg-gradient-to-tr from-white/20 via-violet-500/20 to-cyan-400/20 shadow-[0_0_45px_12px_rgba(255,255,255,0.3)] backdrop-blur-lg flex items-center justify-center pointer-events-none">
            <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_16px_6px_#ffffff]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden">
      <motion.div
        style={{ x, y }}
        className="relative w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] flex items-center justify-center pointer-events-none"
      >
        {/* Ambient Atmospheric Glow */}
        <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,rgba(139,92,246,0.05)_40%,transparent_70%)] blur-2xl pointer-events-none" />

        {/* Central Morphing Core */}
        <motion.div
          style={{
            scale: coreScale,
            opacity: coreOpacity,
            borderRadius: coreBorderRadius,
            rotate: coreRotate,
          }}
          className="absolute w-24 h-24 sm:w-32 sm:h-32 border border-white/40 bg-gradient-to-tr from-white/20 via-violet-500/20 to-cyan-400/20 shadow-[0_0_45px_12px_rgba(255,255,255,0.3),inset_0_0_20px_rgba(255,255,255,0.6)] backdrop-blur-lg flex items-center justify-center pointer-events-none transition-all duration-700 ease-out"
        >
          {/* Inner Specular Point */}
          <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_16px_6px_#ffffff]" />
        </motion.div>

        {/* Galaxy Alpha Spiral Star Stream */}
        <motion.div
          style={{
            rotate: galaxyAlphaRotate,
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {stars
            .filter((s) => s.galaxy === 'alpha')
            .map((star) => (
              <StarParticleItem
                key={`star-alpha-${star.id}`}
                star={star}
                collisionProgress={collisionProgress}
              />
            ))}
        </motion.div>

        {/* Galaxy Beta Spiral Star Stream */}
        <motion.div
          style={{
            rotate: galaxyBetaRotate,
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {stars
            .filter((s) => s.galaxy === 'beta')
            .map((star) => (
              <StarParticleItem
                key={`star-beta-${star.id}`}
                star={star}
                collisionProgress={collisionProgress}
              />
            ))}
        </motion.div>

        {/* Supernova Shockwave Ring */}
        <motion.div
          style={{
            scale: shockwaveScale,
            opacity: shockwaveOpacity,
          }}
          className="absolute w-60 h-60 rounded-full border border-white/50 shadow-[0_0_25px_rgba(255,255,255,0.5)] pointer-events-none"
        />
      </motion.div>
    </div>
  );
}

// ── Locked State Replica for the Rebirth Loop ───────────────────────────────────
// This component provides the exact visual of the starting MindOrb, but without
// any scroll-driven physics. It uses continuous CSS loops for the spinning/morphing.
export function LockedMindOrb({ 
  opacity, 
  scale 
}: { 
  opacity: MotionValue<number>; 
  scale: MotionValue<number>; 
}) {
  const mounted = useIsMounted();
  const stars: StarParticle[] = useMemo(() => {
    const starList: StarParticle[] = [];
    const colors = ['#ffffff', '#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8', '#38bdf8', '#c084fc', '#f472b6'];

    for (let i = 0; i < 75; i++) {
      const armAngle = (i % 3) * ((2 * Math.PI) / 3);
      const distance = 25 + i * 2.4;
      const angle = armAngle + i * 0.12;
      const scatter = (seededRandom(i * 1.3) - 0.5) * 20;

      starList.push({
        id: i,
        galaxy: 'alpha',
        originX: Math.cos(angle) * distance + scatter,
        originY: Math.sin(angle) * (distance * 0.55) + scatter,
        splashX: 0, splashY: 0,
        size: seededRandom(i * 4.1) * 2.5 + 1.2,
        color: colors[i % colors.length],
        opacity: seededRandom(i * 5.3) * 0.7 + 0.3,
        speed: 1,
      });
    }

    for (let i = 75; i < 150; i++) {
      const armAngle = (i % 3) * ((2 * Math.PI) / 3);
      const distance = 15 + (i - 75) * 1.8;
      const angle = armAngle + (i - 75) * 0.08;
      const scatter = (seededRandom(i * 2.4) - 0.5) * 15;

      starList.push({
        id: i,
        galaxy: 'beta',
        originX: Math.cos(angle) * distance + scatter,
        originY: Math.sin(angle) * (distance * 0.65) + scatter,
        splashX: 0, splashY: 0,
        size: seededRandom(i * 5.2) * 2.5 + 1.2,
        color: colors[i % colors.length],
        opacity: seededRandom(i * 6.3) * 0.7 + 0.3,
        speed: 1,
      });
    }
    return starList;
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] flex items-center justify-center pointer-events-none">
        
        {/* Ambient Atmospheric Glow */}
        <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,rgba(139,92,246,0.05)_40%,transparent_70%)] blur-2xl pointer-events-none" />

        {/* Central Core - Locked as a perfect sphere to match scroll progress 0 */}
        <div
          className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-white/40 bg-gradient-to-tr from-white/20 via-violet-500/20 to-cyan-400/20 shadow-[0_0_45px_12px_rgba(255,255,255,0.3),inset_0_0_20px_rgba(255,255,255,0.6)] backdrop-blur-lg flex items-center justify-center pointer-events-none"
        >
          {/* Inner Specular Point */}
          <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_16px_6px_#ffffff]" />
        </div>

        {/* Galaxy Alpha Spiral Star Stream */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {stars.filter((s) => s.galaxy === 'alpha').map((star) => (
            <div
              key={`star-alpha-${star.id}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(${star.originX}px, ${star.originY}px)`,
                width: `${star.size.toFixed(2)}px`,
                height: `${star.size.toFixed(2)}px`,
                backgroundColor: star.color,
                opacity: star.opacity,
                boxShadow: `0 0 ${(star.size * 2).toFixed(2)}px ${star.color}`,
                borderRadius: '50%',
                marginLeft: -star.size / 2,
                marginTop: -star.size / 2,
              }}
            />
          ))}
        </motion.div>

        {/* Galaxy Beta Spiral Star Stream */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {stars.filter((s) => s.galaxy === 'beta').map((star) => (
            <div
              key={`star-beta-${star.id}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(${star.originX}px, ${star.originY}px)`,
                width: `${star.size.toFixed(2)}px`,
                height: `${star.size.toFixed(2)}px`,
                backgroundColor: star.color,
                opacity: star.opacity,
                boxShadow: `0 0 ${(star.size * 2).toFixed(2)}px ${star.color}`,
                borderRadius: '50%',
                marginLeft: -star.size / 2,
                marginTop: -star.size / 2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}