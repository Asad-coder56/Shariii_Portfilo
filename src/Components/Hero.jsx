import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Icons
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Hero = () => {
  const roles = ['Front-End Developer', 'React Specialist', 'UI Enthusiast'];
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typing effect
  useEffect(() => {
    if (subIndex === roles[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, roles]);

  useEffect(() => {
    setText(roles[index].substring(0, subIndex));
  }, [subIndex, index, roles]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gaming-dark pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">Shariq Shah</span>
            </h1>
            <div className="h-16 mt-4">
              <p className="text-2xl md:text-3xl text-gray-300">
                I'm a <span className="font-semibold text-cyan-400 border-r-2 border-cyan-400 pr-1 animate-pulse">{text}</span>
              </p>
            </div>
            <p className="text-gray-400 mt-6 max-w-2xl text-lg">
              Software Engineering Graduate & Front-End Developer at MeshSQ. I craft responsive, accessible interfaces with React and modern tools.
            </p>

            {/* Contact Pills */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
              <span className="inline-flex items-center gap-2 bg-gray-900/70 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-500/30 text-gray-300">
                <PhoneIcon /> +92 308 5653732
              </span>
              <span className="inline-flex items-center gap-2 bg-gray-900/70 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-500/30 text-gray-300">
                <MailIcon /> shariqshah711@gmail.com
              </span>
              <span className="inline-flex items-center gap-2 bg-gray-900/70 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-500/30 text-gray-300">
                <LocationIcon /> Mianwali, Pakistan
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition"
              >
                Hire me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="border-2 border-cyan-500 text-cyan-400 px-8 py-3 rounded-full font-medium hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition"
              >
                View work
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-shrink-0"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-cyan-500 to-fuchsia-600 flex items-center justify-center text-white text-8xl font-bold shadow-2xl relative overflow-hidden border-4 border-cyan-400/50">
              <span>SS</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-white/20"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;