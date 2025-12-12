import React from 'react';

const AdminFooter: React.FC = () => {
    const currentYear = 2025; 

    return (
        <footer className="admin-footer">
            <div className="admin-footer-content">
                <p className="copyright-text">
                    &copy; {currentYear} Liklik Price. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default AdminFooter;