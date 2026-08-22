'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookEnvelopeCardProps {
  title: string;
  excerpt: string;
  content: string;
  date?: string;
  delay?: number;
}

export function BookEnvelopeCard({ title, excerpt, content, date = '00:00:00', delay = 0 }: BookEnvelopeCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      className="relative w-full perspective-1000"
    >
      <motion.div
        layout
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full p-5 rounded-2xl cursor-pointer transition-colors duration-500 overflow-hidden ${
          isOpen ? 'bg-white/[0.05] border-white/20' : 'bg-white/[0.02] border-white/10 hover:border-white/30'
        } border backdrop-blur-md`}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Cover / Header */}
        <motion.div layout className="flex justify-between items-start gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] text-[#8b5cf6] tracking-widest">{date}</span>
            <h4 className="font-sans font-semibold text-[#ededf0] text-sm leading-tight">{title}</h4>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-white/50"
          >
            ↓
          </motion.div>
        </motion.div>

        {/* Excerpt (Visible when closed) */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 font-mono text-[10px] text-[#8a8a98] line-clamp-2"
            >
              {excerpt}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content (Visible when open - Book/Envelope unfold effect) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, rotateX: -45, transformOrigin: 'top' }}
              animate={{ opacity: 1, height: 'auto', rotateX: 0 }}
              exit={{ opacity: 0, height: 0, rotateX: -45 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="mt-4 pt-4 border-t border-white/10 font-sans text-xs text-[#8a8a98] leading-relaxed"
            >
              {content}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
