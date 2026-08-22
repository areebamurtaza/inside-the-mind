'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { MenuOverlay } from './MenuOverlay';

const NAV_ITEMS = [
  { label: 'INSIDE THE MIND', href: '/' },
  { label: 'BEYOND THE MIND', href: '/beyond' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 sm:top-7 md:top-8 left-0 right-0 z-40 px-6 sm:px-10 md:px-16 lg:px-20 pointer-events-none"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between w-full">
          {/* Left — Subtle brand anchor */}
          <div className="pointer-events-auto w-32 hidden sm:block">
            <span className="font-mono text-[9px] tracking-widest text-[#4f4f60] uppercase select-none">
              EXP // V2
            </span>
          </div>

          {/* Center — Page Switcher Pill */}
          <div className="pointer-events-auto flex items-center p-1 rounded-full glass-organic border border-white/10 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-3.5 sm:px-5 py-1.5 rounded-full font-mono text-[9px] sm:text-[10px] tracking-widest uppercase transition-colors duration-300 cursor-pointer"
                  style={{ color: isActive ? '#ededf0' : '#4f4f60' }}
                >
                  {/* Sliding active pill indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/20 shadow-[0_0_12px_rgba(139,92,246,0.2)]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right — Index button (unchanged) */}
          <div className="pointer-events-auto w-32 flex justify-end">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Chapter Index"
              className="px-4 py-1.5 rounded-full glass-organic text-xs tracking-widest uppercase text-[#8a8a98] hover:text-white hover:border-white/40 transition-all cursor-pointer shadow-lg"
            >
              INDEX
            </button>
          </div>
        </div>
      </motion.header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}