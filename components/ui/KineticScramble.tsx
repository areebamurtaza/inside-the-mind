'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useInView } from 'motion/react';

interface KineticScrambleProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p' | 'div';
  scrambleSpeed?: number;
  triggerOnHover?: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#§∆∑░▒▓/<>*+';

export function KineticScramble({
  text,
  className = '',
  as: Component = 'span',
  scrambleSpeed = 28,
  triggerOnHover = true,
}: KineticScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const hasTriggeredRef = useRef(false);

  const startScramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);

    const length = text.length;
    let iteration = 0;
    const maxIterations = length + 8;

    const interval = setInterval(() => {
      setDisplayText(() => {
        return text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '\n') return char;
            if (index < iteration - 4) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');
      });

      iteration += 0.65;

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, scrambleSpeed);

    return () => clearInterval(interval);
  }, [text, scrambleSpeed, isScrambling]);

  // Trigger once when entering view
  useEffect(() => {
    if (isInView && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      startScramble();
    } else if (!isInView) {
      hasTriggeredRef.current = false;
    }
  }, [isInView, startScramble]);

  const handleMouseEnter = () => {
    if (triggerOnHover && !isScrambling) {
      startScramble();
    }
  };

  return React.createElement(
    Component,
    {
      ref: containerRef,
      onMouseEnter: handleMouseEnter,
      className: `cursor-default select-none ${className}`,
    },
    displayText
  );
}
