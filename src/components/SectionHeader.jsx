import React from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const SectionHeader = ({ title, subtitle, badge }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16 relative z-10"
    >
      {badge && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-card border border-blue-500/30 text-cyan-400 text-xs font-mono mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <Cpu className="w-3.5 h-3.5 animate-spin-slow text-blue-400" />
          <span>{badge}</span>
        </div>
      )}
      
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
          {title}
        </span>
      </h2>

      {subtitle && (
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className="mt-4 flex items-center justify-center gap-2">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-blue-500"></div>
        <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></div>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-purple-500"></div>
      </div>
    </motion.div>
  );
};

export default SectionHeader;
