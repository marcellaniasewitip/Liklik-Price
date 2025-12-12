import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            
            {/* 1. Multi-Column Content Wrapper */}
            <div className="footer-content-wrapper">
                
                {/* A. Company Info / Logo Section - Now positioned first */}
                <div className="footer-section company-info">
                    <h4 className="footer-logo">Liklik Price</h4>
                    <p className="company-tagline">Your trusted source for the best prices.</p>
                </div>

                {/* B. Navigation Links Section */}
                <div className="footer-section navigation-links">
                    <h5 className="footer-heading">Quick Links</h5>
                    <ul className="footer-link-list">
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                    </ul>
                </div>

                {/* C. Legal/Help Section */}
                <div className="footer-section legal-links">
                    <h5 className="footer-heading">Legal</h5>
                    <ul className="footer-link-list">
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/terms">Terms of Service</Link></li>
                        <li><Link to="/shipping">Shipping Info</Link></li>
                    </ul>
                </div>

                {/* D. Social Media / CTA Section - Positioned last for prominence */}
                <div className="footer-section social-media">
                    <h5 className="footer-heading">Stay Connected</h5>
                    
                    {/* Social Icons */}
                    <div className="social-icons">
                        <a href="#" aria-label="Follow us on Facebook" className="social-icon facebook">📘</a> 
                        <a href="#" aria-label="Follow us on X (Twitter)" className="social-icon twitter">🐦</a> 
                        <a href="#" aria-label="Follow us on Instagram" className="social-icon instagram">📸</a>
                    </div>
                    
                    {/* Newsletter Signup (Wrapped in a form for submission) */}
                    <form className="newsletter-signup" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email" aria-label="Email for newsletter signup" required />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>
            
            {/* 2. Copyright Bar */}
            <div className="footer-bottom-bar">
                <p className="copyright-text">
                    &copy; {currentYear} Lilik Price. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;