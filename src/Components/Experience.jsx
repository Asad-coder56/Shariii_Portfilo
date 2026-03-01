import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    title: 'Front-End Developer',
    company: 'MeshSQ',
    period: 'Sep 2025 – Present',
    description: [
      'Building responsive and visually engaging interfaces using HTML, CSS, Bootstrap, Tailwind, JavaScript, and React.js.',
      'Converting UI/UX designs into clean, reusable, and accessible code.',
      'Collaborating with designers and teams to deliver high-quality products.',
      'Improving responsiveness, performance, and overall user experience.',
    ],
    color: 'cyan',
  },
  {
    title: 'Web Development Intern',
    company: 'Meta System, Mianwali',
    period: 'Jan 2024 – Jun 2024',
    description: [
      'Developed responsive web interfaces and UI components using HTML, CSS, Bootstrap, Tailwind, JavaScript, and React.',
      'Collaborated with cross‑functional teams to implement user‑friendly designs.',
      'Maintained and updated web applications to enhance performance and user experience.',
      'Gained hands‑on experience with modern front‑end technologies and best practices.',
    ],
    color: 'fuchsia',
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="experience" className="py-20 bg-gray-900" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-white mb-12 font-orbitron"
        >
          Work Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(6,182,212,0.3)' }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 transition-all"
            >
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <p className={`text-${exp.color}-400 font-medium`}>{exp.company}</p>
                </div>
                <span className={`bg-${exp.color}-500/20 text-${exp.color}-400 text-sm font-semibold px-3 py-1 rounded-full border border-${exp.color}-500/30`}>
                  {exp.period}
                </span>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;