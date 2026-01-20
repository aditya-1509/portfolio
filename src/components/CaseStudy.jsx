import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FileText,
    Search,
    Map,
    TrendingUp,
    ExternalLink,
    ChevronRight,
    Target
} from 'lucide-react';
import './CaseStudy.css';

const CaseStudy = () => {
    const [isFlipped, setIsFlipped] = useState(false);

    const highlights = [
        {
            icon: Search,
            title: 'User Research',
            desc: 'Conducted 50+ surveys & 10 in-depth interviews to understand breakfast ordering behaviors.',
            color: '#00f5ff'
        },
        {
            icon: Map,
            title: 'Empathy Mapping',
            desc: 'Mapped user pain points: "Delivery too slow", "Limited healthy options", "Packaging spills".',
            color: '#8b5cf6'
        },
        {
            icon: Target,
            title: 'Growth Strategy',
            desc: 'Designed "Early Bird Combos" & loyalty tiers to gamify morning orders.',
            color: '#ec4899'
        },
        {
            icon: TrendingUp,
            title: 'Execution',
            desc: 'Optimized Zomato/Swiggy menu listings with high-res photos & descriptions.',
            color: '#84cc16'
        }
    ];

    return (
        <section className="case-study" id="casestudy">
            <div className="case-study-bg-glow"></div>

            <div className="container relative">
                {/* Header */}
                <div className="section-header">
                    <motion.div
                        className="case-study-badge"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <FileText size={16} />
                        <span>Featured Case Study</span>
                    </motion.div>

                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Ganpati Dhaba <span className="gradient-text-warm">Growth</span>
                    </motion.h2>

                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        UX Research + Growth Strategy + Execution
                    </motion.p>
                </div>

                {/* content grid */}
                <div className="case-study-content">

                    {/* Main Flashcard - Interactive Flip */}
                    <div className="card-container" onMouseEnter={() => setIsFlipped(true)} onMouseLeave={() => setIsFlipped(false)}>
                        <motion.div
                            className="case-flashcard"
                            initial={{ height: 500 }}
                            animate={{ rotateY: isFlipped ? 180 : 0 }}
                            transition={{ duration: 0.8, ease: "backInOut" }}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* Front Side */}
                            <div className="card-front">
                                <div className="card-image-placeholder">
                                    <div className="card-image-content">
                                        <h3>Morning Online Orders</h3>
                                        <div className="card-tags">
                                            <span>UX Research</span>
                                            <span>Growth</span>
                                            <span>App Optimization</span>
                                        </div>
                                    </div>
                                    <div className="card-overlay"></div>
                                </div>
                            </div>

                            {/* Back Side */}
                            <div className="card-back">
                                <div className="back-content">
                                    <h4>The Problem</h4>
                                    <p>Morning sales were stagnant despite high footfall. Online visibility was low during breakfast hours (8-11 AM).</p>

                                    <div className="back-section">
                                        <h4>The Approach</h4>
                                        <ul>
                                            <li>Analyzed competitor pricing & combo offers</li>
                                            <li>Identified gap in "Healthy + Quick" breakfast options</li>
                                            <li>Streamlined kitchen ops for faster dispatch</li>
                                        </ul>
                                    </div>

                                    <div className="card-actions">
                                        <a
                                            href="https://drive.google.com/file/d/1ftl7guAgKvEEf0Sc03OcrW3Sl1Dgkim_/view?usp=sharing"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary btn-sm"
                                        >
                                            Read Full Case Study
                                            <ChevronRight size={16} />
                                        </a>
                                        <a
                                            href="https://drive.google.com/file/d/1ftl7guAgKvEEf0Sc03OcrW3Sl1Dgkim_/view?usp=sharing"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline btn-sm"
                                        >
                                            View PDF
                                            <ExternalLink size={16} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Highlights Grid */}
                    <div className="highlights-grid">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                className="highlight-step glass-card"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5, borderColor: item.color }}
                                style={{ '--highlight-color': item.color }}
                            >
                                <div className="highlight-icon">
                                    <item.icon size={20} />
                                </div>
                                <div className="highlight-text">
                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}

                        {/* PDF CTA Block */}
                        <motion.div
                            className="pdf-cta-block"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                        >
                            <FileText className="pdf-icon" size={24} />
                            <div className="pdf-info">
                                <span>Detailed Case Study (PDF)</span>
                                <small>Deep dive into methodology & results</small>
                            </div>
                            <a
                                href="https://drive.google.com/file/d/1ftl7guAgKvEEf0Sc03OcrW3Sl1Dgkim_/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="download-btn"
                            >
                                Download
                                <ExternalLink size={14} />
                            </a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CaseStudy;
