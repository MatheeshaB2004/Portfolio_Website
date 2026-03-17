import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal, fadeUp, staggerContainer } from '../hooks/useScrollReveal';
import { PERSONAL_DETAILS } from '../constants';

export const About: React.FC = () => {
  const heading    = useScrollReveal();
  const content    = useScrollReveal();
  const sectionRef = useRef<HTMLDivElement>(null);

  // true  = suit is ON  (section is NOT in view → user scrolled away)
  // false = suit is OFF (section IS  in view → reveal real face)
  const [suitOn, setSuitOn] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSuitOn(!entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-20 py-20 bg-gray-50 dark:bg-transparent relative overflow-hidden"
    >
      <div className="ambient-orb ambient-orb-teal orb-top-right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">About Me</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* ── LEFT: Text ────────────────────────────────────────────── */}
          <motion.div
            ref={content.ref}
            animate={content.controls}
            initial="hidden"
            variants={staggerContainer(0.15)}
            className="space-y-6"
          >
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {PERSONAL_DETAILS.summary}
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My journey involves a balanced mix of academic learning and practical application.
              I am passionate about creating clean, efficient code and intuitive user interfaces.
            </motion.p>

            {/* Tag pills */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              {['💻 Full Stack Dev', '🎓 CS Undergraduate', '🚀 Industry Placement Seeker'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-indigo-300 border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Photo crossfade with AI-suited version ──────────── */}
          <motion.div
            animate={content.controls}
            initial="hidden"
            variants={fadeUp}
            className="flex justify-center"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96">

              {/* Normal photo — fades OUT when suit goes on */}
              <motion.div
                className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl"
                animate={{ opacity: suitOn ? 0 : 1 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                <img
                  src="/me.jpeg"
                  alt="Matheesha Talagune"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>

              {/* AI Suited photo — fades IN when suit goes on */}
              <motion.div
                className="absolute inset-0 rounded-2xl overflow-hidden border-2 shadow-2xl"
                initial={{ opacity: 0, y: 16 }}
                animate={
                  suitOn
                    ? { opacity: 1, y: 0,  borderColor: 'rgba(250,204,21,0.45)' }
                    : { opacity: 0, y: 16, borderColor: 'rgba(255,255,255,0.10)' }
                }
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                <img
                  src="/me-suited.png"
                  alt="Matheesha in Space Suit"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle golden visor atmosphere overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Glow ring — indigo normally, gold when suited */}
              <motion.div
                className="absolute -inset-1 rounded-2xl blur-md -z-10"
                animate={
                  suitOn
                    ? { background: 'radial-gradient(ellipse, rgba(250,204,21,0.35) 0%, rgba(234,179,8,0.1) 60%, transparent 100%)' }
                    : { background: 'radial-gradient(ellipse, rgba(79,110,247,0.30) 0%, rgba(109,40,217,0.15) 60%, transparent 100%)' }
                }
                transition={{ duration: 0.7 }}
              />

              {/* Status label */}
              <div className="absolute -bottom-8 left-0 right-0 flex justify-center">
                <motion.span
                  key={suitOn ? 'suited' : 'casual'}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-xs text-gray-400 dark:text-gray-500 font-medium tracking-wide"
                >
                  {suitOn ? '🚀 Ready for space!' : '👋 Scroll away to suit up!'}
                </motion.span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};