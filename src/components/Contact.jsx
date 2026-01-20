import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ArrowRight } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import './Contact.css';

const Contact = () => {
    const socialLinks = [
        { icon: Github, href: 'https://github.com/aditya-1509', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/aditya-srivastava-3bb819323', label: 'LinkedIn' },
        { icon: SiLeetcode, href: 'https://leetcode.com/u/aditya_1509/', label: 'LeetCode' }
    ];

    return (
        <section className="contact" id="contact">
            <div className="contact-bg-glow"></div>

            <div className="container relative">
                <motion.div
                    className="contact-card-unified glass-card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Top Header */}
                    <div className="contact-header">
                        <h2 className="contact-title">
                            Let’s Build Something <span className="gradient-text">Cool</span>
                        </h2>
                        <p className="contact-subtitle">
                            Have a project in mind or want to collaborate? I'm always open to new ideas.
                        </p>
                    </div>

                    <div className="contact-body-grid">
                        {/* Left: Contact Info */}
                        <div className="contact-info-section">
                            <div className="contact-list">
                                <a href="mailto:aditya.srivastava2024@nst.rishihood.edu.in" className="contact-row">
                                    <div className="icon-circle">
                                        <Mail size={24} />
                                    </div>
                                    <div className="contact-text">
                                        <span className="label">Email</span>
                                        <span className="value email-value">aditya.srivastava2024@nst.rishihood.edu.in</span>
                                    </div>
                                </a>

                                <a href="tel:+918707226147" className="contact-row">
                                    <div className="icon-circle">
                                        <Phone size={24} />
                                    </div>
                                    <div className="contact-text">
                                        <span className="label">Phone</span>
                                        <span className="value">+91 87072 26147</span>
                                    </div>
                                </a>

                                <div className="contact-row">
                                    <div className="icon-circle">
                                        <MapPin size={24} />
                                    </div>
                                    <div className="contact-text">
                                        <span className="label">Location</span>
                                        <span className="value">India</span>
                                    </div>
                                </div>
                            </div>

                            <div className="social-row">
                                {socialLinks.map((Icon, index) => (
                                    <a
                                        key={index}
                                        href={Icon.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-btn"
                                    >
                                        {Icon.icon === SiLeetcode ? <SiLeetcode size={20} /> : <Icon.icon size={20} />}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right: CTA Card */}
                        <div className="contact-cta-section">
                            <div className="cta-box">
                                <h3>Ready to start?</h3>
                                <p>Send me a message and I'll get back to you within 24 hours.</p>
                                <a href="mailto:aditya.srivastava2024@nst.rishihood.edu.in" className="btn btn-primary btn-full">
                                    <span>Send Message</span>
                                    <Send size={18} />
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
