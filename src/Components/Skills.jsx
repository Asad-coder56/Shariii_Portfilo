import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const technicalSkills = [
    { category: 'Programming Languages', skills: 'JavaScript, HTML5, CSS3, SQL' },
    { category: 'Frameworks & Libraries', skills: 'React.js, Node.js, Bootstrap, FastAPI' },
    { category: 'Databases', skills: 'MySQL' },
    { category: 'Tools & Technologies', skills: 'Git, WordPress, AI Integration' },
    { category: 'Development Skills', skills: 'Full‑Stack, Responsive Design, RESTful APIs' },
  ];

  const coreCompetencies = ['Problem Solving', 'Communication', 'Adaptability', 'Teamwork', 'Time Management'];

  return (
    <section id="skills" className="py-20 bg-gray-900" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-white mb-12 font-orbitron"
        >
          Skills & Competencies
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Technical Skills</h3>
            <div className="space-y-4">
              {technicalSkills.map((item, i) => (
                <div key={i}>
                  <p className="font-semibold text-cyan-400">{item.category}</p>
                  <p className="text-gray-300">{item.skills}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {coreCompetencies.map((comp) => (
                <motion.span
                  key={comp}
                  whileHover={{ scale: 1.1 }}
                  className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                >
                  {comp}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;