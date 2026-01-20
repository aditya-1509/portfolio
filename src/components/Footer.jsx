import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <p>© {currentYear} Aditya Srivastava. Built with React.</p>
                    <p className="footer-tagline">Crafting intelligent solutions, one line of code at a time.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
