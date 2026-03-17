import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION } from '../constants';
import { useScrollReveal, fadeUp, fadeLeft, staggerContainer } from '../hooks/useScrollReveal';

export const Education: React.FC = () => {
  const heading = useScrollReveal();
  const list = useScrollReveal();

  return (
    <section id="education" className="scroll-mt-20 py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">

        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Education</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards */}
        <motion.div
          ref={list.ref}
          animate={list.controls}
          initial="hidden"
          variants={staggerContainer(0.18)}
          className="max-w-4xl mx-auto space-y-8"
        >
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={index}
              variants={fadeLeft}
              whileHover={{ y: -1, boxShadow: '0 4px 14px -6px rgba(79,110,247,0.15)', transition: { duration: 0.5, ease: 'easeOut' } }}
              className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-slate-700 relative overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <GraduationCap className="text-primary w-6 h-6" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 font-medium mb-4">{edu.institution}</p>
                  <ul className="space-y-2">
                    {edu.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-gray-600 dark:text-gray-400">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-shrink-0 flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-slate-700/50 px-4 py-2 rounded-full h-fit">
                  <Calendar className="w-4 h-4 mr-2" />
                  {edu.year}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};