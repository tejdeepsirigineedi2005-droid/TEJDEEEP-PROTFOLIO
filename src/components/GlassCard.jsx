import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = true, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6, transition: { duration: 0.2 } } : {}}
      className={`glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 ${
        hover ? 'hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]' : ''
      } ${className}`}
    >
      {/* Top right subtle cyber accent corner line */}
      <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-40">
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-cyan-400 to-transparent"></div>
        <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-cyan-400 to-transparent"></div>
      </div>
      
      {children}
    </motion.div>
  );
};

export default GlassCard;
