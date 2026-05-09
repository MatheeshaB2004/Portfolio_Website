import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { gsap } from 'gsap';
import { PERSONAL_DETAILS } from '../constants';
import { staggerContainer, fadeUp } from '../hooks/useScrollReveal';

export const Hero: React.FC = () => {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      gsap.to(window, { duration: 0.8, scrollTo: { y: element, offsetY: 80 }, ease: 'power3.inOut' });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };
  return (
    <section id="home" className="scroll-mt-20 pt-28 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-12 xl:px-16 max-w-[1440px] mx-auto flex flex-col items-start justify-center min-h-[80vh]">
      <motion.div
        className="space-y-6 max-w-3xl"
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.span
          variants={fadeUp}
          className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide"
        >
          Welcome to my portfolio
        </motion.span>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight"
        >
          Hi, I'm <span className="text-primary">{PERSONAL_DETAILS.name}</span>
        </motion.h1>

        {/* Role */}
        <motion.h2
          variants={fadeUp}
          className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300"
        >
          {PERSONAL_DETAILS.role}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed"
        >
          {PERSONAL_DETAILS.tagline}
        </motion.p>

        {/* Buttons */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 pt-4">
          <motion.a
            href="#projects"
            onClick={(e) => handleAnchorClick(e, 'projects')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            View My Work
            <motion.span
              className="ml-2 -mr-1"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <ArrowRight className="h-5 w-5" />
            </motion.span>
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200"
          >
            Contact Me
          </motion.a>

          <motion.a
            href="/Matheesha_Talagune_Software_Intern_CV.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200"
          >
            <Download className="mr-2 -ml-1 h-5 w-5" />
            Resume
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};