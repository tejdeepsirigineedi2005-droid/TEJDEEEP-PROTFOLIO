import React from 'react';
import { motion, useScroll } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 z-50 origin-left shadow-[0_0_12px_rgba(59,130,246,0.8)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgress;
