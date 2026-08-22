'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ChoppedRevealProps {
  children: ReactNode;
  slices?: number;
  direction?: 'horizontal' | 'vertical';
  stagger?: number;
  className?: string;
}

export function ChoppedReveal({
  children,
  slices = 4,
  direction = 'vertical',
  stagger = 0.1,
  className = '',
}: ChoppedRevealProps) {
  const sliceElements = Array.from({ length: slices }).map((_, i) => {
    const isHorizontal = direction === 'horizontal';
    
    // Calculate clip-path percentages
    const step = 100 / slices;
    const start = i * step;
    const end = start + step;
    
    // clip-path: inset(top right bottom left)
    const clipPath = isHorizontal
      ? `inset(0 ${100 - end}% 0 ${start}%)` // Slice columns
      : `inset(${start}% 0 ${100 - end}% 0)`; // Slice rows
      
    // Initial offset for the animation
    const initialOffset = i % 2 === 0 ? 30 : -30;
    const initialX = isHorizontal ? 0 : initialOffset;
    const initialY = isHorizontal ? initialOffset : 0;

    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: initialX, y: initialY, scale: 0.95 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 0.8,
          delay: i * stagger,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          clipPath,
          position: i === 0 ? 'relative' : 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: slices - i,
        }}
      >
        {children}
      </motion.div>
    );
  });

  return <div className={`relative ${className}`}>{sliceElements}</div>;
}
