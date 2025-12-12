import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f8f9fa', minHeight: '80vh' }}>
            <h1 style={{ fontSize: '72px', color: '#dc3545', margin: '0 0 10px 0' }}>404</h1>
            <h2 style={{ fontSize: '32px', margin: '0 0 20px 0' }}>Page Not Found</h2>
            <p style={{ fontSize: '18px', marginBottom: '30px' }}>
                Oops! The page you are looking for does not exist or may have been moved.
            </p>
            <Link 
                to="/" 
                style={{ 
                    display: 'inline-block',
                    padding: '10px 20px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    borderRadius: '5px'
                }}
            >
                &larr; Return to Home Page
            </Link>
        </div>
    );
};

export default NotFoundPage;