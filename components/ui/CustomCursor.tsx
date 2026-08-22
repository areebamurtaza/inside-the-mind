'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'drag' | 'explore' | 'pointer'>('default');

  const cursorX = useSpring(0, { stiffness: 450, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 450, damping: 28 });

  const auraX = useSpring(0, { stiffness: 140, damping: 22 });
  const auraY = useSpring(0, { stiffness: 140, damping: 22 });

  useEffect(() => {
    // Only enable custom cursor on non-touch desktop screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      auraX.set(e.clientX);
      auraY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="drag"]') || target?.closest('.cursor-grab')) {
        setCursorMode('drag');
      } else if (target?.closest('button') || target?.closest('a') || target?.closest('.cursor-pointer')) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, auraX, auraY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      {/* Diffuse Ambient Halo */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorMode === 'drag' ? 1.4 : cursorMode === 'pointer' ? 1.2 : 1,
        }}
        className="w-28 h-28 rounded-full bg-gradient-to-tr from-violet-500/20 to-cyan-400/20 blur-xl pointer-events-none"
      />

      {/* Primary Specular Dot & Context Label */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorMode === 'drag' ? 1.6 : cursorMode === 'pointer' ? 1.3 : 1,
        }}
        className="relative flex items-center justify-center pointer-events-none"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.8)]" />
        
        {cursorMode === 'drag' && (
          <span className="absolute top-4 font-mono text-[8px] tracking-widest text-violet-300 font-bold px-1.5 py-0.5 rounded bg-black/80 border border-violet-400/40 shadow-lg whitespace-nowrap">
            DRAG ↔
          </span>
        )}
      </motion.div>
    </div>
  );
}