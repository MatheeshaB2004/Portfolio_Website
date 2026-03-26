import React from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-50 dark:bg-black"
    >
      <div className="relative flex items-center justify-center w-32 h-32">
        {/* Outer glowing orbital ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary/80 dark:border-t-primary"
          style={{ filter: 'drop-shadow(0 0 8px rgba(79, 110, 247, 0.6))' }}
        />
        
        {/* Inner pulsing core */}
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-12 h-12 bg-primary rounded-full blur-sm"
        />
        <motion.div
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-8 h-8 bg-white rounded-full opacity-80"
        />
      </div>
      
      {/* Loading text */}
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-8 text-sm md:text-base font-medium tracking-[0.2em] text-gray-600 dark:text-gray-300 uppercase"
      >
        Initializing...
      </motion.p>
    </motion.div>
  );
};
