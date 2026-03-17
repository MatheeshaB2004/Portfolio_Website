import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';
import { PROJECTS } from '../constants';
import { useScrollReveal, fadeUp, staggerContainer } from '../hooks/useScrollReveal';

export const Projects: React.FC = () => {
  const heading = useScrollReveal();
  const grid = useScrollReveal();

  return (
    <section id="projects" className="scroll-mt-20 py-20 relative overflow-hidden">
      <div className="ambient-orb ambient-orb-cyan orb-top-right" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Projects</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of my academic and personal projects demonstrating my technical capabilities.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          ref={grid.ref}
          animate={grid.controls}
          initial="hidden"
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{
                y: -1,
                boxShadow: '0 4px 14px -6px rgba(79,110,247,0.15)',
                transition: { duration: 0.5, ease: 'easeOut' },
              }}
              className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col h-full"
            >
              {/* Image area with zoom */}
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center overflow-hidden">
                <div>
                  <Code2 className="w-16 h-16 text-gray-400 dark:text-slate-500 group-hover:text-primary transition-colors duration-500" />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">{project.description}</p>
                {project.role && (
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-4 italic">Role: {project.role}</p>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.0 }}
                      className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs rounded-md cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-slate-700 mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.05, color: '#2563eb' }}
                    className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, color: '#2563eb' }}
                    className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};