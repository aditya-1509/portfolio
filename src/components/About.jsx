import { motion } from 'framer-motion';
import { Sparkles, Brain, Code, Rocket, Database, Shield } from 'lucide-react';
import './About.css';

const About = () => {
    const highlights = [
        { icon: Brain, text: 'GenAI / LLM Apps', color: '#00f5ff' },
        { icon: Database, text: 'RAG Pipelines', color: '#8b5cf6' },
        { icon: Sparkles, text: 'Explainable AI (SHAP)', color: '#ec4899' },
        { icon: Code, text: 'Full Stack Development', color: '#0066ff' },
        { icon: Rocket, text: 'System Design', color: '#84cc16' },
        { icon: Shield, text: 'DSA Strong', color: '#00f5ff' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const badgeVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 15
            }
        }
    };

    return (
        <section className="about" id="about">
            <div className="container relative">
                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="section-header">
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            About <span className="gradient-text">Me</span>
                        </motion.h2>
                        <motion.p
                            className="section-subtitle"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            Building the future with AI and intelligent systems
                        </motion.p>
                    </div>

                    <div className="about-glass-card glass-card">
                        <motion.p
                            className="about-description"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            AI and Machine Learning enthusiast and <strong>Vice President of the AI Club</strong>,
                            leading learning initiatives, mentoring peers, and promoting AI awareness. Hands-on
                            experience in building ML and GenAI projects, including <strong>LLM-based applications,
                                RAG pipelines, embeddings</strong>, and explainable AI models.
                        </motion.p>

                        <motion.p
                            className="about-description"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                        >
                            Passionate about applying research concepts and user requirements to develop
                            <strong> scalable, AI-first solutions</strong> with real-world impact. Strong foundation
                            in Data Structures & Algorithms with problem-solving experience.
                        </motion.p>

                        {/* Highlight Badges */}
                        <motion.div
                            className="highlight-badges"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {highlights.map((highlight, index) => (
                                <motion.div
                                    key={index}
                                    className="highlight-badge"
                                    variants={badgeVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        y: -5,
                                        transition: { duration: 0.2 }
                                    }}
                                    style={{ '--badge-color': highlight.color }}
                                >
                                    <highlight.icon size={18} />
                                    <span>{highlight.text}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
