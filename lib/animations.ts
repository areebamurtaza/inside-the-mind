import { useSyncExternalStore } from 'react';
import type { Variants, Transition } from 'motion/react';

export const TRANSITIONS: Record<string, Transition> = {
  smooth: { 
    duration: 1.2, 
    ease: [0.16, 1, 0.3, 1] as const 
  },
  springSlow: { 
    type: 'spring', 
    stiffness: 45, 
    damping: 20, 
    mass: 1 
  },
  springSnappy: { 
    type: 'spring', 
    stiffness: 120, 
    damping: 14 
  },
  fade: { 
    duration: 0.8, 
    ease: [0.25, 0.1, 0.25, 1] as const 
  },
};

export const FADE_UP_VARIANTS: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30, 
    filter: 'blur(8px)' 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1] 
    },
  },
};

const emptySubscribe = () => () => {};

export function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}