import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolioData';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-cyan-300 rounded-full" />
          </motion.div>

          {/* About Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            {profile.about.split('\n\n').map((paragraph, index) => (
              <motion.p
                key={index}
                variants={itemVariants}
                className="text-gray-300 text-lg leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Key Highlights */}
          <motion.div variants={itemVariants} className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              { label: 'MERN Stack Foundation', value: '✓' },
              { label: 'Internship Experience', value: '✓' },
              { label: 'Frontend + Backend', value: '✓' },
              { label: 'Clean Code Focus', value: '✓' },
              { label: 'RESTful APIs', value: '✓' },
              { label: 'Responsive Design', value: '✓' }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-dark-card border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-primary text-2xl font-bold group-hover:scale-110 transition-transform">
                    {item.value}
                  </span>
                  <span className="text-gray-300 font-medium">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Professional Statement */}
          <motion.div
            variants={itemVariants}
            className="mt-12 bg-gradient-to-r from-primary/10 to-cyan-600/10 border border-primary/20 rounded-lg p-8"
          >
            <p className="text-primary text-lg font-medium italic">
              "I'm eager to contribute to a team, grow as a developer, and ship features that make an impact."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
