'use client';

import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useIsMounted } from '@/lib/animations';

export function ScrollProgress() {
  const mounted = useIsMounted();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
  });

  const percentage = useTransform(smoothProgress, (value) => Math.round(value * 100));

  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 z-40 hidden sm:flex items-center gap-3 pointer-events-none">
      <motion.span className="font-mono text-[11px] tracking-widest text-[#8a8a98]">
        {percentage}
      </motion.span>
      <span className="font-mono text-[10px] text-[#4f4f60]">%</span>

      <div className="relative w-8 h-8 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="2"
          />
          <motion.circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              pathLength: smoothProgress,
            }}
          />
        </svg>
      </div>
    </div>
  );
}