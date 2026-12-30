import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: EDITORIAL_EASE },
          }}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #292044 0%, #211B3A 45%, #171329 100%)',
          }}
          className="pointer-events-none fixed inset-0 z-[80] flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center px-6 text-center"
          >
            <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C8C0E4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42D9E8]" />
              <span>ARENA &amp; TABLE HOUSE</span>
            </div>

            <span className="mt-3 font-display text-5xl font-extrabold uppercase tracking-[0.06em] text-[#F5F2FF] sm:text-6xl">
              GAMERS DEN
            </span>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE, delay: 0.12 }}
              className="mt-4 h-[2px] w-44 origin-left bg-[#FF6B35]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
