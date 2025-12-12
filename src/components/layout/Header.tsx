import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="site-header">
            
            {/* 1. Logo/Brand Area (Left) */}
            <div className="header-brand">
                <h1 className="logo-text">
                    <Link to="/" onClick={() => setIsMenuOpen(false)}>Liklik Price</Link>
                </h1>
            </div>

            {/* 2. Primary Navigation (Desktop Center/Right) */}
            <nav id="main-navigation" className={`main-nav ${isMenuOpen ? 'open' : ''}`}>
                <ul className="nav-list" onClick={() => setIsMenuOpen(false)}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/products">Products</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                </ul>
            </nav>

            {/* 3. Utility/Action Section (Captive elements) */}
            <div className="header-actions">
                
                <Link to="/login" className="action-button primary-cta login-cta">
                    Log In 
                </Link>
            </div>

            {/* 4. Hamburger Menu Toggle (Mobile View Only) */}
            <button 
                className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
                aria-label="Toggle navigation menu"
            >
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

        </header>
    );
};

export default Header;