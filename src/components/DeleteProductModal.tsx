import React, { useState } from 'react';
import { api } from '../constants/api'; 

interface DeleteProductModalProps {
    isOpen: boolean;
    productName: string; 
    productId: number; 
    onClose: () => void;
    fetchProducts: () => void; 
}

const DeleteProductModal: React.FC<DeleteProductModalProps> = ({ 
    isOpen, 
    productName, 
    productId, 
    onClose, 
    fetchProducts 
}) => {
    
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const handleDeleteConfirm = async () => {
        if (productId <= 0) {
            setStatusMessage("Error: Invalid product ID provided for deletion.");
            return;
        }

        setIsLoading(true);
        setStatusMessage(`Deleting product: ${productName}...`);

        try {
            const result = await api.admin.deleteProduct(productId);
            
            if (result.status === 'success') {
                setStatusMessage(`Product "${productName}" deleted successfully!`);
                
                // 1. Refresh the product list in the parent component
                fetchProducts(); 

                // 2. Close the modal after a short delay
                setTimeout(() => {
                    onClose();
                    setStatusMessage(null);
                }, 1000);

            } else {
                setStatusMessage(`Deletion failed: ${result.message}`);
            }

        } catch (err: any) {
            setStatusMessage(`Error deleting product: ${err.message || 'Network error'}`);
            console.error('Deletion error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) {
        return null;
    }

    return (
        // Modal Backdrop: Reusing the existing modal-backdrop styles
        <div className="modal-backdrop">
            
            {/* Modal Container */}
            <div className="delete-modal-content" role="dialog" aria-modal="true" aria-labelledby="delete-title">
                
                <h3 id="delete-title" className="delete-modal-title">
                    🔥 Confirm Deletion
                </h3>
                
                <p className="delete-modal-message">
                    You are about to permanently delete the product: **{productName}** (ID: {productId}).
                </p>

                {statusMessage && (
                    <div className={`status-message ${statusMessage.includes('Error') || statusMessage.includes('failed') ? 'error' : 'success'}`}>
                        {statusMessage}
                    </div>
                )}
                
                {/* Only show the warning if not loading and no success message has been shown yet */}
                {!isLoading && !statusMessage?.includes('successfully') && (
                    <p className="delete-modal-warning">
                        Are you absolutely sure you want to proceed? This cannot be undone.
                    </p>
                )}


                <div className="delete-modal-actions">
                    {/* Primary action: Confirm Deletion */}
                    <button 
                        onClick={handleDeleteConfirm} 
                        className="action-button delete-confirm-button"
                        disabled={isLoading} 
                    >
                        {isLoading ? 'Deleting...' : '🗑️ Yes, Delete'}
                    </button>
                    
                    {/* Secondary action: Cancel/Keep Product */}
                    <button 
                        onClick={onClose} 
                        className="action-button delete-cancel-button"
                        disabled={isLoading} 
                    >
                        No, Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteProductModal;