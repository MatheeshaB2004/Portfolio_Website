import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GeminiChat } from './components/GeminiChat';
import { ScrollToTop } from './components/ScrollToTop';
import { ParticleBackground } from './components/ParticleBackground';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(true); // Space theme defaults to dark

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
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
      {/* Global particle constellation canvas — fixed behind all content */}
      <ParticleBackground darkMode={darkMode} />

      {/* All page content sits above the canvas via z-index */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
        
        <main className="flex-grow">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>

      <ScrollToTop />
      {/* AI Assistant Floating Action Button */}
      <GeminiChat />
    </div>
  );
};

export default App;