import React from 'react';

interface LogoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onClose, onConfirm }) => {
    
    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-backdrop">
            
            {/* Modal Container */}
            <div className="logout-modal-content" role="dialog" aria-modal="true" aria-labelledby="logout-title">
                
                <h3 id="logout-title" className="modal-title">
                    ⚠️ Confirm Sign Out
                </h3>
                
                <p className="modal-message">
                    Are you sure you want to sign out of the Liklik Price Admin Panel? 
                    You will need to log in again to manage products.
                </p>

                <div className="modal-actions">
                    {/* Primary action: Confirm Logout */}
                    <button 
                        onClick={onConfirm} 
                        className="action-button confirm-button"
                    >
                        Sign Out
                    </button>
                    
                    {/* Secondary action: Cancel/Stay on page */}
                    <button 
                        onClick={onClose} 
                        className="action-button cancel-button"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LogoutModal;