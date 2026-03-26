import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ParticleBackground } from './components/ParticleBackground';
import { Loader } from './components/Loader';
import { AnimatePresence } from 'framer-motion';

// Lazy load below-the-fold components
const About = lazy(() => import('./components/About').then(m => ({ default: m.About })));
const Education = lazy(() => import('./components/Education').then(m => ({ default: m.Education })));
const Skills = lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const Projects = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const Achievements = lazy(() => import('./components/Achievements').then(m => ({ default: m.Achievements })));
const Contact = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const GeminiChat = lazy(() => import('./components/GeminiChat').then(m => ({ default: m.GeminiChat })));
const ScrollToTop = lazy(() => import('./components/ScrollToTop').then(m => ({ default: m.ScrollToTop })));

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(true); // Space theme defaults to dark
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }

    // Simulate loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {/* Global particle constellation canvas — fixed behind all content */}
      <ParticleBackground darkMode={darkMode} />

      {/* All page content sits above the canvas via z-index */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
        
        <main className="flex-grow">
          <Hero />
          <Suspense fallback={<div className="min-h-[200px]" />}>
            <About />
            <Education />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        <ScrollToTop />
        {/* AI Assistant Floating Action Button */}
        <GeminiChat />
      </Suspense>
    </div>
  );
};

export default App;