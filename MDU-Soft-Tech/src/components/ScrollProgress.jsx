import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, rgba(56,189,248,0.15) 0%, #38bdf8 35%, #a78bfa 72%, #22d3ee 100%)',
        boxShadow: '0 0 24px rgba(56,189,248,0.45)',
      }}
    />
  );
}
