import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-20 bg-gaming-dark" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-white mb-12 font-orbitron"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg text-gray-300 mx-auto"
        >
          <p className="leading-relaxed">
            Motivated Software Engineering graduate and Front-End Developer currently working at <strong className="text-cyan-400">MeshSQ</strong>.
            Experienced in building responsive, user-friendly interfaces using HTML, CSS, JavaScript, and React.
            Passionate about writing clean, accessible code, improving user experience, and continuously learning while contributing to innovative and collaborative projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-3xl p-8 text-center md:flex md:items-center md:justify-between border border-cyan-500/20"
        >
          <div>
            <h3 className="text-2xl font-semibold text-white">Bachelor of Science in Software Engineering</h3>
            <p className="text-cyan-400 font-medium">The University of Mianwali · 2021 – 2025</p>
            <p className="text-gray-400 mt-1">CGPA: 3.36 / 4.0</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              Recent graduate
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;