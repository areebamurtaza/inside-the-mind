'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ThoughtCard {
  id: string;
  index: string;
  tag: string;
  frequency: string;
  title: string;
  excerpt: string;
  fullThought: string;
  accent: {
    border: string;
    glow: string;
    text: string;
    badge: string;
  };
  idleTransform: {
    x: number;
    y: number;
    rotate: number;
  };
  openTransform: {
    x: number;
    y: number;
    rotate: number;
  };
}

const THOUGHT_FRAGMENTS: ThoughtCard[] = [
  {
    id: 'frag-01',
    index: '01',
    tag: 'OLFACTORY ECHO',
    frequency: '44.1 kHz',
    title: 'Rain on Warm Asphalt',
    excerpt: 'A sudden sensory flashback pulling structure from the void.',
    fullThought: 'Petrichor and distant thunder from a summer evening twenty years ago. The sensation returned before the memory had a name.',
    accent: {
      border: 'border-violet-500/40 hover:border-violet-400',
      glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]',
      text: 'text-violet-300',
      badge: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    },
    idleTransform: { x: -16, y: -10, rotate: -6 },
    openTransform: { x: -70, y: -45, rotate: -12 },
  },
  {
    id: 'frag-02',
    index: '02',
    tag: 'AUDITORY TRACE',
    frequency: '880 Hz',
    title: 'A Melody in Transit',
    excerpt: 'A forgotten tune heard once in an unfamiliar station.',
    fullThought: 'The name and composer are gone, but the melancholic harmonic curve remained permanently etched into the auditory cortex.',
    accent: {
      border: 'border-cyan-400/40 hover:border-cyan-300',
      glow: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]',
      text: 'text-cyan-300',
      badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    },
    idleTransform: { x: 0, y: 0, rotate: 2 },
    openTransform: { x: -20, y: 15, rotate: -3 },
  },
  {
    id: 'frag-03',
    index: '03',
    tag: 'REM RESIDUE',
    frequency: '4.5 Hz',
    title: 'Flight Without Wings',
    excerpt: 'Stepping off a high ledge and drifting skyward.',
    fullThought: 'A recurrent nocturnal drift where gravity loosens into fluid buoyancy. An effortless ascent governed purely by subconscious intent.',
    accent: {
      border: 'border-pink-400/40 hover:border-pink-300',
      glow: 'hover:shadow-[0_0_30px_rgba(244,114,182,0.35)]',
      text: 'text-pink-300',
      badge: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
    },
    idleTransform: { x: 14, y: 12, rotate: 6 },
    openTransform: { x: 40, y: -35, rotate: 8 },
  },
  {
    id: 'frag-04',
    index: '04',
    tag: 'QUALIA PROMPT',
    frequency: '420 THz',
    title: 'The Midnight Question',
    excerpt: 'Does consciousness observe itself, or only memories?',
    fullThought: 'When awareness turns inward, what is looking? The observer and the observed dissolve into a singular indivisible point of light.',
    accent: {
      border: 'border-amber-400/40 hover:border-amber-300',
      glow: 'hover:shadow-[0_0_30px_rgba(251,191,36,0.35)]',
      text: 'text-amber-300',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    },
    idleTransform: { x: 26, y: -4, rotate: -2 },
    openTransform: { x: 80, y: 25, rotate: 14 },
  },
];

export function ThoughtDeck() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const activeCard = THOUGHT_FRAGMENTS.find((c) => c.id === activeCardId);

  return (
    <div className="relative w-full flex flex-col items-center py-6">
      {/* Interactive Deck Header / Hint */}
      <div className="w-full flex items-center justify-between pb-3 mb-2 font-mono text-[10px] text-[#8a8a98]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
          <span className="uppercase tracking-widest text-[#ededf0] font-semibold">
            MEMORY ARCHIVE ENVELOPE
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="px-3 py-1 rounded-full border border-white/20 bg-white/[0.04] text-[9px] uppercase tracking-widest text-[#8b5cf6] hover:text-white hover:border-violet-400/60 transition-all cursor-pointer shadow-md"
        >
          {isOpen ? 'COLLAPSE ENVELOPE [×]' : 'UNFOLD THOUGHTS [↻]'}
        </button>
      </div>

      {/* 3D Stack / Envelope Area */}
      <div 
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => {
          if (!activeCardId) setIsOpen(false);
        }}
        className="relative w-full min-h-[300px] sm:min-h-[340px] flex items-center justify-center cursor-pointer perspective-1000 my-2 select-none"
      >
        {THOUGHT_FRAGMENTS.map((card, idx) => {
          const transform = isOpen ? card.openTransform : card.idleTransform;
          const isSelected = activeCardId === card.id;

          return (
            <motion.div
              key={card.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveCardId(isSelected ? null : card.id);
                setIsOpen(true);
              }}
              animate={{
                x: isSelected ? 0 : transform.x,
                y: isSelected ? -10 : transform.y,
                rotate: isSelected ? 0 : transform.rotate,
                scale: isSelected ? 1.06 : isOpen ? 1.02 : 1 - idx * 0.02,
                zIndex: isSelected ? 30 : idx + 10,
              }}
              whileHover={{
                scale: isSelected ? 1.08 : 1.06,
                y: transform.y - 12,
                zIndex: 25,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 22,
                mass: 0.8,
              }}
              className={`absolute w-60 sm:w-72 md:w-80 p-4 sm:p-5 rounded-2xl glass-organic border ${card.accent.border} ${card.accent.glow} shadow-2xl backdrop-blur-2xl flex flex-col justify-between transition-shadow duration-300 cursor-pointer`}
              style={{
                top: '50%',
                left: '50%',
                marginTop: '-110px',
                marginLeft: '-120px',
              }}
            >
              {/* Card Top Metadata */}
              <div className="flex items-center justify-between font-mono text-[9px] mb-3">
                <span className={`px-2 py-0.5 rounded-md border font-semibold ${card.accent.badge}`}>
                  {`${card.index} // ${card.tag}`}
                </span>
                <span className="text-[#8a8a98] tracking-widest">{card.frequency}</span>
              </div>

              {/* Card Title & Content */}
              <div className="space-y-1.5 my-auto">
                <h4 className="font-display font-bold text-sm sm:text-base text-[#ededf0] tracking-tight">
                  {card.title}
                </h4>
                <p className="text-xs text-[#8a8a98] font-light line-clamp-2 leading-relaxed">
                  {card.excerpt}
                </p>
              </div>

              {/* Card Footer Tap Prompt */}
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10 font-mono text-[9px] text-[#4f4f60]">
                <span className={`${card.accent.text} font-semibold`}>
                  {isSelected ? 'ACTIVE // EXAMINING' : 'CLICK TO RECALL →'}
                </span>
                <span className="text-white/40">FRAG_{card.index}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Modal / Thought Detail Callout */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full max-w-lg mt-4 p-5 rounded-2xl glass-organic border ${activeCard.accent.border} shadow-2xl backdrop-blur-2xl flex flex-col gap-2.5 z-40`}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className={activeCard.accent.text}>RECALLED IMPULSE:</span>
                <span className="text-[#ededf0] font-bold">{activeCard.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCardId(null)}
                className="text-xs font-mono text-[#8a8a98] hover:text-white transition-colors cursor-pointer"
              >
                [ CLOSE ]
              </button>
            </div>
            <p className="text-fluid-body text-[#ededf0] font-light italic leading-relaxed">
              &ldquo;{activeCard.fullThought}&rdquo;
            </p>
            <div className="flex justify-between items-center font-mono text-[9px] text-[#4f4f60] pt-1">
              <span>FREQUENCY: {activeCard.frequency}</span>
              <span className="text-violet-400">LATENT RECONSTRUCTION: COMPLETE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
