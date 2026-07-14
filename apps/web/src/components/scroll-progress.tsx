'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const easedProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.24,
  });
  const progress = prefersReducedMotion ? scrollYProgress : easedProgress;

  return (
    <>
      <div className="arcana-scroll-progress-track" aria-hidden="true">
        <motion.div
          className="arcana-scroll-progress-fill"
          style={{ scaleX: progress }}
        />
      </div>
      <div
        className="arcana-scroll-spine pointer-events-none fixed right-3 top-[calc(var(--site-header-height)+1rem)] z-20 hidden h-[calc(100vh-var(--site-header-height)-2rem)] w-px lg:block"
        aria-hidden="true"
      >
        <motion.div
          className="arcana-scroll-spine__fill"
          style={{ scaleY: progress }}
        />
      </div>
    </>
  );
}
