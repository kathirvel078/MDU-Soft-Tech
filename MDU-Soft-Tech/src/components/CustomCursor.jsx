import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const sx = useSpring(cx, { stiffness: 500, damping: 35, mass: 0.2 });
  const sy = useSpring(cy, { stiffness: 500, damping: 35, mass: 0.2 });

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqFine = window.matchMedia('(pointer: fine)');
    const mqMd = window.matchMedia('(min-width: 768px)');

    const sync = () => {
      const ok = mqFine.matches && mqMd.matches && !mqReduce.matches;
      setReduceMotion(!ok);
      setVisible(ok);
      document.documentElement.classList.toggle('custom-cursor-on', ok);
    };

    sync();
    mqReduce.addEventListener('change', sync);
    mqFine.addEventListener('change', sync);
    mqMd.addEventListener('change', sync);

    const move = (e) => {
      cx.set(e.clientX);
      cy.set(e.clientY);
    };

    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      mqReduce.removeEventListener('change', sync);
      mqFine.removeEventListener('change', sync);
      mqMd.removeEventListener('change', sync);
      window.removeEventListener('pointermove', move);
      document.documentElement.classList.remove('custom-cursor-on');
    };
  }, [cx, cy]);

  if (!visible || reduceMotion) return null;
  // if (false) return null;

 return (
  <motion.div
    aria-hidden
    className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
    style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
  >
    <motion.div
      animate={{
        scale: [1, 1.4, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="h-3 w-3 rounded-full bg-white/90 shadow-[0_0_24px_rgba(56,189,248,0.55)]"
    />
  </motion.div>
);
  
}
