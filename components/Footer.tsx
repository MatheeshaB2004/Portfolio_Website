import React from 'react';
import { PERSONAL_DETAILS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-black/60 backdrop-blur-md border-t border-gray-200 dark:border-white/8 py-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} {PERSONAL_DETAILS.name}. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-300 text-sm transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-300 text-sm transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};