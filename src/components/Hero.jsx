import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Code2 } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import profileImg from '../assets/images/profile.jpg';
import './Hero.css';

const Hero = () => {
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const socialLinks = [
        { icon: Github, href: 'https://github.com/aditya-1509', label: 'GitHub', color: '#00f5ff' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/aditya-srivastava-3bb819323', label: 'LinkedIn', color: '#0066ff' },
        { icon: SiLeetcode, href: 'https://leetcode.com/u/aditya_1509/', label: 'LeetCode', color: '#8b5cf6' },
        { icon: Mail, href: 'mailto:aditya.srivastava2024@nst.rishihood.edu.in', label: 'Email', color: '#ec4899' }
    ];

    return (
        <section className="hero" id="home">
            {/* Animated Background Blobs */}
            <div className="hero-background">
                <div className="floating-blob blob-cyan"></div>
                <div className="floating-blob blob-purple"></div>
                <div className="floating-blob blob-pink"></div>
                <div className="grid-pattern"></div>
            </div>

            <div className="container relative">
                <div className="hero-content">
                    {/* Main Content */}
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
                    >
                        {/* Animated Badge */}
                        <motion.div
                            className="hero-badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            <Code2 size={16} />
                            <span>Available for opportunities</span>
                        </motion.div>

                        {/* Name */}
                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            Aditya
                            <br />
                            <span className="gradient-text">Srivastava</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            className="hero-subtitle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            AI/ML Enthusiast • Vice President AI Club • Full Stack Developer
                        </motion.p>

                        {/* Description */}
                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                        >
                            Building intelligent systems with LLMs, RAG pipelines, and scalable AI-first solutions.
                            Passionate about creating real-world impact through technology.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="hero-cta"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.6 }}
                        >
                            <button
                                className="btn btn-primary"
                                onClick={() => scrollToSection('projects')}
                            >
                                View Projects
                                <ArrowDown size={18} />
                            </button>

                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="hero-social"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1, duration: 0.6 }}
                        >
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{ '--icon-color': social.color }}
                                    aria-label={social.label}
                                >
                                    {social.icon === SiLeetcode ? (
                                        <SiLeetcode size={20} />
                                    ) : (
                                        <social.icon size={20} />
                                    )}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        className="hero-image-container"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        <div className="image-wrapper levitate">
                            <div className="image-glow-ring"></div>
                            <div className="image-glow-blur"></div>
                            <img src={profileImg} alt="Aditya Srivastava" className="hero-image" />
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 0.6 }}
                    onClick={() => scrollToSection('about')}
                >
                    <motion.div
                        className="scroll-icon"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ArrowDown size={24} />
                    </motion.div>
                    <span>Scroll to explore</span>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
