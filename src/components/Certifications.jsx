import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, ArrowUpRight } from 'lucide-react';
import certFastAPI from '../assets/images/cert-fastapi.png';
import certGenAI from '../assets/images/cert-genai.png';
import './Certifications.css';

const Certifications = () => {
    const certifications = [
        {
            title: 'FastAPI for ML',
            issuer: 'CampusX',
            date: 'Oct 2025',
            image: certFastAPI,
            description: 'Production-ready REST APIs for ML deployment & backend.',
            color: '#00f5ff',
            link: 'https://drive.google.com/file/d/1_z6EIGkbAk96p1m7pH60JR2FYrKYnErz/view'
        },
        {
            title: 'Generative AI',
            issuer: 'Udemy',
            date: 'Jun 2025',
            image: certGenAI,
            description: 'LLM workflows, RAG pipelines, and LangChain mastery.',
            color: '#ec4899',
            link: 'https://drive.google.com/file/d/1JSCH3jZ2Qa3_-LS6kgdU9TD9o3HhZQ0N/view'
        }
    ];

    const leadership = [
        {
            icon: Users,
            title: 'Vice President, AI Club',
            description: 'Led learning sessions on Deep Learning & GenAI. Mentored peers in building scalable AI systems.',
            color: '#8b5cf6',
            role: 'Leadership'
        },
        {
            icon: TrendingUp,
            title: 'Business Strategy',
            description: 'Collaborated with cross-functional teams to drive data-backed strategies improving sales performance.',
            color: '#00f5ff',
            role: 'Impact'
        }
    ];

    return (
        <section className="certifications" id="certifications">
            {/* Background Decor */}
            <div className="cert-bg-glow"></div>

            <div className="container relative">
                <div className="section-header">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Certifications & <span className="gradient-text-secondary">Impact</span>
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        Continuous learning and leadership initiatives
                    </motion.p>
                </div>

                {/* Unified Grid Layout */}
                <div className="impact-grid">

                    {/* Column 1: Certifications */}
                    <div className="grid-column">
                        <motion.h3
                            className="column-title"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Award className="column-icon" /> Certifications
                        </motion.h3>

                        <div className="cards-stack">
                            {certifications.map((cert, index) => (
                                <motion.a
                                    key={index}
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cert-card-horizontal glass-card"
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.03)' }}
                                >
                                    <div className="cert-thumb">
                                        <img src={cert.image} alt={cert.title} />
                                        <div className="cert-overlay"></div>
                                    </div>
                                    <div className="cert-details">
                                        <div className="cert-top">
                                            <span className="cert-date">{cert.date}</span>
                                            <span className="cert-issuer">{cert.issuer}</span>
                                        </div>
                                        <div className="cert-title-row">
                                            <h4 className="cert-name">{cert.title}</h4>
                                            <ArrowUpRight size={16} className="cert-arrow" />
                                        </div>
                                        <p className="cert-desc">{cert.description}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Leadership */}
                    <div className="grid-column">
                        <motion.h3
                            className="column-title"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Users className="column-icon" /> Leadership
                        </motion.h3>

                        <div className="cards-stack">
                            {leadership.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="leadership-card-modern glass-card"
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    whileHover={{ y: -5, boxShadow: `0 10px 30px -10px ${item.color}40` }}
                                    style={{ '--accent-color': item.color }}
                                >
                                    <div className="leader-header">
                                        <div className="leader-icon-box">
                                            <item.icon size={22} />
                                        </div>
                                        <div className="leader-badge">{item.role}</div>
                                    </div>

                                    <h4 className="leader-title">{item.title}</h4>
                                    <p className="leader-desc">{item.description}</p>

                                    <div className="card-shine"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Certifications;
