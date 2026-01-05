import React from 'react';
import { motion } from 'framer-motion';
import {
  SiC,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiReactquery,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman
} from 'react-icons/si';
import { skills } from '../data/portfolioData';

const iconMap = {
  SiC,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiReactquery,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman
};

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-cyan-300 rounded-full mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to build modern web applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8"
        >
          {Object.entries(skills).map(([category, skillList]) => (
            <motion.div
              key={category}
              variants={categoryVariants}
              className="bg-dark-card border border-gray-800 rounded-xl p-8 hover:border-primary/30 transition-all duration-300"
            >
              {/* Category Title */}
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                {category}
              </h2>

              {/* Skills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skillList.map((skill, index) => {
                  const IconComponent = iconMap[skill.icon];
                  return (
                    <motion.div
                      key={index}
                      variants={skillVariants}
                      className="group flex flex-col items-center gap-3 p-4 bg-dark-bg rounded-lg hover:bg-dark-hover hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      {IconComponent && (
                        <IconComponent className="text-4xl text-primary group-hover:text-cyan-300 transition-colors" />
                      )}
                      <span className="text-sm font-medium text-gray-300 group-hover:text-white text-center transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
