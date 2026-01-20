import { motion } from 'framer-motion';
import { Code2, Wrench, Sparkles, Users } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            icon: Code2,
            title: 'Computer Languages',
            skills: ['SQL', 'JavaScript', 'HTML', 'NoSQL', 'Python', 'Machine Learning'],
            color: '#00f5ff'
        },
        {
            icon: Wrench,
            title: 'Tools & Frameworks',
            skills: ['MySQL', 'Excel', 'Node.js', 'React', 'Prisma ORM', 'Pandas'],
            color: '#8b5cf6'
        },
        {
            icon: Sparkles,
            title: 'GenAI & LLMs',
            skills: ['LangChain', 'OpenAI API', 'LangGraph', 'LangSmith', 'Embeddings', 'RAG'],
            color: '#ec4899'
        },
        {
            icon: Users,
            title: 'Soft Skills',
            skills: ['Leadership', 'Communication', 'Public Speaking', 'Team Collaboration'],
            color: '#84cc16'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.6, -0.05, 0.01, 0.99]
            }
        }
    };

    return (
        <section className="skills" id="skills">
            <div className="container relative">
                <div className="section-header">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Skills & <span className="gradient-text-secondary">Expertise</span>
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        Technologies and tools I work with
                    </motion.p>
                </div>

                <motion.div
                    className="skills-bento-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="skill-card glass-card"
                            variants={cardVariants}
                            whileHover={{
                                y: -10,
                                rotate: [0, -1, 1, 0],
                                transition: { duration: 0.3 }
                            }}
                            style={{ '--card-color': category.color }}
                        >
                            <div className="skill-icon-wrapper">
                                <category.icon size={28} />
                            </div>

                            <h3 className="skill-title">{category.title}</h3>

                            <div className="skill-tags">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skillIndex}
                                        className="skill-tag"
                                        whileHover={{
                                            scale: 1.05,
                                            transition: { type: "spring", stiffness: 400 }
                                        }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>

                            {/* Decorative Corner */}
                            <div className="card-corner"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
