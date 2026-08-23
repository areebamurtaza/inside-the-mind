'use client';

import React, { useMemo } from 'react';
import { motion, MotionValue, useTransform, useSpring } from 'motion/react';
import { useIsMounted } from '@/lib/animations';

interface ArcCardData {
  id: string;
  tag: string;
  code: string;
  title: string;
  date: string;
  coords: string;
  excerpt: string;
  accentColor: string;
  gradient: string;
}

const ARC_CARDS: ArcCardData[] = [
  {
    id: 'memory-01',
    tag: 'PETRICHOR',
    code: 'FRAG_01',
    title: 'Rain on Warm Asphalt',
    date: 'OCTOBER // 04:12 AM',
    coords: 'SYNAPSE [34.82, -118.24]',
    excerpt: 'The sensory trigger of ozone and steam before an autumn storm.',
    accentColor: '#8b5cf6',
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
  },
  {
    id: 'memory-02',
    tag: 'HARMONIC',
    code: 'FRAG_02',
    title: 'A Melody in Transit',
    date: 'JULY // 11:48 PM',
    coords: 'TEMPORAL [12.04, 77.59]',
    excerpt: 'Six notes from an anonymous violin drifting across a crowded station.',
    accentColor: '#38bdf8',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
  },
  {
    id: 'memory-03',
    tag: 'LUCID_REM',
    code: 'FRAG_03',
    title: 'Flight Without Wings',
    date: 'DECEMBER // 03:30 AM',
    coords: 'SUB-CORTEX [0.00, 0.00]',
    excerpt: 'The sudden realization of weightlessness over a glowing geometric ocean.',
    accentColor: '#ec4899',
    gradient: 'from-pink-500/20 via-rose-500/10 to-transparent',
  },
  {
    id: 'memory-04',
    tag: 'SOLITUDE',
    code: 'FRAG_04',
    title: 'The Midnight Question',
    date: 'TIMELESS // 00:00',
    coords: 'CORE_SELF [99.99, 99.99]',
    excerpt: 'Waking up in complete darkness and wondering who is observing the thought.',
    accentColor: '#34d399',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
  },
  {
    id: 'memory-05',
    tag: 'INFLECTION',
    code: 'FRAG_05',
    title: 'The Unspoken Shift',
    date: 'AUGUST // 06:15 PM',
    coords: 'LIMBIC [45.10, -73.56]',
    excerpt: 'A silent glance across a threshold that altered ten years of destiny.',
    accentColor: '#fbbf24',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
  },
];

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function MemoryScrollDeck({ progress }: { progress: MotionValue<number> }) {
  const mounted = useIsMounted();

  const smoothProgress = useSpring(progress, {
    stiffness: 60,
    damping: 20,
    mass: 0.8
  });

  const initialRotations = useMemo(() => {
    return ARC_CARDS.map((_, i) => (seededRandom(i + 10) - 0.5) * 14);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center pointer-events-auto">
      {ARC_CARDS.map((card, idx) => {
        const distanceFromCenter = idx - 2; 
        
        const spreadMultiplier = typeof window !== 'undefined' && window.innerWidth < 768 ? 65 : 105;
        const targetXPercent = distanceFromCenter * spreadMultiplier; 
        
        const targetYPercent = Math.abs(distanceFromCenter) * 15; 
        
        const targetRotation = distanceFromCenter * 8; 

        /* eslint-disable react-hooks/rules-of-hooks */
        const xOffset = useTransform(smoothProgress, [0.15, 0.5], ['0%', `${targetXPercent}%`]);
        const yOffset = useTransform(smoothProgress, [0.15, 0.5], ['0%', `${targetYPercent}%`]);
        const rotation = useTransform(smoothProgress, [0.15, 0.5], [initialRotations[idx], targetRotation]);
        const scale = useTransform(smoothProgress, [0.15, 0.5], [1 - Math.abs(distanceFromCenter) * 0.05, 1]);
        const zIndex = 10 - Math.abs(distanceFromCenter);
        /* eslint-enable react-hooks/rules-of-hooks */

        return (
          <motion.div
            key={card.id}
            style={{
              x: xOffset,
              y: yOffset,
              rotate: rotation,
              scale: scale,
              zIndex: zIndex
            }}
            className={`absolute w-[220px] sm:w-[270px] h-[290px] sm:h-[340px] rounded-3xl p-5 border flex flex-col justify-between backdrop-blur-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:z-50 cursor-pointer ${
                idx === 2 
                  ? 'border-white/20 bg-white/[0.06] shadow-[0_20px_50px_-10px_rgba(139,92,246,0.3)]' 
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
            }`}
          >
            <div 
              className={`absolute inset-0 rounded-3xl bg-gradient-to-b ${card.gradient} pointer-events-none opacity-80`} 
            />

            <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
              <span 
                className="px-2.5 py-1 rounded-full font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: `${card.accentColor}18`,
                  color: card.accentColor,
                  border: `1px solid ${card.accentColor}40`,
                }}
              >
                {card.code}
              </span>
              <span className="text-[#8a8a98] tracking-widest">{card.tag}</span>
            </div>

            <div className="relative z-10 flex flex-col gap-2 my-auto">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#ededf0] tracking-tight leading-snug">
                {card.title}
              </h3>
              <p className="text-xs text-[#8a8a98] font-light leading-relaxed line-clamp-3">
                {card.excerpt}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[8px] text-[#4f4f60] tracking-wider">
              <span>{card.coords}</span>
              <span className="text-white/60 font-semibold flex items-center gap-1 group-hover:text-white transition-colors">
                FOCUS ↗
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
