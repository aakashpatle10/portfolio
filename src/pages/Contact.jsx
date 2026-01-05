import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiUser, HiChat } from 'react-icons/hi';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { profile } from '../data/portfolioData';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Frontend only - no actual submission
        alert('Thank you for your message! This is a demo form.');
        setFormData({ name: '', email: '', message: '' });
    };

    const socialLinks = [
        {
            name: 'GitHub',
            url: profile.github,
            icon: SiGithub,
            color: 'hover:text-gray-400'
        },
        {
            name: 'LinkedIn',
            url: profile.linkedin,
            icon: SiLinkedin,
            color: 'hover:text-blue-500'
        },
        {
            name: 'Email',
            url: `mailto:${profile.email}`,
            icon: HiMail,
            color: 'hover:text-primary'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2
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
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        Get In <span className="text-primary">Touch</span>
                    </h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-cyan-300 rounded-full mx-auto mb-6" />
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Let's connect and discuss how we can work together
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={itemVariants} className="bg-dark-card border border-gray-800 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Input */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Name
                                    </label>
                                    <div className="relative">
                                        <HiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-dark-bg border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                {/* Email Input */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Email
                                    </label>
                                    <div className="relative">
                                        <HiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-dark-bg border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                {/* Message Input */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Message
                                    </label>
                                    <div className="relative">
                                        <HiChat className="absolute left-4 top-4 text-gray-500" />
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="5"
                                            className="w-full bg-dark-bg border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                                            placeholder="Your message here..."
                                        />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-primary/90 text-dark-bg font-semibold py-4 rounded-lg transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40"
                                >
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>

                    {/* Contact Info & Social Links */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-8"
                    >
                        {/* Contact Info */}
                        <motion.div variants={itemVariants} className="bg-dark-card border border-gray-800 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                        <HiMail className="text-primary text-xl" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Email</p>
                                        <a href={`mailto:${profile.email}`} className="text-white hover:text-primary transition-colors">
                                            {profile.email}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div variants={itemVariants} className="bg-dark-card border border-gray-800 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6">Connect With Me</h2>
                            <div className="space-y-4">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center gap-4 p-4 bg-dark-bg rounded-lg hover:bg-dark-hover transition-all duration-300 group ${link.color}`}
                                    >
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <link.icon className="text-2xl" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{link.name}</p>
                                            <p className="text-sm text-gray-400">@{link.name === 'Email' ? profile.email.split('@')[0] : 'aakashpatle10'}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
