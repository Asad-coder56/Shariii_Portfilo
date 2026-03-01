import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    title: 'AI‑Integrated Academic Management System',
    icon: 'AI',
    description: 'Full‑stack platform with AI analytics for student‑teacher interaction.',
    points: [
      'React frontend with secure authentication & file upload',
      'FastAPI backend, PDF report generation, AI‑powered insights',
      'Automated admin tasks, intelligent performance analytics',
    ],
    tags: ['React', 'FastAPI', 'AI'],
    gradient: 'from-cyan-400 to-blue-600',
  },
  {
    title: 'Multiple Website Development',
    icon: 'WEB',
    description: 'Responsive websites using modern stack & WordPress.',
    points: [
      'HTML, CSS, JavaScript, Bootstrap, React.js for UI',
      'Custom WordPress themes and plugins for clients',
      'Fully responsive, user‑friendly interfaces',
    ],
    tags: ['React', 'WordPress', 'Bootstrap'],
    gradient: 'from-fuchsia-500 to-cyan-400',
  },
];

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="projects" className="py-20 bg-gaming-dark" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-white mb-12 font-orbitron"
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ y: -8, boxShadow: '0 0 30px rgba(6,182,212,0.4)' }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white font-bold text-xl mb-4 shadow-[0_0_15px_rgba(6,182,212,0.5)]`}
              >
                {project.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-300 mb-4">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-cyan-500/20 text-cyan-400 text-xs px-3 py-1 rounded-full font-medium border border-cyan-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;