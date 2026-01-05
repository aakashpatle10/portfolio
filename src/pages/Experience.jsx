import React from 'react';
import { motion } from 'framer-motion';
import { HiCheckCircle, HiBriefcase } from 'react-icons/hi';
import { experience } from '../data/portfolioData';

const Experience = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-center py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        My <span className="text-primary">Experience</span>
                    </h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-cyan-300 rounded-full mx-auto mb-6" />
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Professional journey and hands-on development experience
                    </p>
                </motion.div>

                {/* Timeline */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="relative"
                >
                    {/* Timeline Line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-cyan-600 to-transparent transform -translate-x-1/2" />

                    {experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            variants={itemVariants}
                            className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
                                }`}
                        >
                            <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                                {/* Timeline Dot */}
                                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-dark-card border-4 border-primary rounded-full items-center justify-center z-10">
                                    <HiBriefcase className="text-primary text-xl" />
                                </div>

                                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                    {/* Card */}
                                    <div className="bg-dark-card border border-gray-800 rounded-xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group">
                                        {/* Duration Badge */}
                                        <div className={`inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4 ${index % 2 === 0 ? 'md:float-right md:ml-4' : ''}`}>
                                            {exp.duration}
                                        </div>

                                        {/* Role */}
                                        <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                                            {exp.role}
                                        </h2>

                                        {/* Company */}
                                        <h3 className="text-xl text-gray-400 mb-6 font-medium">
                                            {exp.company}
                                        </h3>

                                        {/* Achievements */}
                                        <ul className="space-y-3">
                                            {exp.achievements.map((achievement, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-gray-300">
                                                    <HiCheckCircle className="text-primary mt-0.5 flex-shrink-0 text-xl" />
                                                    <span className="leading-relaxed">{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Experience;
