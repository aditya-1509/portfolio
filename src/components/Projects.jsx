import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowRight, Sparkles, Wallet, Stethoscope } from 'lucide-react';
import VanillaTilt from 'vanilla-tilt';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'SpendIQ',
            date: 'December 2025',
            icon: Wallet,
            description: 'Python ML system predicting household financial distress. Feature engineering income expense savings debt. CatBoost optimized using Scikit-learn. SHAP based what-if simulations + React interface.',
            tech: ['Python', 'CatBoost', 'SHAP', 'React', 'FastAPI', 'MongoDB'],
            github: 'https://github.com/aditya-1509/financial-distress-predictor',
            demo: 'https://financial-distress-predictor.vercel.app/',
            gradient: 'linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%)',
            featured: true
        },
        {
            title: 'Mediconnect',
            date: 'October 2025',
            icon: Stethoscope,
            description: 'Full stack healthcare platform. React + Node.js + Express + MongoDB. Appointment scheduling, medicine discovery with pagination/filter/sort. Secure REST APIs with JWT auth.',
            tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
            github: 'https://github.com/aditya-1509/Mediconnect',
            demo: 'https://mediconnect-nine-dusky.vercel.app/',
            gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
            featured: true
        }
    ];

    const tiltRefs = useRef([]);

    useEffect(() => {
        tiltRefs.current.forEach((ref) => {
            if (ref) {
                VanillaTilt.init(ref, {
                    max: 8,
                    speed: 400,
                    glare: true,
                    'max-glare': 0.3,
                    scale: 1.02
                });
            }
        });

        return () => {
            tiltRefs.current.forEach((ref) => {
                if (ref && ref.vanillaTilt) {
                    ref.vanillaTilt.destroy();
                }
            });
        };
    }, []);

    return (
        <section className="projects" id="projects">
            <div className="container relative">
                <div className="section-header">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Featured <span className="gradient-text">Projects</span>
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        Building intelligent solutions that make a difference
                    </motion.p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            ref={(el) => (tiltRefs.current[index] = el)}
                            className="project-flashcard"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            {/* Gradient Background */}
                            <div className="flashcard-gradient" style={{ background: project.gradient }}></div>

                            {/* Sheen Effect */}
                            <div className="flashcard-sheen"></div>

                            {/* Content */}
                            <div className="flashcard-content">
                                {/* Header */}
                                <div className="flashcard-header">
                                    <div className="project-icon">
                                        <project.icon size={48} strokeWidth={1.5} />
                                    </div>
                                    {project.featured && (
                                        <div className="featured-badge">
                                            <Sparkles size={14} />
                                            <span>Featured</span>
                                        </div>
                                    )}
                                </div>

                                {/* Title & Date */}
                                <div className="project-title-section">
                                    <h3 className="project-title">{project.title}</h3>
                                    <span className="project-date">{project.date}</span>
                                </div>

                                {/* Description */}
                                <p className="project-description">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="project-tech">
                                    {project.tech.map((tech, techIndex) => (
                                        <span key={techIndex} className="tech-chip">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="project-links">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link"
                                    >
                                        <Github size={18} />
                                        <span>GitHub</span>
                                        <ArrowRight size={16} className="link-arrow" />
                                    </a>
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link primary"
                                    >
                                        <ExternalLink size={18} />
                                        <span>Live Demo</span>
                                        <ArrowRight size={16} className="link-arrow" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* More Projects Placeholder */}
                <motion.div
                    className="more-projects"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                >
                    <p>More amazing projects coming soon...</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
