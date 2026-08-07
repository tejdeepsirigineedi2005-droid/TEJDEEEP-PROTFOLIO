import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  Send, 
  Cpu, 
  CircuitBoard, 
  Zap, 
  Terminal, 
  Sparkles,
  Layers,
  ChevronDown
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const titlesToType = [
  "VLSI Design Engineer",
  "Embedded Systems Developer",
  "FPGA Hardware Architect",
  "Verilog HDL Programmer",
  "AI Hardware Specialist"
];

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typing effect logic
  useEffect(() => {
    if (subIndex === titlesToType[textIndex].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setTextIndex((prev) => (prev + 1) % titlesToType.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, textIndex, reverse]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setBlink((prev) => !prev), 500);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = () => {
    // Generate simulated resume download / trigger alert
    const link = document.createElement('a');
    link.href = '#';
    alert("Downloading Tejdeep Sirigineedi's VLSI Resume (PDF)...");
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      
      {/* Ambient background glow spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content & Actions */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col text-left space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-cyan-500/40 text-xs font-mono text-cyan-300 w-fit shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <span>Available for VLSI & Embedded Internships</span>
            </div>

            {/* Main Heading / Name */}
            <div>
              <p className="text-indigo-400 font-mono text-sm uppercase tracking-widest font-semibold mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                Hello World, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Tejdeep <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300">
                  Sirigineedi
                </span>
              </h1>
            </div>

            {/* Primary Designation */}
            <div className="text-xl sm:text-2xl font-medium text-slate-300 flex items-center flex-wrap gap-2">
              <span className="text-slate-400">Electronics & Communication Engineering Student</span>
            </div>

            {/* Dynamic Typing Title */}
            <div className="h-10 flex items-center">
              <div className="px-4 py-2 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-cyan-300 font-mono text-sm sm:text-base flex items-center gap-2 shadow-inner">
                <Cpu className="w-4 h-4 text-purple-400 animate-spin-slow" />
                <span>{titlesToType[textIndex].substring(0, subIndex)}</span>
                <span className={`inline-block w-2 h-4 bg-cyan-400 ${blink ? 'opacity-100' : 'opacity-0'}`}></span>
              </div>
            </div>

            {/* Core Competencies Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["VLSI", "Embedded Systems", "FPGA", "Verilog HDL"].map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900/70 border border-indigo-500/30 text-slate-300 text-xs font-mono font-semibold flex items-center gap-1.5 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Zap className="w-3 h-3 text-cyan-400" />
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleDownloadResume}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm flex items-center gap-3 shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:shadow-[0_0_35px_rgba(139,92,246,0.7)] transition-all duration-300 border border-blue-400/30"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#contact"
                className="px-7 py-3.5 rounded-2xl glass-button text-slate-100 font-semibold text-sm flex items-center gap-3 hover:border-cyan-400/60 shadow-lg"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </motion.a>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-4 pt-2 text-slate-400">
              <span className="text-xs font-mono text-slate-500">CONNECT:</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                title="GitHub Profile"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                title="LinkedIn Profile"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:tejdeepsirigineedi@example.com"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                title="Send Email"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Hardware VLSI Silicon IC Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Outer Glowing Ring */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              
              {/* Spinning Circuit Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/30 animate-spin-slow"></div>
              <div className="absolute inset-3 rounded-full border border-purple-500/20 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '18s' }}></div>

              {/* Glass IC Silicon Chip Centerpiece */}
              <motion.div
                whileHover={{ rotateY: 15, rotateX: -10 }}
                className="w-56 h-56 sm:w-72 sm:h-72 glass-panel rounded-3xl p-6 relative flex flex-col justify-between items-center shadow-[0_0_40px_rgba(59,130,246,0.3)] border border-cyan-500/40 group overflow-hidden"
              >
                {/* Chip Pin Outlines */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-3 -mt-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-1.5 h-3 bg-cyan-400/60 rounded-b"></div>
                  ))}
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-3 -mb-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-1.5 h-3 bg-purple-400/60 rounded-t"></div>
                  ))}
                </div>

                {/* Microprocessor Core graphic */}
                <div className="flex-1 w-full flex flex-col items-center justify-center relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600/30 via-indigo-600/40 to-purple-600/30 border border-cyan-400/50 flex items-center justify-center relative shadow-[0_0_25px_rgba(6,182,212,0.4)]">
                    <CircuitBoard className="w-12 h-12 text-cyan-300 animate-pulse" />
                    {/* Corner Silicon Pins */}
                    <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-cyan-400"></div>
                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-400"></div>
                    <div className="absolute bottom-1 left-1 w-2 h-2 rounded-full bg-purple-400"></div>
                    <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-cyan-400"></div>
                  </div>

                  <div className="mt-4 text-center">
                    <div className="text-xs font-mono text-cyan-400 tracking-wider">TEJDEEP-VLSI-X1</div>
                    <div className="text-[10px] font-mono text-slate-400">RTL ARCHITECTURE • 2027</div>
                  </div>
                </div>

                {/* Floating Tech Badges around Chip */}
                <div className="w-full flex justify-between items-center pt-2 border-t border-indigo-500/20 text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Sparkles className="w-3 h-3" /> Verilog HDL
                  </span>
                  <span className="flex items-center gap-1 text-purple-400">
                    <Layers className="w-3 h-3" /> FPGA RTL
                  </span>
                </div>
              </motion.div>

              {/* Floating Stat Pill 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-2 glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-purple-500/40 shadow-lg"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Radix-4 Multiplier</div>
                  <div className="text-[10px] text-purple-300 font-mono">Verilog & ModelSim</div>
                </div>
              </motion.div>

              {/* Floating Stat Pill 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-2 glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-cyan-500/40 shadow-lg"
              >
                <div className="w-8 h-8 rounded-xl bg-cyan-600/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Expected Grad 2027</div>
                  <div className="text-[10px] text-cyan-300 font-mono">Swarnandhra ECE</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* Bottom Scroll Arrow Indicator */}
        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">Explore Profile</span>
            <ChevronDown className="w-5 h-5 animate-bounce text-cyan-400" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
