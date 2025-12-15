import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="scroll-mt-20 pt-28 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-start justify-center min-h-[80vh]">
      <div className="space-y-6 max-w-3xl">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide">
          Welcome to my portfolio
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
          Hi, I'm <span className="text-primary">{PERSONAL_DETAILS.name}</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300">
          {PERSONAL_DETAILS.role}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
          {PERSONAL_DETAILS.tagline}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            View My Work
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200"
          >
            Contact Me
          </a>
          <button
            onClick={() => alert('Resume download simulation')}
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200"
          >
            <Download className="mr-2 -ml-1 h-5 w-5" />
            Resume
          </button>
        </div>
      </div>
    </section>
  );
};