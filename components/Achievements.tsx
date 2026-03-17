import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../constants';
import { useScrollReveal, fadeUp, staggerContainer } from '../hooks/useScrollReveal';

export const Achievements: React.FC = () => {
  const heading = useScrollReveal();
  const grid = useScrollReveal();

  return (
    <section id="achievements" className="py-20 bg-primary/5 dark:bg-transparent relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">

        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Achievements</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards */}
        <motion.div
          ref={grid.ref}
          animate={grid.controls}
          initial="hidden"
          variants={staggerContainer(0.18)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -1, boxShadow: '0 4px 14px -6px rgba(79,110,247,0.15)', transition: { duration: 0.5, ease: 'easeOut' } }}
              className="bg-white dark:bg-slate-800 p-8 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex items-start"
            >
              <motion.div
                className="flex-shrink-0 bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-5"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 60, damping: 20 }}
              >
                <Award className="w-6 h-6 text-yellow-600 dark:text-yellow-500" />
              </motion.div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};