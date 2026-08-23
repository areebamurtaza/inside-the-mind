'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';

interface ArcCardData {
  id: string;
  tag: string;
  code: string;
  title: string;
  date: string;
  coords: string;
  excerpt: string;
  fullEcho: string;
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
    fullEcho: 'Before language formulated the concept of weather, the nervous system memorized the scent of earth turning cold beneath sudden rain. An imprint stored deeper than conscious recall.',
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
    fullEcho: 'A transient acoustic resonance that severed the present moment. For three seconds, every commuter in the terminal was suspended inside identical melancholy.',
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
    fullEcho: 'Gravity dissolving as a voluntary choice. The mind constructs vast architectures not bound by physics, proving that spatial reality is merely a neural projection.',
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
    fullEcho: 'In absolute sensory deprivation, the ego separates from the observer. The question does not require an answer—it exists to prove the light is still on.',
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
    fullEcho: 'Nothing moved, no word was spoken, yet the trajectory of consciousness fundamentally bifurcated. The weight of potential timelines collapsing into one reality.',
    accentColor: '#fbbf24',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
  },
];

export function CardArcCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [selectedCard, setSelectedCard] = useState<ArcCardData | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ARC_CARDS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + ARC_CARDS.length) % ARC_CARDS.length);
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    setIsDragging(false);
    const threshold = 40;
    if (info.offset.x < -threshold || info.velocity.x < -200) {
      handleNext();
    } else if (info.offset.x > threshold || info.velocity.x > 200) {
      handlePrev();
    }
  };

  return (
    <div className="w-full flex flex-col items-center select-none py-4 relative">
      {/* 3D Arc Perspective Stage */}
      <div 
        ref={containerRef}
        className="w-full relative h-[360px] sm:h-[400px] flex items-center justify-center overflow-visible"
        style={{ perspective: '1100px' }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          style={{ x: dragX }}
          className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {ARC_CARDS.map((card, index) => {
            // Compute relative offset in circular ring
            let diff = index - activeIndex;
            if (diff > ARC_CARDS.length / 2) diff -= ARC_CARDS.length;
            if (diff < -ARC_CARDS.length / 2) diff += ARC_CARDS.length;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            // Compute cylindrical 3D arc coordinates
            const angle = diff * 18; // degrees
            const xOffset = diff * 180; // px
            const zOffset = -Math.abs(diff) * 140; // push back in 3D space
            const scale = Math.max(0.78, 1 - Math.abs(diff) * 0.12);
            const opacity = Math.max(0.25, 1 - Math.abs(diff) * 0.35);

            return (
              <motion.div
                key={card.id}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  rotateY: -angle,
                  scale: scale,
                  opacity: opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                }}
                onClick={() => {
                  if (!isDragging) {
                    if (isCenter) {
                      setSelectedCard(card);
                    } else {
                      setActiveIndex(index);
                    }
                  }
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center center',
                }}
                className={`absolute w-[240px] sm:w-[270px] h-[310px] sm:h-[340px] rounded-3xl p-5 border flex flex-col justify-between backdrop-blur-2xl transition-colors duration-300 cursor-pointer ${
                  isCenter
                    ? 'bg-white/[0.06] border-white/20 shadow-[0_20px_50px_-10px_rgba(139,92,246,0.35)] z-30'
                    : 'bg-white/[0.02] border-white/10 shadow-lg z-10 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                {/* Ambient Card Specular Glare Glow */}
                <div 
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-b ${card.gradient} pointer-events-none opacity-80`} 
                />

                {/* Top Badge & Code */}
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

                {/* Card Title & Excerpt */}
                <div className="relative z-10 flex flex-col gap-2 my-auto">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#ededf0] tracking-tight leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#8a8a98] font-light leading-relaxed line-clamp-3">
                    {card.excerpt}
                  </p>
                </div>

                {/* Bottom Card Footer */}
                <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[8px] text-[#4f4f60] tracking-wider">
                  <span>{card.coords}</span>
                  <span className="text-white/60 font-semibold flex items-center gap-1">
                    {isCenter ? 'EXPAND ↗' : 'FOCUS'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Carousel Controls & Dot Navigation */}
      <div className="flex items-center gap-6 mt-4 z-20">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous card"
          className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] text-[#ededf0] flex items-center justify-center font-mono text-xs transition-all cursor-pointer"
        >
          ←
        </button>

        {/* Indicator Dots */}
        <div className="flex gap-2 items-center">
          {ARC_CARDS.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${card.title}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex 
                  ? 'w-6 bg-violet-400 shadow-[0_0_8px_#8b5cf6]' 
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next card"
          className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] text-[#ededf0] flex items-center justify-center font-mono text-xs transition-all cursor-pointer"
        >
          →
        </button>
      </div>

      {/* Interactive Modal Focus Mode on Click */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-white/20 bg-void/95 shadow-[0_25px_60px_-15px_rgba(139,92,246,0.4)] overflow-hidden"
            >
              <div 
                className={`absolute inset-0 bg-gradient-to-b ${selectedCard.gradient} pointer-events-none opacity-60`} 
              />

              {/* Modal Top Metadata */}
              <div className="relative z-10 flex items-center justify-between font-mono text-xs mb-6">
                <span 
                  className="px-3 py-1 rounded-full font-bold tracking-wider"
                  style={{
                    backgroundColor: `${selectedCard.accentColor}25`,
                    color: selectedCard.accentColor,
                    border: `1px solid ${selectedCard.accentColor}50`,
                  }}
                >
                  {`${selectedCard.code} // ${selectedCard.tag}`}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="w-7 h-7 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.15] text-white flex items-center justify-center text-sm cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Title & Date */}
              <div className="relative z-10 space-y-2 mb-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#ededf0]">
                  {selectedCard.title}
                </h3>
                <div className="flex items-center gap-3 font-mono text-[10px] text-[#8a8a98]">
                  <span>{selectedCard.date}</span>
                  <span>•</span>
                  <span>{selectedCard.coords}</span>
                </div>
              </div>

              {/* Deep Narrative Reflection */}
              <div className="relative z-10 p-5 rounded-2xl bg-white/[0.03] border border-white/10 mb-6">
                <p className="text-sm sm:text-base text-[#ededf0]/90 font-light leading-relaxed">
                  &ldquo;{selectedCard.fullEcho}&rdquo;
                </p>
              </div>

              {/* Modal Bottom Bar */}
              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#4f4f60] pt-2 border-t border-white/10">
                <span>RECALL FIDELITY: 99.8%</span>
                <span className="text-emerald-400 font-bold">SYNAPSE ACTIVE</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
