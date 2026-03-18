import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Send, Github } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';
import { useScrollReveal, fadeUp, fadeRight, staggerContainer } from '../hooks/useScrollReveal';

export const Contact: React.FC = () => {
  const heading = useScrollReveal();
  const left = useScrollReveal();
  const right = useScrollReveal();

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}! Your message has been "sent" (simulation).`);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactItems = [
    { icon: Mail,     label: 'Email',    value: PERSONAL_DETAILS.email,    href: `mailto:${PERSONAL_DETAILS.email}` },
    { icon: Phone,    label: 'Phone',    value: PERSONAL_DETAILS.phone,    href: `tel:${PERSONAL_DETAILS.phone}` },
    { icon: Linkedin, label: 'LinkedIn', value: PERSONAL_DETAILS.linkedin, href: `https://linkedin.com/in/${PERSONAL_DETAILS.linkedin}`, external: true },
    { icon: Github,   label: 'GitHub',   value: PERSONAL_DETAILS.github,   href: `https://github.com/${PERSONAL_DETAILS.github}`, external: true },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-20 bg-white dark:bg-transparent relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">

        {/* Heading */}
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            I'm currently looking for industry placement opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* Contact Info */}
          <motion.div
            ref={left.ref}
            animate={left.controls}
            initial="hidden"
            variants={staggerContainer(0.15)}
            className="space-y-8"
          >
            <motion.h3 variants={fadeUp} className="text-2xl font-bold text-gray-900 dark:text-white">
              Contact Information
            </motion.h3>
            <motion.p variants={fadeUp} className="text-gray-600 dark:text-gray-400">
              Feel free to reach out via email or LinkedIn. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </motion.p>

            <div className="space-y-6">
              {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                <motion.div key={label} variants={fadeUp} className="flex items-center">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 80 }}
                    className="flex-shrink-0 bg-blue-50 dark:bg-white/8 p-3 rounded-lg"
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors"
                    >
                      {value}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            ref={right.ref}
            animate={right.controls}
            initial="hidden"
            variants={fadeRight}
            className="bg-gray-50 dark:bg-white/5 dark:backdrop-blur-md p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input
                  type="text" name="name" id="name" required
                  value={formData.name} onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-white dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:text-white transition-shadow"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input
                  type="email" name="email" id="email" required
                  value={formData.email} onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-white dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:text-white transition-shadow"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                <textarea
                  name="message" id="message" rows={4} required
                  value={formData.message} onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-white dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:text-white transition-shadow"
                  placeholder="How can I help you?"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
              >
                <motion.span
                  className="flex items-center"
                  whileHover={{ x: 2 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </motion.span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};