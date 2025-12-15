import React from 'react';
import { User, Target, BookOpen } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-20 py-20 bg-gray-50 dark:bg-slate-800/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">About Me</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {PERSONAL_DETAILS.summary}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My journey involves a balanced mix of academic learning and practical application. 
              I am passionate about creating clean, efficient code and intuitive user interfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profile</h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    CS Undergraduate at IIT affiliated with UoW.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg">
                  <Target className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Career Objective</h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Seeking industry placement to enhance problem-solving, coding, and teamwork capabilities in a professional environment.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg">
                  <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Focus</h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Full Stack Development, Web Technologies, and Software Engineering principles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};