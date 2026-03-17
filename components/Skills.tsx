import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SKILLS } from '../constants';
import { useScrollReveal, fadeUp, scaleUp, staggerContainer } from '../hooks/useScrollReveal';

export const Skills: React.FC = () => {
  const heading = useScrollReveal();
  const grid = useScrollReveal();

  return (
    <section id="skills" className="scroll-mt-20 py-20 bg-gray-50 dark:bg-transparent relative overflow-hidden">
      <div className="ambient-orb ambient-orb-indigo orb-center-left" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Skills</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Category cards — no y/x movement, just CSS shadow on hover */}
        <motion.div
          ref={grid.ref}
          animate={grid.controls}
          initial="hidden"
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {SKILLS.map((category) => (
            <motion.div
              key={category.title}
              variants={scaleUp}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-shadow duration-500"
              whileHover={{ y: -1, boxShadow: '0 4px 14px -6px rgba(79,110,247,0.15)', transition: { duration: 0.5, ease: 'easeOut' } }}
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center pb-4 border-b border-gray-100 dark:border-slate-700">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between group cursor-default"
                  >
                    <span className="text-gray-700 dark:text-gray-300 font-medium group-hover:text-primary transition-colors duration-300">
                      {skill}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-gray-300 dark:text-slate-600 group-hover:text-primary transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};